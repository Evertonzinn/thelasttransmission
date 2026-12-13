# Última Transmissão / The Last Transmission

MVP experimental de exploração narrativa para navegador. Execute `npm install` e `npm run dev` (Node.js 20.19+ ou 22.12+). Abra o endereço mostrado no terminal.

Capítulo 1: O sinal. Explore a cidade, entre na torre, investigue o registro e responda à transmissão. As realidades são independentes; a intervenção não reescreve a cidade do protagonista. O roteiro do protótipo é provisório.

Controles: WASD, mouse, Shift para correr, E para interagir, M mapa, J caderno, F lanterna, Esc pausa. O jogo usa teclado e mouse.

Sem backend, contas ou serviços externos em execução. Assets geométricos procedurais, áudio sintetizado e legendas provisórias. `npm run build` gera dist/; `npm test` verifica a lógica narrativa.

## MVP 0.2 — Nó 07
A cidade tem arquitetura vertical futurista, infraestrutura autônoma desativada e torre de controle aéreo com cabine a 32 m. Entre pela avenida central, aproxime-se do painel do elevador no fundo do térreo, mire e pressione E, depois selecione Viajar. Na cabine, use o console de comunicação à esquerda e o registro à direita. O painel central leva de volta ao térreo. O elevador é uma transição interativa sem animação contínua. O minimapa muda de acordo com o andar.

Validação manual: iniciar; chegar à entrada; subir; captar sinal; consultar registro; responder; ouvir consequência; descer; verificar colisões nas janelas e reiniciar para testar a outra escolha. Não há assets externos nem nova dependência.
