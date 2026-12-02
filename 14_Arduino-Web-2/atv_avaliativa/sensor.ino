#include <WiFi.h>
#include <HTTPClient.h>

#define SOUND_SPEED 0.034

const char* ssid = "Wokwi-GUEST";
const char* password = "";
const char* serverUrl = "http://lia.alwaysdata.net/atv_avaliativa/salvar.php";

const int trigPin = 13;
const int echoPin = 12;
const int EMPTY_TANK_HEIGHT = 425; // Altura quando a caixa esta vazia (cm)
const int FULL_TANK_HEIGHT  = 25;  // Altura quando a caixa esta cheia (cm)

long duration;
float distanceCm;
int pctNivelAgua;

String definirStatusNivel(int pct) {
  if (pct <= 15) return "Muito baixo";
  if (pct <= 39) return "Baixo";
  if (pct <= 74) return "Médio";
  if (pct <= 100) return "Alto";
  return "Transbordando";
}

String urlEncodeBasico(String texto) {
  texto.replace(" ", "%20");
  texto.replace("é", "%C3%A9");
  texto.replace("É", "%C3%89");
  return texto;
}

void setup() {
  Serial.begin(115200);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);

  Serial.print("Conectando ao Wi-Fi");
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("\nConectado ao WI-FI.");
}

void loop() {
  if (WiFi.status() == WL_CONNECTED) {
    digitalWrite(trigPin, LOW);
    delayMicroseconds(2);

    digitalWrite(trigPin, HIGH);
    delayMicroseconds(10);
    digitalWrite(trigPin, LOW);

    duration = pulseIn(echoPin, HIGH, 30000);
    distanceCm = (duration * SOUND_SPEED) / 2.0;

    if (isnan(distanceCm) || duration == 0) {
      Serial.println("Falha na leitura do sensor ultrassonico.");
      delay(5000);
      return;
    }

    int nivelBruto = map((int)round(distanceCm), EMPTY_TANK_HEIGHT, FULL_TANK_HEIGHT, 0, 100);

    Serial.println("\nDados lidos:");
    Serial.print("Distancia (cm): ");
    Serial.println(distanceCm);
    Serial.print("Nivel bruto (%): ");
    Serial.println(nivelBruto);

    if (nivelBruto < 0) {
      Serial.println("Nivel abaixo de 0%. Dado nao sera gravado.");
      delay(5000);
      return;
    }

    pctNivelAgua = constrain(nivelBruto, 0, 102);
    String statusNivel = definirStatusNivel(pctNivelAgua);

    Serial.print("Nivel a gravar (%): ");
    Serial.println(pctNivelAgua);
    Serial.print("Status definido no ESP32: ");
    Serial.println(statusNivel);

    HTTPClient http;
    String urlCompleta = String(serverUrl) +
      "?cm=" + String(distanceCm, 1) +
      "&nivel_agua=" + String(pctNivelAgua) +
      "&status=" + urlEncodeBasico(statusNivel);

    Serial.print("Enviando para: ");
    Serial.println(urlCompleta);

    http.begin(urlCompleta);
    int httpResponseCode = http.GET();

    if (httpResponseCode > 0) {
      String payload = http.getString();
      Serial.print("Resposta do PHP: ");
      Serial.println(payload);
    } else {
      Serial.print("Erro HTTP: ");
      Serial.println(httpResponseCode);
    }
    http.end();

    delay(20000);
  }
}