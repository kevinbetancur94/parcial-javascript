# Ejercicio 1: El Mercader de la Ruta de la Seda

## Descripción
Sistema de libro de cuentas digital para un comerciante en la antigua ciudad de Samarcanda.
El programa permite registrar artículos de una caravana (nombre, precio y cantidad),
valida que los datos ingresados sean números, y al finalizar calcula el costo total
aplicando un impuesto del 5% si el subtotal supera las 10.000 monedas de oro.

## Cómo ejecutar
1. Abrir el archivo `index.html` en el navegador.
2. Seguir las instrucciones de los cuadros de diálogo (prompt).
3. Escribir **FIN** cuando quieras terminar de ingresar artículos.
4. Abrir la consola del navegador con **F12** para ver el manifiesto de carga.

## Lógica utilizada
- Ciclo `while` para pedir artículos de forma indefinida hasta que el usuario escriba FIN.
- Validación con `isNaN` y `parseFloat` para evitar que el programa se rompa con letras.
- Condicional `if` para aplicar el impuesto solo cuando el subtotal supera 10.000.
- Funciones separadas para pedir números, calcular impuesto y mostrar el manifiesto.

## Autores
- Juan kevin betancur sierra
- Curso: Programación Web 1
- Semestre: II
