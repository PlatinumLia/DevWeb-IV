import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyD7mgOvX2eNAZgSHtqLPICToWgT0FHpTUE",
  authDomain: "atv-avaliativa-arduino.firebaseapp.com",
  databaseURL: "https://atv-avaliativa-arduino-default-rtdb.firebaseio.com",
  projectId: "atv-avaliativa-arduino",
  storageBucket: "atv-avaliativa-arduino.firebasestorage.app",
  messagingSenderId: "150450596346",
  appId: "1:150450596346:web:53313bad39d25334951c43"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const cardDist = document.getElementById("card-dist");
const cardAgua = document.getElementById("card-agua");
const cardStatus = document.getElementById("card-status");
const cardAcao = document.getElementById("card-acao");
const tabelaLeitura = document.getElementById("tabela-leituras");

function avaliarLeitura(item) {
  const pct = Number(item.nivel_agua);
  let textoStatus = item.status ? String(item.status).trim() : "";

  if (!textoStatus) {
    if (pct <= 15) textoStatus = "Muito baixo";
    else if (pct <= 39) textoStatus = "Baixo";
    else if (pct <= 74) textoStatus = "Médio";
    else if (pct <= 100) textoStatus = "Alto";
    else textoStatus = "Transbordando";
  }

  const normalizado = textoStatus.toLowerCase();

  if (normalizado.includes("muito baixo")) {
    return {
      texto: textoStatus,
      classe: "status-muito-baixo",
      acao: "É necessário encher o recipiente com urgência."
    };
  }

  if (normalizado === "baixo") {
    return {
      texto: textoStatus,
      classe: "status-baixo",
      acao: "É necessário encher o recipiente."
    };
  }

  if (normalizado.includes("médio") || normalizado.includes("medio")) {
    return {
      texto: textoStatus,
      classe: "status-medio",
      acao: "Nível adequado; apenas acompanhar as leituras."
    };
  }

  if (normalizado === "alto") {
    return {
      texto: textoStatus,
      classe: "status-alto",
      acao: "Nível alto; monitorar para evitar excesso."
    };
  }

  return {
    texto: textoStatus || "Transbordando",
    classe: "status-transbordando",
    acao: "Interromper a entrada de água imediatamente e verificar o recipiente."
  };
}

function aplicarClasseStatus(elemento, classeStatus) {
  if (!elemento) return;
  elemento.classList.remove(
    "status-muito-baixo",
    "status-baixo",
    "status-medio",
    "status-alto",
    "status-transbordando"
  );
  if (classeStatus) {
    elemento.classList.add(classeStatus);
  }
}

if (tabelaLeitura) {
  const leituraRef = ref(db, "arduino");

  onValue(leituraRef, (snapshot) => {
    tabelaLeitura.innerHTML = "";

    if (!snapshot.exists()) {
      if (cardDist) cardDist.innerText = "-- cm";
      if (cardAgua) cardAgua.innerText = "--%";
      if (cardStatus) {
        cardStatus.innerText = "Sem dados";
        aplicarClasseStatus(cardStatus, "");
      }
      if (cardAcao) cardAcao.innerText = "Aguardando leitura...";
      tabelaLeitura.innerHTML = `<tr><td colspan="4" class="vazio">Nenhuma leitura gravada ainda.</td></tr>`;
      return;
    }

    const registros = Object.values(snapshot.val());
    if (registros.length === 0) return;

    const leituraMaisRecente = registros[registros.length - 1];
    const infoAtual = avaliarLeitura(leituraMaisRecente);

    if (cardDist) cardDist.innerText = `${Number(leituraMaisRecente.cm).toFixed(1)} cm`;
    if (cardAgua) cardAgua.innerText = `${Number(leituraMaisRecente.nivel_agua)}%`;
    if (cardStatus) {
      cardStatus.innerText = infoAtual.texto;
      aplicarClasseStatus(cardStatus, infoAtual.classe);
    }
    if (cardAcao) cardAcao.innerText = infoAtual.acao;

    const historicoAnterior = registros.slice(0, -1).reverse();

    if (historicoAnterior.length === 0) {
      tabelaLeitura.innerHTML = `<tr><td colspan="4" class="vazio">Ainda não há leituras anteriores a esta.</td></tr>`;
      return;
    }

    historicoAnterior.forEach((item) => {
      const infoItem = avaliarLeitura(item);
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td>${Number(item.cm).toFixed(1)} cm</td>
        <td>${Number(item.nivel_agua)}%</td>
        <td><span class="badge ${infoItem.classe}">${infoItem.texto}</span></td>
        <td>${infoItem.acao}</td>
      `;

      tabelaLeitura.appendChild(tr);
    });
  });
}