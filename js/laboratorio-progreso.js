/* =========================================
   BEYONDSENTIA LAB
   Sistema de progreso de experiencias
========================================= */

(function () {
    "use strict";

    /* =====================================
       01. CONFIGURACIÓN
    ====================================== */

    const CLAVE_STORAGE = "beyondsentia-laboratorio-v1";

    const NOTA_MINIMA = 80;

    const desafios = [
        {
            id: "pensar",
            nombre: "Detective de la IA",
        },

        {
            id: "sentir",
            nombre: "El desafío de la empatía",
        },

        {
            id: "crear",
            nombre: "Desafío creativo",
        },

        {
            id: "conectar",
            nombre: "Decisiones inteligentes",
        },
    ];

    let almacenamientoDisponible = true;

    /* =====================================
       02. REGISTRO INICIAL
    ====================================== */

    function crearRegistro() {
        return {
            intentos: 0,

            ultimaPuntuacion: 0,

            mejorPuntuacion: 0,

            completado: false,

            ultimaActividad: null,
        };
    }

    function crearEstadoInicial() {
        const estado = {};

        desafios.forEach(function (desafio) {
            estado[desafio.id] = crearRegistro();
        });

        return estado;
    }

    /* =====================================
       03. CARGAR DATOS ALMACENADOS
    ====================================== */

    function cargarEstado() {
        const estado = crearEstadoInicial();

        try {
            const guardado = localStorage.getItem(CLAVE_STORAGE);

            if (!guardado) {
                return estado;
            }

            const datos = JSON.parse(guardado);

            desafios.forEach(function (desafio) {
                const registro = datos?.[desafio.id];

                if (
                    registro &&
                    Number.isInteger(registro.intentos) &&
                    registro.intentos >= 0
                ) {
                    const ultima = Number(registro.ultimaPuntuacion);

                    const mejor = Number(registro.mejorPuntuacion);

                    const notaUltima = Number.isFinite(ultima)
                        ? Math.max(0, Math.min(100, ultima))
                        : 0;

                    const notaMejor = Number.isFinite(mejor)
                        ? Math.max(notaUltima, Math.min(100, mejor))
                        : notaUltima;

                    estado[desafio.id] = {
                        intentos: registro.intentos,

                        ultimaPuntuacion: notaUltima,

                        mejorPuntuacion: notaMejor,

                        completado:
                            registro.intentos > 0 && notaMejor >= NOTA_MINIMA,

                        ultimaActividad:
                            typeof registro.ultimaActividad === "string"
                                ? registro.ultimaActividad
                                : null,
                    };
                }
            });
        } catch (error) {
            almacenamientoDisponible = false;

            console.warn(
                "No fue posible cargar el progreso del Laboratorio.",
                error,
            );
        }

        return estado;
    }

    let estado = cargarEstado();

    /* =====================================
       04. GUARDAR PROGRESO
    ====================================== */

    function guardarEstado() {
        try {
            localStorage.setItem(
                CLAVE_STORAGE,

                JSON.stringify(estado),
            );

            almacenamientoDisponible = true;
        } catch (error) {
            almacenamientoDisponible = false;

            console.warn(
                "No fue posible guardar el progreso del Laboratorio.",
                error,
            );
        }
    }

    /* =====================================
       05. REGISTRAR RESULTADOS
    ====================================== */

    function registrar(id, puntuacion) {
        const existe = desafios.some(function (desafio) {
            return desafio.id === id;
        });

        if (
            !existe ||
            !Number.isFinite(puntuacion) ||
            puntuacion < 0 ||
            puntuacion > 100
        ) {
            return null;
        }

        const registro = estado[id];

        registro.intentos++;

        registro.ultimaPuntuacion = Math.round(puntuacion);

        registro.mejorPuntuacion = Math.max(
            registro.mejorPuntuacion,

            registro.ultimaPuntuacion,
        );

        registro.completado = registro.mejorPuntuacion >= NOTA_MINIMA;

        registro.ultimaActividad = new Date().toISOString();

        guardarEstado();

        actualizarPanel();

        return { ...registro };
    }

    /* =====================================
       06. CONSULTAR UN DESAFÍO
    ====================================== */

    function obtenerDesafio(id) {
        const existe = desafios.some(function (desafio) {
            return desafio.id === id;
        });

        return existe ? { ...estado[id] } : null;
    }

    /* =====================================
       07. OBTENER RESUMEN GENERAL
    ====================================== */

    function obtenerResumen() {
        const registros = desafios.map(function (desafio) {
            return estado[desafio.id];
        });

        const total = desafios.length;

        const completados = registros.filter(function (registro) {
            return registro.completado;
        }).length;

        const intentosTotales = registros.reduce(function (
            acumulado,
            registro,
        ) {
            return acumulado + registro.intentos;
        }, 0);

        const mejoresPuntuaciones = registros.reduce(function (
            acumulado,
            registro,
        ) {
            return acumulado + registro.mejorPuntuacion;
        }, 0);

        const promedioGeneral = Math.round(mejoresPuntuaciones / total);

        const porcentaje = Math.round((completados / total) * 100);

        return {
            total: total,

            completados: completados,

            pendientes: total - completados,

            intentosTotales: intentosTotales,

            promedioGeneral: promedioGeneral,

            porcentaje: porcentaje,
        };
    }

    /* =====================================
       08. FORMATEAR FECHA
    ====================================== */

    function formatearFecha(fecha) {
        if (!fecha) {
            return "Sin actividad registrada";
        }

        const valor = new Date(fecha);

        if (Number.isNaN(valor.getTime())) {
            return "Fecha no disponible";
        }

        return valor.toLocaleString(
            "es-PA",

            {
                dateStyle: "medium",
                timeStyle: "short",
            },
        );
    }

    /* =====================================
       09. ACTUALIZIZAR PANEL VISUAL
    ====================================== */

    function actualizarPanel() {
        const panel = document.getElementById("labPanelProgreso");

        if (!panel) {
            return;
        }

        const resumen = obtenerResumen();

        document.getElementById("labTotalCompletados").textContent =
            `${resumen.completados}/${resumen.total}`;

        document.getElementById("labPromedioGeneral").textContent =
            resumen.promedioGeneral;

        document.getElementById("labIntentosTotales").textContent =
            resumen.intentosTotales;

        document.getElementById("labPorcentaje").textContent =
            `${resumen.porcentaje}%`;

        const barra = document.getElementById("labProgresoBarra");

        barra.value = resumen.porcentaje;

        /* ACTUALIZAR CADA TARJETA */

        panel
            .querySelectorAll("[data-lab-desafio]")
            .forEach(function (tarjeta) {
                const id = tarjeta.dataset.labDesafio;

                const registro = estado[id];

                if (!registro) {
                    return;
                }

                tarjeta.querySelector('[data-dato="mejor"]').textContent =
                    registro.mejorPuntuacion;

                tarjeta.querySelector('[data-dato="ultima"]').textContent =
                    registro.ultimaPuntuacion;

                tarjeta.querySelector('[data-dato="intentos"]').textContent =
                    registro.intentos;

                tarjeta.querySelector('[data-dato="fecha"]').textContent =
                    formatearFecha(registro.ultimaActividad);

                const etiqueta = tarjeta.querySelector('[data-dato="estado"]');

                etiqueta.classList.remove(
                    "completado",

                    "en-progreso",

                    "pendiente",
                );

                if (registro.completado) {
                    etiqueta.textContent = "Completado";

                    etiqueta.classList.add("completado");
                } else if (registro.intentos > 0) {
                    etiqueta.textContent = "En progreso";

                    etiqueta.classList.add("en-progreso");
                } else {
                    etiqueta.textContent = "Pendiente";

                    etiqueta.classList.add("pendiente");
                }
            });

        /* MENSAJE GENERAL */

        const mensaje = document.getElementById("labMensajeProgreso");

        if (resumen.porcentaje === 100) {
            mensaje.textContent =
                "🏆 ¡Felicidades! Has completado los cuatro desafíos del Laboratorio.";
        } else if (resumen.intentosTotales > 0) {
            mensaje.textContent =
                "¡Continúa practicando! Cada desafío fortalece tus habilidades.";
        } else {
            mensaje.textContent =
                "Comienza tu primera experiencia para registrar tu progreso.";
        }

        /* ESTADO DEL ALMACENAMIENTO */

        const almacenamiento = document.getElementById("labNotaAlmacenamiento");

        almacenamiento.textContent = almacenamientoDisponible
            ? "Tu progreso se guarda automáticamente en este navegador."
            : "El almacenamiento local no está disponible. Los resultados podrían perderse al cerrar o recargar la página.";
    }

    /* =====================================
       10. API PÚBLICA DEL LABORATORIO
    ====================================== */

    window.BeyondSentIALab = {
        registrar: registrar,

        obtenerDesafio: obtenerDesafio,

        obtenerResumen: obtenerResumen,
    };

    /* =====================================
       11. INICIALIZACIÓN
    ====================================== */

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",

            actualizarPanel,
        );
    } else {
        actualizarPanel();
    }
})();

/* FIN DEL SISTEMA DE PROGRESO DEL LAB */
