// EJERCICIO 1 - CAJERO AUTOMÁTICO

function retirarDinero(monto) {
    return new Promise((resolve, reject) => {
        const saldoDisponible = 500;

        setTimeout(() => {
            if (monto <= saldoDisponible) {
                const saldoRestante = saldoDisponible - monto;

                resolve(
                    `Retiro exitoso de $${monto}. Saldo restante: $${saldoRestante}`
                );
            } else {
                reject(
                    "Fondos insuficientes. Límite de retiro: $500"
                );
            }
        }, 1500);
    });
}

// Caso exitoso
retirarDinero(200)
    .then((mensaje) => {
        console.log("✅", mensaje);
    })
    .catch((error) => {
        console.log("❌", error);
    });

// Caso fallido
retirarDinero(600)
    .then((mensaje) => {
        console.log("✅", mensaje);
    })
    .catch((error) => {
        console.log("❌", error);
    });


// EJERCICIO 2 - VERIFICACIÓN DE EDAD

function verificarEdad(edad) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (edad >= 18) {
                resolve(
                    "Acceso concedido. Bienvenido a la plataforma"
                );
            } else {
                reject(
                    "Acceso denegado. Registro permitido solo para mayores de edad"
                );
            }
        }, 1000);
    });
}

// Mayor de edad
verificarEdad(20)
    .then((mensaje) => {
        console.log("✅", mensaje);
    })
    .catch((error) => {
        console.log("❌", error);
    });

// Menor de edad
verificarEdad(15)
    .then((mensaje) => {
        console.log("✅", mensaje);
    })
    .catch((error) => {
        console.log("❌", error);
    });

// EJERCICIO 3 - CONSULTA DE CLIMA

function consultarClima(ciudad) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({
                ciudad: ciudad,
                temperatura: "24°C",
                condicion: "Soleado",
            });
        }, 1500);
    });
}

async function mostrarClima(ciudad) {
    try {
        const clima = await consultarClima(ciudad);

        console.log("\n☔ INFORMACIÓN DEL CLIMA 🌤️");
        console.log("Ciudad:", clima.ciudad);
        console.log("Temperatura:", clima.temperatura);
        console.log("Condición:", clima.condicion);
    } catch (error) {
        console.log("❌ Error:", error);
    }
}

mostrarClima("Quito");