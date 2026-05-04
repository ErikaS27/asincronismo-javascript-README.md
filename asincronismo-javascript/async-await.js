function obtenerDatos() {

    return new Promise(resolve => {

        setTimeout(() => {
            resolve("Datos obtenidos");
        }, 2000);

    });

}

async function mostrarDatos() {

    console.log("Cargando...");

    const datos = await obtenerDatos();

    console.log(datos);

}

mostrarDatos();