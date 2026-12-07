# Visualizador CNC 3D

Desenvolvi o Visualizador CNC 3D para estudar como comandos G-code se transformam em movimentos tridimensionais de uma ferramenta CNC. A aplicação interpreta os eixos X, Y e Z, desenha a trajetória em uma cena 3D e permite acompanhar a movimentação da ferramenta.

![Demonstração do Visualizador CNC 3D](assets/demo-3d.gif)

### Do código à trajetória

A cena 3D apresenta a peça de trabalho, a grade de referência, os eixos cartesianos, a ferramenta CNC e os segmentos da trajetória.

Ao selecionar uma linha do código, o movimento correspondente fica destacado e suas coordenadas inicial e final são exibidas.

## Tecnologias e ferramentas

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS](https://img.shields.io/badge/CSS-663399?logo=css&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![Three.js](https://img.shields.io/badge/Three.js-000000?logo=three.js&logoColor=white) ![WebGL](https://img.shields.io/badge/WebGL-990000?logo=webgl&logoColor=white) ![Git](https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white) ![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white) ![GitHub CLI](https://img.shields.io/badge/GitHub_CLI-24292F) ![PowerShell](https://img.shields.io/badge/PowerShell-245A91) ![Visual Studio Code](https://img.shields.io/badge/Visual_Studio_Code-007ACC?logo=visual-studio-code&logoColor=white) ![Google Chrome](https://img.shields.io/badge/Google_Chrome-4285F4?logo=google-chrome&logoColor=white) ![ScreenToGif](https://img.shields.io/badge/ScreenToGif-47848F)

## Como experimentar

1. Baixe ou clone o projeto e entre na pasta `visualizador-cnc-3d`.

2. Inicie o servidor local com:

       py -m http.server 8001

3. Abra `http://localhost:8001` no navegador.

4. Altere os valores X, Y e Z no código G e clique em **Visualizar trajetória**.

5. Selecione uma linha para destacar o movimento correspondente.

6. Clique em **Iniciar**, **Pausar** ou **Reiniciar** para controlar a animação da ferramenta.

O visualizador aceita movimentos G0 e G1 com coordenadas absolutas X, Y e Z em milímetros.

## Documentação

- [Repositório do projeto](https://github.com/Isaias-Evaristo/visualizador-cnc-3d)
- [Three.js](https://threejs.org/)
- [Documentação do WebGL](https://developer.mozilla.org/pt-BR/docs/Web/API/WebGL_API)

## Estrutura do projeto

       visualizador-cnc-3d/
       ├── app.js
       ├── index.html
       ├── styles.css
       ├── assets/
       │   └── demo-3d.gif
       └── README.md

## Limitações atuais

O visualizador trabalha atualmente com comandos G0 e G1, coordenadas absolutas e trajetórias lineares no ambiente do navegador.

Os comandos G2 e G3, avanço, rotação do spindle e compensação de ferramenta ainda não estão implementados.

## Próximas evoluções

- adicionar suporte aos comandos G2 e G3;
- criar controle de velocidade;
- mostrar medidas dos segmentos;
- adicionar modo de câmera superior;
- permitir exportar uma imagem da cena;
- criar histórico de programas G-code.

## Contato

[![LinkedIn de Isaías Evaristo](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat)](https://www.linkedin.com/in/isaias-evaristo-69504b430)

[![Enviar e-mail](https://img.shields.io/badge/E--mail-C62828?style=flat&logo=maildotru&logoColor=white)](mailto:isaias-evaristo156@hotmail.com)

## Licença

Projeto desenvolvido para fins de estudo e demonstração de desenvolvimento web e simulação CNC.