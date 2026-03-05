const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");
const loader = document.getElementById("loader");

formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const edad = document.getElementById("edad").value.trim();

    // PARTE 1: callback
    procesarFormulario(nombre, edad, iniciarProceso);
});

// ✅ callback
function procesarFormulario(nombre, edad, callback) {
    mensaje.className = "";
    mensaje.textContent = "";

    if (nombre === "" || edad === "") {
        mensaje.textContent = "❌ Todos los campos son obligatorios";
        mensaje.classList.add("error");
        return;
    }

    callback(nombre, edad);
}

// ✅ promise
function validarEdadAsync(edad) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const edadNum = Number(edad);

            if (!isNaN(edadNum) && edadNum > 0) {
                resolve(edadNum);
            } else {
                reject("Edad inválida. Debe ser un número positivo.");
            }
        }, 2000);
    });
}

// ✅ async/await + try/catch
async function iniciarProceso(nombre, edad) {
    loader.classList.remove("oculto");
    mensaje.textContent = "⏳ Validando información...";
    mensaje.className = "info";

    try {
        const edadValidada = await validarEdadAsync(edad);

        loader.classList.add("oculto");

        if (edadValidada >= 18) {
            mensaje.textContent = `✅ ${nombre} es mayor de edad`;
            mensaje.className = "exito";
        } else {
            mensaje.textContent = `⚠️ ${nombre} es menor de edad`;
            mensaje.className = "info";
        }

    } catch (error) {
        loader.classList.add("oculto");
        mensaje.textContent = "❌ " + error;
        mensaje.className = "error";
    }
}


