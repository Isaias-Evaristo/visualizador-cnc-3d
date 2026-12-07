import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js";

const programa = document.querySelector("#programa");
const botaoVisualizar = document.querySelector("#visualizar");
const mensagem = document.querySelector("#mensagem");
const cena = document.querySelector("#cena");
const iniciar = document.querySelector("#iniciar");
const pausar = document.querySelector("#pausar");
const reiniciar = document.querySelector("#reiniciar");

const scene = new THREE.Scene();
scene.background = new THREE.Color("#0f172a");

const camera = new THREE.PerspectiveCamera(
  45,
  cena.clientWidth / cena.clientHeight,
  0.1,
  1000
);

camera.position.set(90, 80, 100);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(cena.clientWidth, cena.clientHeight);
cena.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(30, 0, 15);

scene.add(new THREE.AmbientLight("#ffffff", 1.8));

const luz = new THREE.DirectionalLight("#ffffff", 2);
luz.position.set(50, 100, 80);
scene.add(luz);

scene.add(new THREE.GridHelper(140, 14, "#475569", "#1e293b"));
scene.add(new THREE.AxesHelper(45));

const peca = new THREE.Mesh(
  new THREE.BoxGeometry(60, 3, 30),
  new THREE.MeshStandardMaterial({
    color: "#94a3b8",
    transparent: true,
    opacity: 0.32,
  })
);

peca.position.set(30, -1.5, 15);
scene.add(peca);

const ferramenta = new THREE.Mesh(
  new THREE.CylinderGeometry(1.8, 1.8, 12, 24),
  new THREE.MeshStandardMaterial({ color: "#f59e0b" })
);

ferramenta.position.set(0, 8, 0);
scene.add(ferramenta);

let movimentosAtuais = [];
let linhas3D = [];
let pontos = [];
let indiceAtual = 0;
let progresso = 0;
let animando = false;
let ultimoTempo = performance.now();

const velocidade = 0.8;

function analisarCodigo(texto) {
  const resultado = [];
  let atual = { x: 0, y: 5, z: 0 };

  for (const [indice, original] of texto.split(/\r?\n/).entries()) {
    const linha = original.trim().toUpperCase();

    if (!linha) continue;

    const comando = /^(G0|G1)\b/.exec(linha);

    if (!comando) {
      throw new Error(`Linha ${indice + 1}: use G0 ou G1.`);
    }

    const destino = { ...atual };

    for (const eixo of ["X", "Y", "Z"]) {
      const encontrado = new RegExp(
        `${eixo}\\s*([+-]?\\d+(?:\\.\\d+)?)`
      ).exec(linha);

      if (encontrado) {
        destino[eixo.toLowerCase()] = Number(encontrado[1]);
      }
    }

    resultado.push({
      numero: indice + 1,
      texto: linha,
      tipo: comando[1],
      inicio: { ...atual },
      fim: { ...destino },
    });

    atual = destino;
  }

  if (!resultado.length) {
    throw new Error("Digite pelo menos um movimento G0 ou G1.");
  }

  return resultado;
}

function corDoMovimento(movimento) {
  if (movimento.fim.z < 0) return "#ef4444";
  if (movimento.fim.z > 0) return "#22c55e";
  return "#38bdf8";
}

function ponto3D(ponto) {
  return new THREE.Vector3(ponto.x, ponto.z, ponto.y);
}

function criarTrajetoria(movimentos) {
  for (const linha of linhas3D) {
    scene.remove(linha);
    linha.geometry.dispose();
    linha.material.dispose();
  }

  linhas3D = [];

  movimentos.forEach((movimento) => {
    const geometria = new THREE.BufferGeometry().setFromPoints([
      ponto3D(movimento.inicio),
      ponto3D(movimento.fim),
    ]);

    const linha = new THREE.Line(
      geometria,
      new THREE.LineBasicMaterial({
        color: corDoMovimento(movimento),
        transparent: true,
        opacity: 0.85,
      })
    );

    linhas3D.push(linha);
    scene.add(linha);
  });
}

function criarLista(movimentos) {
  let lista = document.querySelector("#lista-movimentos");

  if (!lista) {
    lista = document.createElement("ol");
    lista.id = "lista-movimentos";
    lista.className = "lista-movimentos";
    programa.insertAdjacentElement("afterend", lista);
  }

  lista.innerHTML = "";

  movimentos.forEach((movimento, indice) => {
    const item = document.createElement("li");
    const botao = document.createElement("button");

    botao.type = "button";
    botao.textContent = `${movimento.numero}. ${movimento.texto}`;

    botao.addEventListener("click", () => {
      selecionarMovimento(indice);
    });

    item.appendChild(botao);
    lista.appendChild(item);
  });
}

function selecionarMovimento(indice) {
  linhas3D.forEach((linha, atual) => {
    linha.material.opacity = atual === indice ? 1 : 0.18;
  });

  document.querySelectorAll("#lista-movimentos button").forEach(
    (botao, atual) => {
      botao.classList.toggle("selecionado", atual === indice);
    }
  );

  const movimento = movimentosAtuais[indice];

  mensagem.textContent =
    `Linha ${movimento.numero}: ${movimento.texto} | ` +
    `de (${movimento.inicio.x}, ${movimento.inicio.y}, ${movimento.inicio.z}) ` +
    `até (${movimento.fim.x}, ${movimento.fim.y}, ${movimento.fim.z})`;
}

function atualizarFerramenta() {
  if (pontos.length < 2) return;

  const inicio = pontos[indiceAtual];
  const fim = pontos[indiceAtual + 1] || pontos[0];

  const atual = {
    x: inicio.x + (fim.x - inicio.x) * progresso,
    y: inicio.y + (fim.y - inicio.y) * progresso,
    z: inicio.z + (fim.z - inicio.z) * progresso,
  };

  ferramenta.position.set(atual.x, atual.z + 6, atual.y);
}

function visualizar() {
  try {
    movimentosAtuais = analisarCodigo(programa.value);
    pontos = [];

    movimentosAtuais.forEach((movimento) => {
      pontos.push(movimento.inicio);
      pontos.push(movimento.fim);
    });

    criarTrajetoria(movimentosAtuais);
    criarLista(movimentosAtuais);

    indiceAtual = 0;
    progresso = 0;
    atualizarFerramenta();
    selecionarMovimento(0);
  } catch (erro) {
    mensagem.textContent = erro.message;
  }
}

function animar(tempoAtual) {
  requestAnimationFrame(animar);

  const delta = Math.min((tempoAtual - ultimoTempo) / 1000, 0.05);
  ultimoTempo = tempoAtual;

  if (animando && pontos.length > 1) {
    progresso += delta * velocidade;

    if (progresso >= 1) {
      progresso = 0;
      indiceAtual++;

      if (indiceAtual >= pontos.length - 1) {
        indiceAtual = 0;
      }
    }

    atualizarFerramenta();
  }

  controls.update();
  renderer.render(scene, camera);
}

function redimensionar() {
  camera.aspect = cena.clientWidth / cena.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(cena.clientWidth, cena.clientHeight);
}

botaoVisualizar.addEventListener("click", visualizar);

iniciar.addEventListener("click", () => {
  animando = true;
});

pausar.addEventListener("click", () => {
  animando = false;
});

reiniciar.addEventListener("click", () => {
  animando = false;
  indiceAtual = 0;
  progresso = 0;
  atualizarFerramenta();
});

window.addEventListener("resize", redimensionar);

visualizar();
animar(performance.now());