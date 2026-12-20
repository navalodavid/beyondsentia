/* ==================================================
   BeyondSentIA
   SISTEMA DE PROGRESO - EVALUACIÓN FINAL
================================================== */

(function () {
    "use strict";

    /* 01. CONFIGURACIÓN */

    const CLAVE = "beyondsentia-evaluacion-v1";

    const MODULOS = ["pensar", "sentir", "crear", "conectar"];

    let almacenamientoDisponible = true;

    let historial = cargarHistorial();

    /* 02. CARGAR HISTORIAL */

    function cargarHistorial() {
        try {
            const datos = localStorage.getItem(CLAVE);

            if (!datos) {
                return [];
            }

            const registros = JSON.parse(datos);

            return Array.isArray(registros)
                ? registros.filter(registroValido)
                : [];
        } catch (error) {
            almacenamientoDisponible = false;

            console.warn("No se pudo cargar el historial:", error);

            return [];
        }
    }

    /* 03. VALIDAR REGISTROS */

    function registroValido(registro) {
        return (
            registro &&
            Number.isInteger(registro.puntuacion) &&
            registro.puntuacion >= 0 &&
            registro.puntuacion <= 100 &&
            Number.isInteger(registro.correctas) &&
            registro.correctas >= 0 &&
            registro.correctas <= 20 &&
            registro.puntuacion === registro.correctas * 5 &&
            typeof registro.fecha === "string" &&
            !Number.isNaN(Date.parse(registro.fecha))
        );
    }

    /* 04. GUARDAR HISTORIAL */

    function guardarHistorial() {
        try {
            localStorage.setItem(CLAVE, JSON.stringify(historial));

            almacenamientoDisponible = true;
        } catch (error) {
            almacenamientoDisponible = false;

            console.warn("No se pudo guardar la evaluación:", error);
        }
    }

    /* 05. REGISTRAR EVALUACIÓN */

    function registrar(datos) {
        if (!registroValido(datos)) {
            console.warn("Resultado de evaluación no válido.");
            return false;
        }

        const registro = {
            intento: historial.length + 1,

            puntuacion: datos.puntuacion,

            correctas: datos.correctas,

            incorrectas: 20 - datos.correctas,

            aprobado: datos.puntuacion >= 80,

            fecha: datos.fecha,

            rendimiento: {},
        };

        MODULOS.forEach(function (modulo) {
            registro.rendimiento[modulo] = datos.rendimiento?.[modulo] ?? null;
        });

        historial.push(registro);

        guardarHistorial();

        actualizarPanel();

        /* Notificar al sistema de constancias */

        window.dispatchEvent(
            new CustomEvent("beyondsentia:evaluacion-registrada"),
        );

        return almacenamientoDisponible;
    }

    /* 06. OBTENER HISTORIAL */

    function obtenerHistorial() {
        return JSON.parse(JSON.stringify(historial));
    }

    /* 07. OBTENER MEJOR RESULTADO */

    function obtenerMejorResultado() {
        if (historial.length === 0) {
            return null;
        }

        const mejor = historial.reduce(function (anterior, actual) {
            return actual.puntuacion >= anterior.puntuacion ? actual : anterior;
        });

        return JSON.parse(JSON.stringify(mejor));
    }

    /* 08. GENERAR RESUMEN */

    function obtenerResumen() {
        const intentos = historial.length;

        const aprobados = historial.filter(
            (registro) => registro.puntuacion >= 80,
        ).length;

        const suma = historial.reduce(
            (total, registro) => total + registro.puntuacion,
            0,
        );

        const ultimo = historial[intentos - 1];

        const mejor = obtenerMejorResultado();

        return {
            intentos: intentos,

            aprobados: aprobados,

            noAprobados: intentos - aprobados,

            mejorPuntuacion: mejor?.puntuacion ?? 0,

            ultimaPuntuacion: ultimo?.puntuacion ?? 0,

            promedio: intentos ? Number((suma / intentos).toFixed(1)) : 0,

            aprobado: aprobados > 0,

            ultimaFecha: ultimo?.fecha ?? null,

            almacenamientoDisponible: almacenamientoDisponible,
        };
    }

    /* 09. FORMATEAR FECHA */

    function formatearFecha(fecha) {
        return new Date(fecha).toLocaleString("es-PA", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    }

    /* 10. ACTUALIZAR PANEL VISUAL */

    function actualizarPanel() {
        const panel = document.getElementById("evalHistorialPanel");

        if (!panel) {
            return;
        }

        const resumen = obtenerResumen();

        document.getElementById("evalHistorialMejor").textContent =
            resumen.mejorPuntuacion;

        document.getElementById("evalHistorialUltima").textContent =
            resumen.ultimaPuntuacion;

        document.getElementById("evalHistorialIntentos").textContent =
            resumen.intentos;

        document.getElementById("evalHistorialPromedio").textContent =
            resumen.promedio;

        const estado = document.getElementById("evalHistorialEstado");

        estado.classList.remove("aprobado", "pendiente");

        if (resumen.aprobado) {
            estado.textContent =
                `Evaluación superada. Has aprobado ` +
                `${resumen.aprobados} de ` +
                `${resumen.intentos} evaluaciones.`;

            estado.classList.add("aprobado");
        } else if (resumen.intentos > 0) {
            estado.textContent =
                "Continúa practicando para alcanzar " +
                "los 80 puntos requeridos.";

            estado.classList.add("pendiente");
        } else {
            estado.textContent = "Todavía no has realizado ninguna evaluación.";

            estado.classList.add("pendiente");
        }

        const aviso = document.getElementById("evalHistorialAviso");

        aviso.hidden = almacenamientoDisponible;

        mostrarHistorial();
    }

    /* 11. MOSTRAR HISTORIAL */

    function mostrarHistorial() {
        const cuerpo = document.getElementById("evalHistorialTabla");

        const vacio = document.getElementById("evalHistorialVacio");

        const tabla = document.getElementById("evalHistorialContenedor");

        cuerpo.replaceChildren();

        vacio.hidden = historial.length > 0;

        tabla.hidden = historial.length === 0;

        obtenerHistorial()
            .reverse()
            .forEach(function (registro) {
                const fila = document.createElement("tr");

                const valores = [
                    registro.intento,
                    formatearFecha(registro.fecha),
                    `${registro.correctas}/20`,
                    `${registro.puntuacion}/100`,
                    registro.puntuacion >= 80 ? "Aprobado" : "No aprobado",
                ];

                valores.forEach(function (valor, indice) {
                    const celda = document.createElement("td");

                    celda.textContent = valor;

                    if (indice === 4) {
                        celda.classList.add(
                            registro.puntuacion >= 80
                                ? "historial-aprobado"
                                : "historial-no-aprobado",
                        );
                    }

                    fila.appendChild(celda);
                });

                cuerpo.appendChild(fila);
            });
    }

    /* 12. INTERFAZ PÚBLICA */

    window.BeyondSentIAEvaluacion = {
        registrar,
        obtenerHistorial,
        obtenerResumen,
        obtenerMejorResultado,
        actualizarPanel,
    };

    /* 13. INICIALIZACIÓN */

    document.addEventListener("DOMContentLoaded", actualizarPanel);
})();
