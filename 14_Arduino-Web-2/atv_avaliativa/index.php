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
    <h1>Monitoramento do nível da água</h1>
    <label id="painel"></label>


    <!-- Dashboard com os 3 cards dos sensores -->
    <div class="dashboard">

      <div class="card">
        <h3>Distância (cm)</h3>
        <div class="valor" id="card-dist">-- cm</div>
      </div>

      <div class="card">
        <h3>Nível da água (%)</h3>
        <div class="valor" id="card-agua">-- %</div>
      </div>
    </div>

    <div id="historico" class="tabela-container">
      <h2>Histórico de Leituras</h2>

      <table>
        <thead>
          <tr>
            <th>Distância percorrida pelo som (cm)</th>
            <th>Nível da água (%)</th>
          </tr>
        </thead>

        <tbody id="tabela-leituras">
          <!-- As leituras do banco serão carregadas aqui dinamicamente -->
        </tbody>
      </table>
    </div>

  </div>
</body>

</html>

<script type="module" src="script.js"></script>