function saludar(nombre, callback) {
    console.log("Hola " + nombre);
    callback();
}

function despedida() {
    console.log("Adiós");
}

saludar("Erika", despedida);