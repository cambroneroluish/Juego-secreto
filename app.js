let numeroSecreto = 0
let NumeroDeIntentos = 0;
let numeroMaximo = 10;
let ListaNumerosSorteados = [];


function asignarTextoElemento(elemento, texto){
    let titulo = document.querySelector(elemento);
    titulo.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
    
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento ("p", `acertaste el número en ${NumeroDeIntentos} ${(NumeroDeIntentos === 1) ? "intento" : "intentos"}.`);
        document.getElementById("reiniciar").removeAttribute('disabled');
    } else {
        if (numeroDeUsuario > numeroSecreto){
            asignarTextoElemento("p", "El número secreto es menor");
        } else {
            asignarTextoElemento("p", "El número es mayor");
        }
        NumeroDeIntentos++;
        limpiarCaja();
    }
    //notese que estamos llamando a una función dentro de un if.
    return;
}

function limpiarCaja (){
    let ValorCaja = document.querySelector("#valorUsuario");
    ValorCaja.value = '';
//tambien puedo reemplazar esta dos lineas de codigo por document.querySelector("#valorUsuario").value = '';
}

function generarNumeroSecreto () {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1
    console.log(numeroGenerado)
    console.log(ListaNumerosSorteados)
    if (ListaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento("p","no te quedan intentos")
    } else { 
    //si el numero generado está incluido en la lista
        if (ListaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();
        } else {
        ListaNumerosSorteados.push(numeroGenerado)
         return numeroGenerado
        } 
    }
}




function condicionesIniciales(){
    asignarTextoElemento("h1", "juego del número secreto");
    asignarTextoElemento("p", `indica un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    NumeroDeIntentos = 1;
}

function reiniciarJuego(){
    limpiarCaja()
    condicionesIniciales()
    document.querySelector("#reiniciar").setAttribute("disabled", true)
    
}

condicionesIniciales();
