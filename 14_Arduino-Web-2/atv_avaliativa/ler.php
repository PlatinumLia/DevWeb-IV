<?php
header('Content-Type: application/json');

$url = "https://atv-avaliativa-arduino-default-rtdb.firebaseio.com/arduino.json?auth=d3eyZDbToyqnKigQuJbDoS39baiPQuSSBHh9RZ7Y";

$dados = file_get_contents($url);

echo $dados;

?>