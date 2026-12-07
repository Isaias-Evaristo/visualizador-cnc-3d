# Visualizador CNC 3D

Aplicação web para visualizar e simular trajetórias CNC tridimensionais a partir de comandos G-code.

O projeto interpreta movimentos G0 e G1 com coordenadas absolutas nos eixos X, Y e Z, desenha a trajetória em uma cena 3D e movimenta uma ferramenta virtual sobre o percurso.

## Demonstração

A cena apresenta:

- peça de trabalho transparente;
- grade de referência;
- eixos cartesianos;
- ferramenta CNC cilíndrica;
- trajetória colorida;
- câmera com rotação e zoom;
- animação progressiva do movimento.

## Recursos

- interpretação de comandos G0 e G1;
- suporte às coordenadas X, Y e Z;
- seleção individual de cada movimento;
- destaque visual do segmento selecionado;
- exibição das coordenadas inicial e final;
- animação suave da ferramenta;
- controles para iniciar, pausar e reiniciar;
- navegação 3D com rotação, zoom e deslocamento.

## Exemplo de código G

    G0 X0 Y0 Z5
    G1 X60 Y0 Z0
    G1 X60 Y30 Z-2
    G1 X0 Y30 Z-2
    G1 X0 Y0 Z-2
    G0 X0 Y0 Z5

## Como executar

Clone o projeto:

    git clone https://github.com/Isaias-Evaristo/visualizador-cnc-3d.git

Entre na pasta:

    cd visualizador-cnc-3d

Inicie o servidor local:

    py -m http.server 8001

Abra no navegador:

    http://localhost:8001

O projeto deve ser executado por um servidor local porque utiliza módulos JavaScript e importação do Three.js.

## Como utilizar

1. Insira ou altere o código G na caixa de texto.
2. Clique em Visualizar trajetória.
3. Clique em uma linha para destacar o movimento correspondente.
4. Use o mouse para girar, aproximar e afastar a cena 3D.
5. Clique em Iniciar para movimentar a ferramenta.
6. Clique em Pausar para interromper a animação.
7. Clique em Reiniciar para voltar ao início.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Three.js
- OrbitControls
- WebGL
- Git
- GitHub
- GitHub CLI
- PowerShell

## Ferramentas utilizadas

- Visual Studio Code
- PowerShell
- Git
- GitHub
- GitHub CLI
- Google Chrome
- Three.js
- WebGL
- ScreenToGif

## Estrutura do projeto

    visualizador-cnc-3d/
    ├── app.js
    ├── index.html
    ├── styles.css
    └── README.md

## Limitações atuais

O visualizador é uma ferramenta educacional. Atualmente trabalha com:

- comandos G0 e G1;
- coordenadas absolutas;
- trajetórias lineares;
- visualização no navegador.

Os comandos G2 e G3, avanço, spindle e compensação de ferramenta ainda não estão implementados.

## Próximas evoluções

- adicionar suporte aos comandos G2 e G3;
- criar controle de velocidade;
- mostrar medidas dos segmentos;
- adicionar modo de câmera superior;
- permitir exportar uma imagem da cena;
- criar histórico de programas G-code.

## Contato

Isaías Evaristo

LinkedIn: https://www.linkedin.com/in/isaias-evaristo-69504b430

E-mail: isaias-evaristo156@hotmail.com

## Licença

Projeto desenvolvido para fins de estudo e demonstração de desenvolvimento web e simulação CNC.