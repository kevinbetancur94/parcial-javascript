// EJERCICIO 2: Monitor de Signos Vitales Espacial

// Evalúa el BPM y retorna el tipo de estado del astronauta
function evaluarBPM(bpm) {
    if (bpm < 40 || bpm > 130) {
        return "critico";
    } else if (bpm >= 40 && bpm < 60) {
        return "alertaBaja";
    } else if (bpm > 100 && bpm <= 130) {
        return "alertaAlta";
    } else {
        return "normal";
    }
}

// Muestra el resumen final de la misión en consola
function mostrarResumen(totalLecturas, sumaBPM, alertasLeves, criticos) {
    let promedio = sumaBPM / totalLecturas;

    console.log("RESUMEN DE MISION EVA");
    console.log("Total de lecturas: " + totalLecturas);
    console.log("Ritmo cardiaco promedio: " + promedio.toFixed(2) + " BPM");
    console.log("Alertas leves: " + alertasLeves);
    console.log("Emergencias criticas: " + criticos);
    console.log("=======================================");
}

// ---- PROGRAMA PRINCIPAL ----

let totalLecturas = 0;
let sumaBPM = 0;
let alertasLeves = 0;
let criticos = 0;

while (true) {
    let entrada = prompt("Ingresa BPM del astronauta (número negativo para terminar misión):");
    let bpm = parseFloat(entrada);

    if (isNaN(bpm)) {
        console.log("Lectura invalida. Intenta de nuevo.");
        continue;
    }

    if (bpm < 0) {
        break;
    }

    totalLecturas = totalLecturas + 1;
    sumaBPM = sumaBPM + bpm;

    let estado = evaluarBPM(bpm);

    if (estado === "normal") {
        console.log("BPM: " + bpm + " → Normal.");

    } else if (estado === "alertaBaja") {
        alertasLeves = alertasLeves + 1;
        console.log("BPM: " + bpm + " → Alerta: Hipotermia o Bradicardia leve.");

    } else if (estado === "alertaAlta") {
        alertasLeves = alertasLeves + 1;
        console.log("BPM: " + bpm + " → Alerta: Taquicardia leve.");

    } else if (estado === "critico") {
        criticos = criticos + 1;
        console.log("BPM: " + bpm + " → EMERGENCIA CRITICA. Acumuladas: " + criticos + "/3");

        if (criticos >= 3) {
            console.log("ESTADO CRITICO: CAMINATA ABORTADA");
            break;
        }
    }
}

if (totalLecturas > 0) {
    mostrarResumen(totalLecturas, sumaBPM, alertasLeves, criticos);
}
