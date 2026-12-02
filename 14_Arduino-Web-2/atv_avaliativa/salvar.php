<?php
$dt_cm = $_GET['cm'] ?? null;
$pct_agua = $_GET['nivel_agua'] ?? null;
$status_param = $_GET['status'] ?? null;

function statusPorNivel(int $pct): string {
  if ($pct <= 15) return "Muito baixo";
  if ($pct <= 39) return "Baixo";
  if ($pct <= 74) return "Médio";
  if ($pct <= 100) return "Alto";
  return "Transbordando";
}

if ($dt_cm !== null && $pct_agua !== null && $dt_cm !== '' && $pct_agua !== '') {
  $cm_val = (float)$dt_cm;
  $pct_val = (int)$pct_agua;

  if ($pct_val < 0) {
    echo "Nivel abaixo de 0%: dado nao gravado";
    exit;
  }

  if ($pct_val > 102) {
    $pct_val = 102;
  }

  $status_val = ($status_param !== null && trim($status_param) !== '')
    ? trim($status_param)
    : statusPorNivel($pct_val);

  $url = "https://atv-avaliativa-arduino-default-rtdb.firebaseio.com/arduino.json?auth=d3eyZDbToyqnKigQuJbDoS39baiPQuSSBHh9RZ7Y";

  $dados = json_encode([
    "cm" => $cm_val,
    "nivel_agua" => $pct_val,
    "status" => $status_val
  ], JSON_UNESCAPED_UNICODE);

  $opcoes = [
    'http' => [
      'method' => 'POST',
      'header' => "Content-Type: application/json\r\n",
      'content' => $dados
    ]
  ];

  $resposta = file_get_contents($url, false, stream_context_create($opcoes));
  echo "Firebase respondeu: " . $resposta;
} else {
  echo "Faltam parametros";
}
?>