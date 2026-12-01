<?php
$dt_cm = $_GET['cm'] ?? null;
$pct_agua = $_GET['nivel_agua'] ?? null;

if($dt_cm && $pct_agua){
  $url = "https://atv-avaliativa-arduino-default-rtdb.firebaseio.com/arduino.json?auth=d3eyZDbToyqnKigQuJbDoS39baiPQuSSBHh9RZ7Y";

  $dados = json_encode([
     "cm" => (float)$dt_cm,
     "nivel_agua" => (int)$pct_agua,  
   ]);

  $opcoes = [
    'http' => [
      'method' => 'POST',
      'header' => 'Content-Type: application/json\r\n',
      'content' => $dados
    ]
  ];
  
  $resposta = file_get_contents($url, false, stream_context_create($opcoes));

  echo "Firebase respondeu: " . $resposta;
}else{
  echo "Faltam parâmetros";
}

?>