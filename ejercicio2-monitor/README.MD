# Ejercicio 2: Monitor de Signos Vitales Espacial

## Descripción
Sistema de monitoreo médico para un astronauta en caminata espacial (EVA) hacia Marte.
El programa recibe lecturas continuas del ritmo cardíaco en BPM, clasifica cada lectura
como normal, alerta leve o emergencia crítica, y aborta la misión automáticamente
si se acumulan 3 emergencias críticas. Al finalizar muestra un resumen completo de la misión.

## Cómo ejecutar
1. Abrir el archivo `index.html` en el navegador.
2. Ingresar el ritmo cardíaco en BPM en cada cuadro de diálogo.
3. Ingresar un **número negativo** para terminar la misión de forma segura.
4. Abrir la consola del navegador con **F12** para ver las alertas y el resumen.

## Lógica utilizada
- Ciclo `while` infinito que se detiene con `break` al terminar la misión o al abortar.
- Validación con `isNaN` y `parseFloat` para ignorar entradas que no sean números.
- Condicionales `if / else if` encadenados para clasificar cada lectura de BPM.
- Contador de emergencias críticas que al llegar a 3 activa el protocolo de abort.
- Funciones separadas para evaluar el BPM y mostrar el resumen final.

## Autores
- Juan kevin betancur sierra
- Curso: Programación Web  
- Semestre: II
