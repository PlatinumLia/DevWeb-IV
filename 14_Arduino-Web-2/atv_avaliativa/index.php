<!DOCTYPE html>
<html lang="pt-br">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Monitor de vibrações</title>
  <link rel="stylesheet" href="./css/style.css">
</head>

<body>

  <!--- <p>Distância (cm): <strong id="cm">Carregando...</strong> °C</p>
  <p>Nível da água (%): <strong id="nivel_agua">Carregando... </strong> </p> -->

  <div class="container">
    <h1>Monitoramento do Nível da Água</h1>
    <p class="subtitulo">Leitura mais recente gravada no Firebase e histórico anterior</p>

    <div class="dashboard">
      <div class="card">
        <h3>Distância percorrida (cm)</h3>
        <div class="valor" id="card-dist">-- cm</div>
      </div>

      <div class="card">
        <h3>Nível da água (%)</h3>
        <div class="valor" id="card-agua">--%</div>
      </div>

      <div class="card">
        <h3>Estado do nível</h3>
        <span class="badge" id="card-status">Aguardando leitura</span>
      </div>

      <div class="card">
        <h3>Ação necessária</h3>
        <div class="acao-destaque" id="card-acao">Aguardando leitura...</div>
      </div>
    </div>

    <div id="historico" class="tabela-container">
      <h2>Histórico de Leituras Anteriores</h2>
      <table>
        <thead>
          <tr>
            <th>Distância (cm)</th>
            <th>Nível da água (%)</th>
            <th>Estado do nível</th>
            <th>Ação necessária</th>
          </tr>
        </thead>
        <tbody id="tabela-leituras">
          <tr>
            <td colspan="4" class="vazio">Carregando leituras...</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <script type="module" src="script.js"></script>
</body>

</html>