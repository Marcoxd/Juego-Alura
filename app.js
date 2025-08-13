//let titulo = document.querySelector('h1'); 
//titulo.innerHTML = 'Juego de número secreto';


//let parrafo = document.querySelector('p');
//parrafo.innerHTML = 'Indica un número del 1 al 10';

let numeroSecreto = 0;
let intento = 0;
let listaNumeroSorteado = [];
let numeroMaximo = 10; 


console.log(numeroSecreto); // Para verificar el número secreto en la consola

// Función para asignar texto a un elemento HTML
function asignarTextoElemento(elemento, texto) {
    let titulo = document.querySelector(elemento); 
    titulo.innerHTML = texto;
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo) + 1;
    console.log(numeroGenerado);
    console.log(listaNumeroSorteado);

    if (listaNumeroSorteado.length === numeroMaximo) {
        asignarTextoElemento('p', "Todos los números han sido sorteados");
    } else {

        if (listaNumeroSorteado.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumeroSorteado.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(intento);
   if (numeroDeUsuario === numeroSecreto) {
       asignarTextoElemento('p', `Acertaste el Número Secreto en ${intento} ${(intento === 1 ? `vez` : `veces`)}`);
       document.getElementById('reiniciar').removeAttribute('disabled'); // Habilitar el botón de reinicio
   } else {
       if (numeroDeUsuario > numeroSecreto) {
        asignarTextoElemento('p', 'El numero es menor');
       } else {
           asignarTextoElemento('p', 'El numero es mayor');
       }
       intento++;
       limpiarCaja();
   }
   return;
}

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego de número secreto'); 
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intento = 1;
}

function limpiarCaja() {
    let valorCaja = document.querySelector('#valorUsuario').value = '';
}

function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales(); 
    document.querySelector('#reiniciar').setAttribute('disabled', true);
}

condicionesIniciales();
generarNumeroSecreto();
