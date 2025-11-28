/* === CRM EDUCATIVO + ADMISION === */

/* ============================
   🔹 INICIALIZACIÓN LOCALSTORAGE
============================ */
if (!localStorage.getItem("postulantes")) {
    localStorage.setItem("postulantes", JSON.stringify([]));
}

if (!localStorage.getItem("automatizaciones")) {
    localStorage.setItem("automatizaciones", JSON.stringify([]));
}


/* ============================
   🔹 GUARDAR POSTULANTE
   (usada por el botón onclick="guardarPostulante()")
============================ */
function guardarPostulante() {
    const nombreInput = document.getElementById("nombre");
    const correoInput = document.getElementById("correo");
    const carreraSelect = document.getElementById("carrera");

    if (!nombreInput || !correoInput || !carreraSelect) {
        alert("Error: no se encontraron los campos del formulario.");
        return;
    }

    const nombre = nombreInput.value.trim();
    const correo = correoInput.value.trim();
    const carrera = carreraSelect.value;

    // === Validación de campos vacíos ===
    if (nombre === "" || correo === "" || carrera === "") {
        alert("Todos los campos son obligatorios.");
        return;
    }

    // === Validación de correo === 
    // Debe tener algo antes de @, algo después de @ y terminar en .cl o .com
    const emailRegex = /^[^\s@]+@[^\s@]+\.(cl|com)$/i;

    if (!emailRegex.test(correo)) {
        alert("El correo debe contener un '@' y terminar en .cl o .com");
        return;
    }

    // === Crear objeto postulante ===
    const nuevo = {
        nombre: nombre,
        correo: correo,
        carrera: carrera,
        fecha: new Date().toLocaleString()
    };

    // === Guardar en localStorage.postulantes ===
    let lista = [];
    try {
        lista = JSON.parse(localStorage.getItem("postulantes")) || [];
    } catch (e) {
        console.error("Error leyendo postulantes desde localStorage:", e);
        lista = [];
    }

    lista.push(nuevo);
    localStorage.setItem("postulantes", JSON.stringify(lista));

    alert("Postulación guardada correctamente ✨");

    // Redirigir al dashboard
    window.location.href = "/dashboard";
}


/* ============================
   🔹 MOSTRAR DATOS EN DASHBOARD
============================ */
function cargarDashboard() {
    let lista = [];
    try {
        lista = JSON.parse(localStorage.getItem("postulantes")) || [];
    } catch (e) {
        console.error("Error leyendo postulantes:", e);
        lista = [];
    }

    const total = lista.length;
    const totalPostElem = document.getElementById("totalPostulaciones");
    if (totalPostElem) {
        totalPostElem.textContent = total;
    }

    // Agrupar por carrera
    const carreras = {};
    lista.forEach(p => {
        if (!p || !p.carrera) return;
        carreras[p.carrera] = (carreras[p.carrera] || 0) + 1;
    });

    const canvas = document.getElementById("graficoCarreras");
    if (canvas && typeof Chart !== "undefined") {
        const labels = Object.keys(carreras);
        const datos = Object.values(carreras);

        // Evitar re-crear gráfico si no hay datos
        if (labels.length > 0) {
            new Chart(canvas, {
                type: "bar",
                data: {
                    labels: labels,
                    datasets: [{
                        label: "Postulaciones por carrera",
                        data: datos
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            precision: 0
                        }
                    }
                }
            });
        }
    }

    // Cargar cantidad de automatizaciones
    let auto = [];
    try {
        auto = JSON.parse(localStorage.getItem("automatizaciones")) || [];
    } catch (e) {
        console.error("Error leyendo automatizaciones:", e);
        auto = [];
    }

    const totalAutoElem = document.getElementById("totalAutomatizaciones");
    if (totalAutoElem) {
        totalAutoElem.textContent = auto.length;
    }
}


/* ============================
   ⭐ AUTOMATIZACIONES SIMULADAS
============================ */

/* ----------------------------
   ✉️ Enviar CORREO simulado
---------------------------- */
function enviarCorreoSimulado() {
    const correo = prompt("Ingresa el correo del postulante:");
    if (!correo) {
        alert("No se ingresó ningún correo.");
        return;
    }

    const asunto = "Información sobre tu postulación";
    const mensaje = "Gracias por postular. Nos contactaremos pronto.";

    const registro = {
        tipo: "correo",
        destino: correo,
        asunto: asunto,
        mensaje: mensaje,
        fecha: new Date().toLocaleString()
    };

    agregarAutomatizacion(registro);
    alert("📧 Correo simulado enviado correctamente.");
}

/* ----------------------------
   📱 Enviar WHATSAPP simulado
---------------------------- */
function enviarWhatsappSimulado() {
    const numero = prompt("Ingresa el número de WhatsApp:");
    if (!numero) {
        alert("No se ingresó ningún número.");
        return;
    }

    const mensaje = "¡Gracias por tu interés! Te contactaremos pronto.";

    const registro = {
        tipo: "whatsapp",
        destino: numero,
        mensaje: mensaje,
        fecha: new Date().toLocaleString()
    };

    agregarAutomatizacion(registro);
    alert("📱 WhatsApp simulado enviado correctamente.");
}

/* ----------------------------
   📣 Publicar en REDES SOCIALES
---------------------------- */
function publicarRedSocialSimulado() {
    const mensaje = prompt("Mensaje a publicar:");
    if (!mensaje) {
        alert("No se ingresó ningún mensaje para publicar.");
        return;
    }

    const registro = {
        tipo: "red_social",
        plataforma: "Instagram / Facebook / Twitter",
        mensaje: mensaje,
        fecha: new Date().toLocaleString()
    };

    agregarAutomatizacion(registro);
    alert("📣 Publicación simulada realizada.");
}


/* ----------------------------
   🔧 Función general para guardar
---------------------------- */
function agregarAutomatizacion(data) {
    let lista = [];
    try {
        lista = JSON.parse(localStorage.getItem("automatizaciones")) || [];
    } catch (e) {
        console.error("Error leyendo automatizaciones:", e);
        lista = [];
    }

    lista.push(data);
    localStorage.setItem("automatizaciones", JSON.stringify(lista));

    // También se sincroniza con Flask (opcional)
    try {
        fetch("/api/guardar", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                postulantes: JSON.parse(localStorage.getItem("postulantes")) || [],
                automatizaciones: lista
            })
        }).catch(err => {
            console.warn("No se pudo sincronizar con /api/guardar (opcional):", err);
        });
    } catch (e) {
        console.warn("Error general al intentar sincronizar con /api/guardar:", e);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formPostulacion");
    const btnLimpiar = document.getElementById("btnLimpiar");

    if (form && btnLimpiar) {
        btnLimpiar.addEventListener("click", () => {
            form.reset();
            alert("Formulario limpiado ✨");
        });
    }
});
