// ===============================
// EJERCICIO 1 - PALÍNDROMO
// ===============================

function verificarPalindromo() {

    // Obtener texto ingresado
    let texto = document.getElementById("palindromoInput").value;

    // Eliminar espacios al inicio y final
    texto = texto.trim();

    // Validar campo vacío
    if (texto === "") {

        document.getElementById("resultadoPalindromo").innerHTML =
            "Por favor ingrese una palabra o frase";

        return;
    }

    // Convertir a minúsculas y quitar espacios
    let textoLimpio = texto.toLowerCase().replace(/\s/g, "");

    // Invertir texto
    let textoInvertido = textoLimpio.split("").reverse().join("");

    // Verificar si es palíndromo
    if (textoLimpio === textoInvertido) {

        document.getElementById("resultadoPalindromo").innerHTML =
            "Sí es un palíndromo";

    } else {

        document.getElementById("resultadoPalindromo").innerHTML =
            "No es un palíndromo";
    }
}
// ===============================
// EJERCICIO 2 - NÚMERO MAYOR
// ===============================

function numeroMayor() {

    // Obtener los números ingresados
    let num1 = parseFloat(document.getElementById("numero1").value);
    let num2 = parseFloat(document.getElementById("numero2").value);

    // Validar que los campos no estén vacíos
    if (isNaN(num1) || isNaN(num2)) {

        document.getElementById("resultadoMayor").innerHTML =
            "Por favor ingrese ambos números";

        return;
    }

    // Comparar números
    if (num1 > num2) {

        document.getElementById("resultadoMayor").innerHTML =
            "El número mayor es: " + num1;

    } else if (num2 > num1) {

        document.getElementById("resultadoMayor").innerHTML =
            "El número mayor es: " + num2;

    } else {

        document.getElementById("resultadoMayor").innerHTML =
            "Los dos números son iguales";
    }
}
// ===============================
// EJERCICIO 3 - MOSTRAR VOCALES
// ===============================

function mostrarVocales() {

    // Obtener frase ingresada
    let frase = document.getElementById("fraseVocales").value;

    // Convertir a minúsculas
    frase = frase.toLowerCase();

    // Variable para guardar vocales encontradas
    let vocalesEncontradas = "";

    // Recorrer frase letra por letra
    for (let i = 0; i < frase.length; i++) {

        let letra = frase[i];

        // Verificar si es vocal
        if (
            letra === "a" ||
            letra === "e" ||
            letra === "i" ||
            letra === "o" ||
            letra === "u"
        ) {

            vocalesEncontradas += letra + " ";
        }
    }

    // Mostrar resultado
    if (vocalesEncontradas === "") {

        document.getElementById("resultadoVocales").innerHTML =
            "No se encontraron vocales";

    } else {

        document.getElementById("resultadoVocales").innerHTML =
            "Las vocales encontradas son: " + vocalesEncontradas;
    }
}

// ===============================
// EJERCICIO 4 - CONTAR VOCALES
// ===============================

function contarVocales() {

    // Obtener frase ingresada
    let frase = document.getElementById("fraseConteo").value;

    // Convertir a minúsculas
    frase = frase.toLowerCase();

    // Contadores
    let contadorA = 0;
    let contadorE = 0;
    let contadorI = 0;
    let contadorO = 0;
    let contadorU = 0;

    // Recorrer frase letra por letra
    for (let i = 0; i < frase.length; i++) {

        let letra = frase[i];

        // Contar vocales
        if (letra === "a") {
            contadorA++;
        }

        else if (letra === "e") {
            contadorE++;
        }

        else if (letra === "i") {
            contadorI++;
        }

        else if (letra === "o") {
            contadorO++;
        }

        else if (letra === "u") {
            contadorU++;
        }
    }

    // Mostrar resultado
    document.getElementById("resultadoConteo").innerHTML =
        "A: " + contadorA + "<br>" +
        "E: " + contadorE + "<br>" +
        "I: " + contadorI + "<br>" +
        "O: " + contadorO + "<br>" +
        "U: " + contadorU;
}

// ===============================
// AJAX - EJERCICIO 1
// Cargar URL automáticamente
// ===============================

window.onload = function () {

    // Mostrar URL actual de la página
    document.getElementById("urlInput").value =
        window.location.href;
};

// ===============================
// AJAX - EJERCICIOS 2 Y 3
// Mostrar contenidos y estado
// ===============================

function mostrarContenido() {

    // Obtener URL ingresada
    let url = document.getElementById("urlInput").value;

    // Crear objeto AJAX
    let peticion = new XMLHttpRequest();

    // Abrir conexión
    peticion.open("GET", url, true);

    // Detectar cambios de estado
    peticion.onreadystatechange = function () {

        let estadoTexto = "";

        switch (peticion.readyState) {

            case 0:
                estadoTexto = "No iniciada";
                break;

            case 1:
                estadoTexto = "Conexión establecida";
                break;

            case 2:
                estadoTexto = "Petición recibida";
                break;

            case 3:
                estadoTexto = "Cargando";
                break;

            case 4:
                estadoTexto = "Completada";
                break;
        }

        // Mostrar estado actual
        document.getElementById("estado").innerHTML =
            estadoTexto;
    };

    // Cuando se complete la petición
peticion.onload = function () {

    // Mostrar contenido recibido
    document.getElementById("contenidos").innerText =
        peticion.responseText;

    // Mostrar cabeceras HTTP
    document.getElementById("cabeceras").innerText =
        peticion.getAllResponseHeaders();

    // Mostrar código de estado
    document.getElementById("codigoEstado").innerHTML =
        peticion.status + " " + peticion.statusText;
};

    // Enviar petición
    peticion.send();
}