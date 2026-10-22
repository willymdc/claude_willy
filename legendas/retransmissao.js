// Retransmissão das legendas para os celulares dos participantes.
//
// Cliente MQTT 3.1.1 mínimo sobre WebSocket (QoS 0, mensagens retidas) para servidores
// públicos, e assinatura ECDSA P-256 das mensagens: só o notebook do palestrante tem a
// chave privada, e os celulares descartam qualquer mensagem que não venha assinada por ele.

export const BROKERS_PADRAO = [
  'wss://broker.hivemq.com:8884/mqtt',
  'wss://broker.emqx.io:8084/mqtt',
];
const PREFIXO = 'legendas-ao-vivo/v1/';
export const topicoEstado = (sala) => `${PREFIXO}${sala}/estado`;
export const topicoPresenca = (sala) => `${PREFIXO}${sala}/presenca`;

const cod = new TextEncoder();
const decod = new TextDecoder();

function juntar(partes) {
  let total = 0;
  for (const p of partes) total += p.length;
  const out = new Uint8Array(total);
  let o = 0;
  for (const p of partes) { out.set(p, o); o += p.length; }
  return out;
}
function comprimento(n) {
  const b = [];
  do {
    let x = n % 128;
    n = Math.floor(n / 128);
    if (n > 0) x |= 128;
    b.push(x);
  } while (n > 0);
  return Uint8Array.from(b);
}
function cadeia(s) {
  const b = cod.encode(s);
  return juntar([Uint8Array.of(b.length >> 8, b.length & 255), b]);
}
function pacote(cabecalho, corpo) {
  return juntar([Uint8Array.of(cabecalho), comprimento(corpo.length), corpo]);
}

export class ConexaoMqtt {
  constructor(url, { aoMudar = () => {}, aoReceber = () => {}, idCliente } = {}) {
    this.url = url;
    this.aoMudar = aoMudar;
    this.aoReceber = aoReceber;
    this.idCliente = idCliente || 'lav-' + Math.random().toString(36).slice(2, 12);
    this.estado = 'desligado'; // desligado | conectando | conectado | erro
    this.assinaturas = new Set();
    this.retidas = new Map(); // tópico → mensagem retida, reenviada a cada reconexão
    this.buffer = new Uint8Array(0);
    this.idPacote = 0;
    this.espera = 1000;
    this.ativo = false;
    this.ws = null;
  }

  ligar() {
    if (this.ativo) return;
    this.ativo = true;
    this._abrir();
  }

  desligar() {
    this.ativo = false;
    clearTimeout(this.tReconexao);
    clearInterval(this.tPing);
    const ws = this.ws;
    this.ws = null;
    if (ws) {
      try { if (ws.readyState === 1) ws.send(Uint8Array.of(0xE0, 0)); ws.close(); } catch {}
    }
    this._mudar('desligado');
  }

  assinar(topico) {
    this.assinaturas.add(topico);
    if (this.estado === 'conectado') this._enviarAssinatura(topico);
  }

  publicar(topico, texto, reter = false) {
    if (reter) this.retidas.set(topico, texto);
    if (this.estado !== 'conectado') return false;
    return this._enviarPublicacao(topico, texto, reter);
  }

  _mudar(e) {
    if (this.estado === e) return;
    this.estado = e;
    this.aoMudar(e, this);
  }

  _abrir() {
    clearTimeout(this.tReconexao);
    this._mudar('conectando');
    let ws;
    try { ws = new WebSocket(this.url, 'mqtt'); } catch { this._caiu(null); return; }
    this.ws = ws;
    ws.binaryType = 'arraybuffer';
    this.buffer = new Uint8Array(0);
    const limite = setTimeout(() => { if (ws === this.ws && this.estado !== 'conectado') ws.close(); }, 8000);
    ws.onopen = () => {
      // CONNECT: protocolo "MQTT" nível 4, sessão limpa, keepalive de 30 s.
      ws.send(pacote(0x10, juntar([cadeia('MQTT'), Uint8Array.of(4, 0x02, 0, 30), cadeia(this.idCliente)])));
    };
    ws.onmessage = (e) => { if (ws === this.ws) this._dados(new Uint8Array(e.data)); };
    ws.onclose = () => { clearTimeout(limite); this._caiu(ws); };
    ws.onerror = () => {};
  }

  _caiu(ws) {
    if (ws && ws !== this.ws) return;
    clearInterval(this.tPing);
    this.ws = null;
    if (!this.ativo) return;
    this._mudar('erro');
    this.tReconexao = setTimeout(() => this._abrir(), this.espera);
    this.espera = Math.min(this.espera * 2, 15000);
  }

  // Junta os bytes que chegaram ao que sobrou do quadro anterior e trata os pacotes completos.
  _dados(bytes) {
    let b = this.buffer.length ? juntar([this.buffer, bytes]) : bytes;
    for (;;) {
      if (b.length < 2) break;
      let tam = 0, mult = 1, i = 1, completo = false;
      while (i < b.length && i <= 4) {
        const x = b[i++];
        tam += (x & 127) * mult;
        mult *= 128;
        if (!(x & 128)) { completo = true; break; }
      }
      if (!completo || b.length < i + tam) break;
      this._pacote(b[0], b.subarray(i, i + tam));
      b = b.subarray(i + tam);
    }
    this.buffer = b.length ? b.slice() : new Uint8Array(0);
  }

  _pacote(cabecalho, corpo) {
    this.ultimoDado = Date.now();
    const tipo = cabecalho >> 4;
    if (tipo === 2) { // CONNACK
      if (corpo[1] !== 0) { this.ws?.close(); return; }
      this.espera = 1000;
      this._mudar('conectado');
      for (const t of this.assinaturas) this._enviarAssinatura(t);
      for (const [t, m] of this.retidas) this._enviarPublicacao(t, m, true);
      clearInterval(this.tPing);
      this.tPing = setInterval(() => {
        if (Date.now() - this.ultimoDado > 70000) { this.ws?.close(); return; }
        this._enviar(Uint8Array.of(0xC0, 0)); // PINGREQ
      }, 25000);
    } else if (tipo === 3) { // PUBLISH
      const tl = (corpo[0] << 8) | corpo[1];
      const topico = decod.decode(corpo.subarray(2, 2 + tl));
      const qos = (cabecalho >> 1) & 3;
      this.aoReceber(topico, decod.decode(corpo.subarray(2 + tl + (qos ? 2 : 0))));
    }
  }

  _enviar(bytes) {
    if (!this.ws || this.ws.readyState !== 1) return false;
    this.ws.send(bytes);
    return true;
  }

  _enviarAssinatura(topico) {
    this.idPacote = (this.idPacote % 65535) + 1;
    const id = this.idPacote;
    return this._enviar(pacote(0x82, juntar([Uint8Array.of(id >> 8, id & 255), cadeia(topico), Uint8Array.of(0)])));
  }

  _enviarPublicacao(topico, texto, reter) {
    return this._enviar(pacote(0x30 | (reter ? 1 : 0), juntar([cadeia(topico), cod.encode(texto)])));
  }
}

// ─── Assinatura das mensagens (ECDSA P-256) ───
const ALGORITMO = { name: 'ECDSA', namedCurve: 'P-256' };
const ASSINATURA = { name: 'ECDSA', hash: 'SHA-256' };

function paraB64url(buf) {
  let s = '';
  for (const x of new Uint8Array(buf)) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function deB64url(t) {
  const b = t.replace(/-/g, '+').replace(/_/g, '/');
  const s = atob(b + '='.repeat((4 - (b.length % 4)) % 4));
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
}

export async function gerarChaves() {
  const par = await crypto.subtle.generateKey(ALGORITMO, true, ['sign', 'verify']);
  return {
    pub: paraB64url(await crypto.subtle.exportKey('raw', par.publicKey)),
    priv: await crypto.subtle.exportKey('jwk', par.privateKey),
  };
}
export const importarPrivada = (jwk) => crypto.subtle.importKey('jwk', jwk, ALGORITMO, false, ['sign']);
export const importarPublica = (b64) => crypto.subtle.importKey('raw', deB64url(b64), ALGORITMO, false, ['verify']);

export async function assinarTexto(chave, texto) {
  return paraB64url(await crypto.subtle.sign(ASSINATURA, chave, cod.encode(texto)));
}
export async function verificarTexto(chave, texto, assinatura) {
  try { return await crypto.subtle.verify(ASSINATURA, chave, deB64url(assinatura), cod.encode(texto)); }
  catch { return false; }
}

// Código curto da sala, sem letras que se confundem (0/o, 1/l/i).
export function novaSala() {
  const letras = 'abcdefghjkmnpqrstuvwxyz23456789';
  const n = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(n, (x) => letras[x % letras.length]).join('');
}
