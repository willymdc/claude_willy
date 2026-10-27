# Legendas ao vivo PT → ES

Você fala em português e a plateia lê, no telão, a tradução em espanhol latino-americano. O atraso
esperado é de 1 a 2 segundos. O valor real aparece no painel como "Atraso mediano".

Tudo roda no **Google Chrome do computador** (Windows, Mac ou Linux; versão 138 ou mais nova).
A página reconhece a sua voz, traduz e desenha as legendas. Os participantes também podem acompanhar
**no próprio celular**, com a opção de ouvir a tradução em espanhol (veja "Celulares da plateia").

## Antes da primeira vez

1. Abra a página no Chrome, clique em **Configurações** → **Preparar modo offline** e espere aparecer
   "Pronto". Isso baixa o tradutor português → espanhol embutido no Chrome, que é o motor padrão:
   **grátis, sem chave e funciona offline**. Faça isso com antecedência: enquanto o pacote não estiver
   baixado, a tela mostra o português.
2. (Opcional) Para mais qualidade, dá para trocar o motor para o **Claude** em Configurações (precisa de
   uma chave da API da Anthropic, criada em <https://platform.claude.com>, com custo de alguns dólares
   por hora de fala). Com o Claude, o glossário e o contexto da palestra são usados; com o tradutor do
   Chrome, eles são ignorados.

A chave e as configurações ficam salvas só neste navegador.

## No dia

O painel mostra **5 passos de preparação** no topo. Cada um fica verde quando está pronto:

1. **Microfone.** O sistema usa o microfone padrão do computador e mostra o nome dele e o nível do
   sinal. O ideal é um microfone de lapela ou headset, ou uma saída da mesa de som ligada por uma
   interface USB. Evite o microfone embutido do notebook perto das caixas: o eco piora o reconhecimento.
   Se não chegar som por 20 s, o painel avisa.
2. **Tradutor.** O passo fica verde quando o tradutor do Chrome está baixado. Se aparecer
   **Baixar**, clique uma vez, com internet.
3. **Telão.** Clique em **Abrir**, arraste a janela para o telão ou TV e dê
   **duplo clique** (ou tecle **F**) para entrar em tela cheia. Antes de começar, o telão mostra uma
   tela de espera com o título da palestra.
4. **Faixa nos slides.** Clique em **Abrir**. A faixa fica sempre por cima, inclusive do PowerPoint
   e do Google Slides em tela cheia. Arraste-a para a base do projetor; o Chrome lembra a posição.
5. **Celulares.** Fica verde quando a transmissão para os celulares está no ar e mostra quantos
   celulares estão conectados. O botão **QR code** abre o código para a plateia escanear.

Use **Texto de exemplo** para ajustar o tamanho da letra e o número de linhas sem precisar falar.
Depois, clique em **Iniciar legendas** (ou tecle **Espaço**).

**Como a legenda aparece para a plateia:**
- Cada pausa na fala começa uma **linha nova**.
- A frase atual fica em destaque, e as anteriores vão ficando mais apagadas.
- O texto sobe suavemente, sem pular.
- Uma frase de cima que não cabe inteira fica bem apagada, para ninguém ler um pedaço solto.
- Depois de 15 s de silêncio, a legenda esmaece. Ela volta assim que você fala.

| Tecla | Ação |
|---|---|
| Espaço | iniciar / pausar |
| Esc | limpar a tela (por exemplo, numa troca de assunto) |
| P | abrir o telão |
| B | abrir a faixa sobre os slides |
| Q | mostrar ou esconder o QR code grande no telão |
| F ou duplo clique (no telão) | tela cheia |

Em **Configurações → Legenda na tela** você ajusta:
- título mostrado no telão;
- fundo: carvão, grafite, preto ou verde para OBS;
- cor do texto: branco ou dourado;
- tamanho da letra e número de linhas;
- posição: no centro, que é visível por cima das cabeças, ou embaixo.

Ao final, **Transcrição** salva tudo o que foi dito, em português e em espanhol, num arquivo `.txt`.

## Celulares da plateia

Cada participante pode acompanhar no próprio celular, sem instalar nada:

1. **Mostre o QR code.** Ele aparece sozinho na tela de espera do telão. Durante a palestra, tecle
   **Q** (ou passo 5 → **QR code** → **Mostrar QR no telão**) para exibi-lo grande; tecle **Q** de novo
   para voltar às legendas. Na janela do QR code também dá para **copiar o link** e mandar por
   WhatsApp.
2. **O participante escaneia com a câmera e cai direto na tradução simultânea.** A página abre com
   um botão grande, **Escuchar en español**. Com um toque, o próprio celular passa a falar no fone
   cada frase traduzida, com a voz em espanhol do aparelho (de preferência latino-americana).
   - **Por que um toque:** os celulares não deixam nenhum site tocar som sem um toque da pessoa.
   - **Atraso:** se a voz ficar mais de duas frases atrás, ela pula para a mais recente.
   - **Sem som:** a página lembra a pessoa de subir o volume e tirar o celular do modo silencioso.
   - **Só ler:** quem preferir toca em **Prefiero solo leer los subtítulos**, e o celular lembra a
     escolha.
3. **Legendas no celular.** Com ou sem áudio, a página mostra as legendas ao vivo:
   - mesmas frases do telão, uma linha por pausa, com a frase atual em destaque;
   - dá para rolar e reler o que já foi dito;
   - letra maior ou menor (**A−** / **A+**) e tema claro ou escuro;
   - o botão de baixo liga e desliga o áudio a qualquer momento.
4. **Google Tradutor.** O botão **Google** explica como usar o app do Google Tradutor
   (**Tradução ao vivo**, Português → Español) e abre o app. Nesse modo é o próprio app que escuta a
   sala e fala a tradução no fone, com a voz do Google. O Google não permite colocar o tradutor dele
   dentro de outra página nem oferece um link que abra direto a tradução ao vivo. Por isso a pessoa
   escolhe o modo e os idiomas no próprio app.

Como o texto chega aos celulares:
- **Caminho:** o notebook envia as legendas pela internet, por dois servidores públicos gratuitos
  (HiveMQ e EMQX); se um cair, o outro segue.
- **Segurança:** cada mensagem é **assinada** por este computador, e os celulares descartam qualquer
  texto que não tenha essa assinatura. Ninguém da plateia consegue colocar frases falsas na tela dos
  outros.
- **Sala:** o QR code é sempre o mesmo neste navegador. Para trocar, use Configurações → **Criar sala
  nova**.
- **Desligar:** em Configurações → **Transmitir as legendas para os celulares**. Ao desligar, os
  celulares mostram "Transmisión finalizada".
- **Rede:** algumas redes Wi-Fi bloqueiam as portas usadas por esses servidores. Se o passo 5 não
  ficar verde no local, peça aos participantes que usem os dados móveis do celular.

## Ensaio obrigatório (15 minutos, no local se possível)

- [ ] Configurações → **Testar** a chave e **Preparar modo offline**.
- [ ] Conferir o microfone no medidor do painel: falando, a barra verde deve se mexer.
- [ ] Abrir a faixa flutuante sobre os slides em **tela cheia** (PowerPoint, Keynote ou Google
  Slides). Falar por **5 minutos ou mais**, trocando slides com o passador, e confirmar que as
  legendas continuam. Isso prova que o Chrome segue ouvindo mesmo sem estar em primeiro plano.
  Se as legendas pararem, deixe a janela do painel visível em parte da tela do notebook.
- [ ] No Keynote, o modo apresentação às vezes esconde janelas flutuantes. Nesse caso, use a tela
  dedicada ou o OBS.
- [ ] Ver no painel o **Atraso mediano** e o **Custo da sessão**.
- [ ] Com **Texto de exemplo** ligado, ler as legendas do fundo da sala e ajustar **tamanho** e **linhas** em Configurações.
- [ ] Desligar a internet por um momento e ver o tradutor offline assumir (aparece "Chrome" no painel).
- [ ] Escanear o QR code com o próprio celular, tocar em **Escuchar en español** com fone e conferir
  que as legendas e o áudio chegam. Repita com o celular no modo silencioso (no iPhone, a chave
  lateral). Confira também que o passo 5 fica verde na rede Wi-Fi do local.

## Se ficar parado em "Pedindo o microfone" ou "Ligando a voz"

O painel diz o que está faltando:
- **"Pedindo o microfone":** o Chrome está esperando você clicar em **Permitir**. Se o aviso sumiu,
  clique no ícone do microfone (ou do cadeado) na barra de endereço e libere o microfone.
- **"Voz sem resposta":** o reconhecimento de voz do Chrome não começou em 8 s. O painel tenta de novo
  sozinho. Confira:
  - se você está no **Google Chrome** (Brave, Opera, Firefox e Chromium não têm esse recurso);
  - se a internet está funcionando, porque o reconhecimento do Chrome precisa dela;
  - se o microfone está liberado para o site.
- **Celular:** no celular, o painel não usa o medidor de nível, para não disputar o microfone com o
  reconhecimento de voz. O painel foi feito para o computador.

Quer testar o visual sem falar? Abra a página com `?demo=1` no fim do endereço. O português passa a
ser simulado, mas a tradução é a de verdade. Com `?demo=1&motor=falso`, a tradução também é simulada.

## Como funciona (resumo técnico)

- **Reconhecimento:** Web Speech API do Chrome (`pt-BR`), com resultados provisórios a cada fração de
  segundo e resultados finais nas pausas. Se o reconhecimento parar, ele reinicia sozinho, e um vigia
  reinicia o reconhecimento se o microfone tem som e nenhum texto chega há 8 s.
- **Tradução:** o Claude (SDK oficial `@anthropic-ai/sdk`, chamado direto do navegador com a sua chave)
  traduz o trecho que está sendo falado. Ele recebe o contexto dos trechos anteriores, o glossário e a
  tradução provisória já exibida, para a legenda não "pular". Só uma requisição por trecho fica em
  andamento, sempre com o texto mais recente. Quando a frase termina, a versão final substitui a
  provisória.
- **Reserva:** quando o Claude falha, demora mais de 4 a 5 s ou recusa, aquele trecho é traduzido pelo
  Translator API do Chrome. Depois de 3 falhas seguidas, só o Chrome é usado por 30 s.
- **Celulares:** o notebook publica o estado do telão (as últimas frases) como mensagem MQTT retida e
  assinada com ECDSA P-256; quem entra depois recebe o estado atual na hora. A página do participante
  (`p/`) verifica a assinatura com a chave pública que vem no QR code. O áudio usa a síntese de voz do
  próprio celular (`speechSynthesis`) e mantém a tela acesa enquanto toca. A tela de entrada existe
  porque os navegadores só liberam som depois de um toque; no Safari 17 ou mais novo, a página também
  pede o modo de reprodução de áudio (`navigator.audioSession`).
- **Privacidade:** o áudio vai para o serviço de reconhecimento de voz do Google (via Chrome). O texto
  vai para a API da Anthropic (se você usar o Claude) e, com a transmissão ligada, para os servidores
  públicos que levam as legendas aos celulares.
