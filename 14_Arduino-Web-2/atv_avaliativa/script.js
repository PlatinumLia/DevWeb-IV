// Importações usando a versão estável do Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref,onValue} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyD7mgOvX2eNAZgSHtqLPICToWgT0FHpTUE",
  authDomain: "atv-avaliativa-arduino.firebaseapp.com",
  databaseURL: "https://atv-avaliativa-arduino-default-rtdb.firebaseio.com",
  projectId: "atv-avaliativa-arduino",
  storageBucket: "atv-avaliativa-arduino.firebasestorage.app",
  messagingSenderId: "150450596346",
  appId: "1:150450596346:web:53313bad39d25334951c43"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

function buscarDados(){
    fetch('ler.php')
      .then(resposta => resposta.json())
      .then(dados => {
        if(dados){
            const listaDeChaves = Object.keys(dados);
            const ultimaChave = listaDeChaves[listaDeChaves.length - 1];
            const ultimaLeitura = dados[ultimaChave];
    
            document.getElementById("cm").innerText = ultimaLeitura.cm;
            document.getElementById("nivel_agua").innerText = ultimaLeitura.nivel_agua 
    
            const listaHtml = document.getElementById("historico");
            listaHtml.innerHTML = "";
            
            // listaDeChaves.forEach(chave => {
            //     const item = dados[chave];
    
            //     listaHtml.innerHTML += `<td>Distância (cm): ${item.cm} | Nível da água (%): ${item.nivel_agua}<td/>`;
            // });
        }
      });
}

buscarDados();
setInterval(buscarDados, 5000);


const cardDist = document.getElementById('card-dist');
const cardAgua = document.getElementById('card-agua');
const tabelaLeitura = document.getElementById('tabela-leituras');

if(tabelaLeitura){
    const leituraRef = ref(db, "arduino");
    
    onValue(leituraRef, (snapshot) => {
        if(snapshot.exists()){
            const dados = snapshot.val();
            let ultimaLeitura = null;
    
            Object.keys(dados).forEach( (id) => {
                const item = dados[id];
                
                ultimaLeitura = item;
    
                const tr = document.createElement('tr');
                tr.innerHTML = "<td> Distância percorrida pelo som:" + item.cm + " cm | Nível da água: " 
                             + item.nivel_agua + "</td>";
                
                tabelaLeitura.prepend(tr);
            });
    
            if(ultimaLeitura){
                cardDist.innerHTML = ultimaLeitura.cm + " cm";
                cardAgua.innerHTML = ultimaLeitura.nivel_agua + "%";
            }
        }
    });
}