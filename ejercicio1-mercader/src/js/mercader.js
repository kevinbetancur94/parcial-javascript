
// EJERCICIO 1: El Mercader de la Ruta de la Seda

// Pide un número al usuario y lo valida. Si no es número, avisa y repite.
function pedirNumero(mensaje) {
    let valor = parseFloat(prompt(mensaje));
    while (isNaN(valor)) {
        alert("Error: debes ingresar un número válido.");
        valor = parseFloat(prompt(mensaje));
    }
    return valor;
}

// Calcula el impuesto si el subtotal supera 10000 monedas
function calcularImpuesto(subtotal) {
    if (subtotal > 10000) {
        return subtotal * 0.05;
    }
    return 0;
}

// Muestra el resumen final en consola
function mostrarManifiesto(cantidadArticulos, subtotal, impuesto) {
    let costoFinal = subtotal + impuesto;

    console.log("======== MANIFIESTO DE CARGA ========");
    console.log("Tipos de articulos: " + cantidadArticulos);
    console.log("Subtotal: " + subtotal + " monedas de oro");

    if (impuesto > 0) {
        console.log("Impuesto imperial (5%): " + impuesto + " monedas de oro");
    } else {
        console.log("Impuesto: No aplica");
    }

    console.log("Costo final: " + costoFinal + " monedas de oro");
    console.log("=====================================");
}

// ---- PROGRAMA PRINCIPAL ----

let cantidadArticulos = 0;
let subtotal = 0;

while (true) {
    let nombreArticulo = prompt("Nombre del articulo (escribe FIN para terminar):");

    if (nombreArticulo.toUpperCase() === "FIN") {
        break;
    }

    let precioUnitario = pedirNumero("Precio unitario de " + nombreArticulo + ":");
    let cantidadUnidades = pedirNumero("Cantidad de unidades de " + nombreArticulo + ":");

    subtotal = subtotal + (precioUnitario * cantidadUnidades);
    cantidadArticulos = cantidadArticulos + 1;
}

let impuesto = calcularImpuesto(subtotal);
mostrarManifiesto(cantidadArticulos, subtotal, impuesto);
