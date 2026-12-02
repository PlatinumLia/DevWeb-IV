/*********
  Rui Santos
  Complete project details at https://RandomNerdTutorials.com/esp32-hc-sr04-ultrasonic-arduino/

  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files.

  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.
*********/

#include <WiFi.h>
#include <HTTPClient.h>

//define sound speed in cm/uS
#define SOUND_SPEED 0.034
#define CM_TO_INCH 0.393701

const char* ssid = "Wokwi-GUEST";
const char* password = "";
const char* serverUrl = "http://lia.alwaysdata.net/atv_avaliativa/salvar.php";

const int trigPin = 13;
const int echoPin = 12;
const int EMPTY_TANK_HEIGHT = 425; // Height when the tank is empty
const int FULL_TANK_HEIGHT  =  25; // Height when the tank is full

long duration;
float distanceCm;
int pctNivelAgua;

void setup() {
  Serial.begin(115200); // Starts the serial communication
  pinMode(trigPin, OUTPUT); // Sets the trigPin as an Output
  pinMode(echoPin, INPUT); // Sets the echoPin as an Input

  Serial.print("Conectando ao Wi-Fi");
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("\nConectado ao WI-FI.");
}

void loop() {
  if (isnan(distanceCm)) {
    Serial.println("Falha!");

    return;
  }

  if (WiFi.status() == WL_CONNECTED) {
    // Clears the trigPin
    digitalWrite(trigPin, LOW);
    delayMicroseconds(2);

    // Sets the trigPin on HIGH state for 10 micro seconds
    digitalWrite(trigPin, HIGH);
    delayMicroseconds(10);
    digitalWrite(trigPin, LOW);

    // Reads the echoPin, returns the sound wave travel time in microseconds
    duration = pulseIn(echoPin, HIGH);

    // Calculate the distance
    distanceCm = duration * SOUND_SPEED / 2;
    pctNivelAgua = map((int)distanceCm ,EMPTY_TANK_HEIGHT, FULL_TANK_HEIGHT, 0, 100); // Convert to precentage value based on tank height


    // Prints the distance in the Serial Monitor
    Serial.println("\nDados sendo lidos:");
    Serial.print("Distance (cm): ");
    Serial.println(distanceCm);
    Serial.print("Porcentagem do nível da água: ");
    Serial.println(pctNivelAgua);

    HTTPClient http;
    String urlCompleta = String(serverUrl) + "?cm=" + String(distanceCm) + "&nivel_agua=" + String(pctNivelAgua);
    Serial.print("\nEnviando para: ");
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