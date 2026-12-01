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
            
            listaDeChaves.forEach(chave => {
                const item = dados[chave];
    
                listaHtml.innerHTML += `<li>Distância (cm): ${item.cm} | Nível da água (%): ${item.nivel_agua}<li/>`;
            });
        }
      });
}

buscarDados();
setInterval(buscarDados, 5000);