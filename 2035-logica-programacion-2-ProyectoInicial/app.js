let numeroSecreto = 0;
let intentos = 0;
let listaDeNumerosSorteados = [];
let numeroMaximo = 10;
/*
let titulo = document.querySelector('h1');
titulo.innerHTML = 'Juego del número secreto';

let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Indica un número entre 1 y 10';
*/
function asignarElementoTexto(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}
function verificarElemento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    if (numeroDeUsuario == numeroSecreto){
        asignarElementoTexto('p', `¡Felicidades! ¡Has adivinado el número secreto en
             ${intentos} ${intentos === 1 ? 'intento' : 'intentos'}!`);
             document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        // El número es incorrecto
        if (numeroDeUsuario > numeroSecreto){
            asignarElementoTexto('p', 'El número secreto es menor');
        } else {
            asignarElementoTexto('p', 'El número secreto es mayor');
        }
        intentos++;
        limpiarInput();
    }
    return;
}

function limpiarInput(){
    document.querySelector('#valorUsuario').value = '';
}
function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
    console.log(numeroGenerado);
    console.log(listaDeNumerosSorteados);

    //Si ya sorteamos todos los numeros posibles
    if (listaDeNumerosSorteados.length == numeroMaximo) {
        asignarElementoTexto('p', '¡Has agotado todos los números posibles!');
    } else {
        //Si el numero generado esta incluido en la lista
        if (listaDeNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
            //Generar otro numero
        } else {
            //Agregar el numero a la lista
            listaDeNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales(){
    asignarElementoTexto('h1', 'Juego del número secreto');
    asignarElementoTexto('p', `Indica un número entre 1 y ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto()
    console.log(numeroSecreto);
    intentos = 1;
}

function reiniciarJuego(){
    //Limpiar input
    limpiarInput();
    //Condiciones iniciales
    condicionesIniciales();
    //Deshabilitar botón de reiniciar
    document.querySelector('#reiniciar').setAttribute('disabled', true);
}

condicionesIniciales();