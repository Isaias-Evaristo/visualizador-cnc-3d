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

const grade = new THREE.GridHelper(140, 14, "#475569", "#1e293b");
scene.add(grade);

const eixos = new THREE.AxesHelper(45);
scene.add(eixos);

const materialPeca = new THREE.MeshStandardMaterial({
  color: "#94a3b8",
  transparent: true,
  opacity: 0.32,
});

const peca = new THREE.Mesh(
  new THREE.BoxGeometry(60, 3, 30),
  materialPeca
);

peca.position.set(30, -1.5, 15);
scene.add(peca);

const materialFerramenta = new THREE.MeshStandardMaterial({
  color: "#f59e0b",
});

const ferramenta = new THREE.Mesh(
  new THREE.CylinderGeometry(1.8, 1.8, 12, 24),
  materialFerramenta
);

ferramenta.position.set(0, 8, 0);
scene.add(ferramenta);

let pontos = [];
let trajetoria;
let animando = false;
let indiceAtual = 0;

function analisarCodigo(texto) {
  const resultado = [];
  let atual = { x: 0, y: 5, z: 0 };

  for (const [indice, linhaOriginal] of texto.split(/\r?\n/).entries()) {
    const linha = linhaOriginal.trim().toUpperCase();

    if (!linha) continue;

    const comando = /^(G0|G1)\b/.exec(linha);

    if (!comando) {
      throw new Error(`Linha ${indice + 1}: use G0 ou G1.`);
    }

    const destino = { ...atual };

    for (const eixo of ["X", "Y", "Z"]) {
      const valor = new RegExp(`${eixo}\\s*([+-]?\\d+(?:\\.\\d+)?)`).exec(
        linha
      );

      if (valor) {
        destino[eixo.toLowerCase()] = Number(valor[1]);
      }
    }

    resultado.push({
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

function criarTrajetoria(movimentos) {
  if (trajetoria) {
    scene.remove(trajetoria);
  }

  const grupo = new THREE.Group();

  for (const movimento of movimentos) {
    const inicio = new THREE.Vector3(
      movimento.inicio.x,
      movimento.inicio.z,
      movimento.inicio.y
    );

    const fim = new THREE.Vector3(
      movimento.fim.x,
      movimento.fim.z,
      movimento.fim.y
    );

    const geometria = new THREE.BufferGeometry().setFromPoints([
      inicio,
      fim,
    ]);

    const material = new THREE.LineBasicMaterial({
      color: corDoMovimento(movimento),
      linewidth: 3,
    });

    grupo.add(new THREE.Line(geometria, material));
  }

  trajetoria = grupo;
  scene.add(trajetoria);
}

function atualizarFerramenta() {
  if (!pontos.length) return;

  const ponto = pontos[indiceAtual];

  ferramenta.position.set(ponto.x, ponto.z + 6, ponto.y);
}

function visualizar() {
  try {
    const movimentos = analisarCodigo(programa.value);

    pontos = [];

    for (const movimento of movimentos) {
      pontos.push({
        x: movimento.inicio.x,
        y: movimento.inicio.y,
        z: movimento.inicio.z,
      });

      pontos.push({
        x: movimento.fim.x,
        y: movimento.fim.y,
        z: movimento.fim.z,
      });
    }

    criarTrajetoria(movimentos);

    indiceAtual = 0;
    atualizarFerramenta();

    mensagem.textContent = "";
  } catch (erro) {
    mensagem.textContent = erro.message;
  }
}

function animar() {
  requestAnimationFrame(animar);

  if (animando && pontos.length) {
    indiceAtual = (indiceAtual + 1) % pontos.length;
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
  atualizarFerramenta();
});

window.addEventListener("resize", redimensionar);

visualizar();
animar();