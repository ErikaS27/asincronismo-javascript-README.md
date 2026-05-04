const promesa = new Promise((resolve, reject) => {

    let exito = true;

    if (exito) {
        resolve("La operación fue exitosa");
    } else {
        reject("Ocurrió un error");
    }

});

promesa
    .then(resultado => {
        console.log(resultado);
    })
    .catch(error => {
        console.log(error);
    });