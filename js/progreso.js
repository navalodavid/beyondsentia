/* ==========================================
   BEYONDSENTIA
   Más allá del algoritmo
   Archivo: progreso.js
   Sistema de almacenamiento y seguimiento
========================================== */

(function () {
    "use strict";

    /* ======================================
       01. CONFIGURACIÓN GENERAL
    ====================================== */

    const CLAVE_ALMACENAMIENTO = "beyondsentia-progreso-v1";

    const VERSION = 1;

    const MODULOS = ["pensar", "sentir", "crear", "conectar"];

    const PUNTUACION_MINIMA = 80;

    /* ======================================
       02. CREAR REGISTRO DE UN MÓDULO
    ====================================== */

    function crearModulo() {
        return {
            intentos: 0,

            ultimaPuntuacion: 0,

            mejorPuntuacion: 0,

            completado: false,

            ultimaActividad: null,

            fechaCompletado: null,
        };
    }

    /* ======================================
       03. CREAR ESTRUCTURA GENERAL
    ====================================== */

    function crearProgresoInicial() {
        const progreso = {
            version: VERSION,

            ultimaActualizacion: null,

            modulos: {},
        };

        MODULOS.forEach(function (modulo) {
            progreso.modulos[modulo] = crearModulo();
        });

        return progreso;
    }

    /* ======================================
       04. VALIDAR PUNTUACIONES
    ====================================== */

    function normalizarPuntuacion(valor) {
        const numero = Number(valor);

        if (!Number.isFinite(numero)) {
            return 0;
        }

        return Math.min(100, Math.max(0, Math.round(numero)));
    }

    /* ======================================
       05. VALIDAR FECHAS
    ====================================== */

    function normalizarFecha(valor) {
        if (typeof valor === "string" && !Number.isNaN(Date.parse(valor))) {
            return valor;
        }

        return null;
    }

    /* ======================================
       06. VALIDAR DATOS ALMACENADOS
    ====================================== */

    function normalizarProgreso(datos) {
        const progreso = crearProgresoInicial();

        if (!datos || typeof datos !== "object" || datos.version !== VERSION) {
            return progreso;
        }

        progreso.ultimaActualizacion = normalizarFecha(
            datos.ultimaActualizacion,
        );

        MODULOS.forEach(function (modulo) {
            const origen = datos.modulos?.[modulo];

            if (!origen || typeof origen !== "object") {
                return;
            }

            const destino = progreso.modulos[modulo];

            const intentos = Number(origen.intentos);

            destino.intentos =
                Number.isSafeInteger(intentos) && intentos >= 0 ? intentos : 0;

            if (destino.intentos === 0) {
                return;
            }

            destino.ultimaPuntuacion = normalizarPuntuacion(
                origen.ultimaPuntuacion,
            );

            destino.mejorPuntuacion = Math.max(
                destino.ultimaPuntuacion,

                normalizarPuntuacion(origen.mejorPuntuacion),
            );

            destino.completado = destino.mejorPuntuacion >= PUNTUACION_MINIMA;

            destino.ultimaActividad = normalizarFecha(origen.ultimaActividad);

            destino.fechaCompletado = destino.completado
                ? normalizarFecha(origen.fechaCompletado)
                : null;
        });

        return progreso;
    }

    /* ======================================
       07. RESPALDO TEMPORAL EN MEMORIA
    ====================================== */

    let progresoTemporal = crearProgresoInicial();

    let cambiosSinGuardar = false;

    /* ======================================
       08. LEER DATOS DE LOCALSTORAGE
    ====================================== */

    function obtenerProgreso() {
        if (cambiosSinGuardar) {
            return normalizarProgreso(progresoTemporal);
        }

        try {
            const datosGuardados = localStorage.getItem(CLAVE_ALMACENAMIENTO);

            if (!datosGuardados) {
                progresoTemporal = crearProgresoInicial();
            } else {
                progresoTemporal = normalizarProgreso(
                    JSON.parse(datosGuardados),
                );
            }
        } catch (error) {
            console.warn(
                "BeyondSentIA | No fue posible leer el progreso local.",
                error,
            );
        }

        return normalizarProgreso(progresoTemporal);
    }

    /* ======================================
       09. GUARDAR DATOS
    ====================================== */

    function guardarProgreso(progreso) {
        const datos = normalizarProgreso(progreso);

        progresoTemporal = datos;

        try {
            localStorage.setItem(
                CLAVE_ALMACENAMIENTO,

                JSON.stringify(datos),
            );

            cambiosSinGuardar = false;

            return true;
        } catch (error) {
            cambiosSinGuardar = true;

            console.warn(
                "BeyondSentIA | El progreso solo se conservará temporalmente en esta página.",
                error,
            );

            return false;
        }
    }

    /* ======================================
       10. OBTENER DATOS DE UN MÓDULO
    ====================================== */

    function obtenerModulo(modulo) {
        if (!MODULOS.includes(modulo)) {
            return null;
        }

        const progreso = obtenerProgreso();

        const registro = progreso.modulos[modulo];

        let estado = "pendiente";

        if (registro.completado) {
            estado = "completado";
        } else if (registro.intentos > 0) {
            estado = "en-progreso";
        }

        return {
            ...registro,

            estado: estado,
        };
    }

    /* ======================================
       11. CALCULAR PROGRESO GENERAL
    ====================================== */

    function calcularResumen(progreso) {
        const total = MODULOS.length;

        const completados = MODULOS.filter(function (modulo) {
            return progreso.modulos[modulo].completado;
        }).length;

        const enProgreso = MODULOS.filter(function (modulo) {
            const registro = progreso.modulos[modulo];

            return registro.intentos > 0 && !registro.completado;
        }).length;

        const pendientes = total - completados - enProgreso;

        const intentosTotales = MODULOS.reduce(function (acumulado, modulo) {
            return acumulado + progreso.modulos[modulo].intentos;
        }, 0);

        const porcentaje = Math.round((completados / total) * 100);

        return {
            total: total,

            completados: completados,

            enProgreso: enProgreso,

            pendientes: pendientes,

            intentosTotales: intentosTotales,

            porcentaje: porcentaje,
        };
    }

    function obtenerResumen() {
        return calcularResumen(obtenerProgreso());
    }

    /* ======================================
       12. REGISTRAR ACTIVIDAD FINALIZADA
    ====================================== */

    function registrarIntento(modulo, puntuacion) {
        if (!MODULOS.includes(modulo)) {
            console.warn("BeyondSentIA | Módulo no reconocido:", modulo);

            return null;
        }

        if (
            typeof puntuacion !== "number" ||
            !Number.isFinite(puntuacion) ||
            puntuacion < 0 ||
            puntuacion > 100
        ) {
            console.warn("BeyondSentIA | Puntuación inválida.");

            return null;
        }

        const nota = normalizarPuntuacion(puntuacion);

        const progreso = obtenerProgreso();

        const registro = progreso.modulos[modulo];

        const fecha = new Date().toISOString();

        const completadoAnteriormente = registro.completado;

        const recordAnterior = registro.mejorPuntuacion;

        /* CONTABILIZAR INTENTO */

        registro.intentos++;

        registro.ultimaPuntuacion = nota;

        /* CONSERVAR LA MEJOR NOTA */

        registro.mejorPuntuacion = Math.max(recordAnterior, nota);

        /* CONSERVAR MÓDULO COMPLETADO */

        registro.completado = registro.mejorPuntuacion >= PUNTUACION_MINIMA;

        registro.ultimaActividad = fecha;

        /* REGISTRAR PRIMERA APROBACIÓN */

        if (registro.completado && !registro.fechaCompletado) {
            registro.fechaCompletado = fecha;
        }

        progreso.ultimaActualizacion = fecha;

        const guardado = guardarProgreso(progreso);

        const resultado = {
            modulo: modulo,

            puntuacion: nota,

            aprobado: nota >= PUNTUACION_MINIMA,

            completado: registro.completado,

            nuevoRecord: nota > recordAnterior,

            recienCompletado: registro.completado && !completadoAnteriormente,

            mejorPuntuacion: registro.mejorPuntuacion,

            intentos: registro.intentos,

            guardado: guardado,

            resumen: calcularResumen(progreso),
        };

        /* NOTIFICAR ACTUALIZACIÓN */

        document.dispatchEvent(
            new CustomEvent("beyondsentia:progresoActualizado", {
                detail: resultado,
            }),
        );

        console.info("BeyondSentIA | Progreso registrado.", resultado);

        return resultado;
    }

    /* ======================================
       13. ACTUALIZAR RESULTADOS DEL QUIZ
    ====================================== */

    function actualizarResultados(resultado) {
        const estado = document.getElementById("quizEstadoProgreso");

        const mejorPuntuacion = document.getElementById("quizMejorPuntuacion");

        if (estado) {
            if (resultado.recienCompletado) {
                estado.textContent =
                    "¡Felicitaciones! Has completado este módulo.";
            } else if (resultado.completado) {
                estado.textContent = "Este módulo permanece completado.";
            } else {
                estado.textContent =
                    "Módulo en progreso. Necesitas alcanzar 80 puntos.";
            }

            if (!resultado.guardado) {
                estado.textContent +=
                    " El progreso no pudo guardarse permanentemente.";
            }
        }

        if (mejorPuntuacion) {
            mejorPuntuacion.textContent =
                `Mejor puntuación: ${resultado.mejorPuntuacion}/100 puntos · ` +
                `Intentos realizados: ${resultado.intentos}`;

            if (resultado.nuevoRecord) {
                mejorPuntuacion.textContent += " · ¡Nuevo récord personal!";
            }
        }
    }

    /* ======================================
       14. CONECTAR CON ACTIVIDADES.JS
    ====================================== */

    document.addEventListener(
        "beyondsentia:actividadFinalizada",

        function (evento) {
            const datos = evento.detail;

            if (!datos) {
                return;
            }

            const resultado = registrarIntento(datos.modulo, datos.puntuacion);

            if (resultado) {
                actualizarResultados(resultado);
            }
        },
    );

    /* ======================================
       15. INTERFAZ PÚBLICA DEL SISTEMA
    ====================================== */

    window.BeyondSentIAProgreso = Object.freeze({
        obtenerProgreso: obtenerProgreso,

        obtenerModulo: obtenerModulo,

        obtenerResumen: obtenerResumen,

        registrarIntento: registrarIntento,
    });

    /* ======================================
       16. INICIALIZACIÓN
    ====================================== */

    obtenerProgreso();

    console.info(
        "BeyondSentIA | Sistema de progreso inicializado correctamente.",
    );
})();

/* ==========================================
   FIN DEL SISTEMA DE PROGRESO
========================================== */

/* ==========================================
   17. INDICADOR DE PROGRESO INDIVIDUAL
========================================== */

document.addEventListener("DOMContentLoaded", function () {
    const panel = document.getElementById("panelProgresoModulo");

    const sistema = window.BeyondSentIAProgreso;

    if (!panel || !sistema) {
        return;
    }

    const modulo = panel.dataset.modulo;

    let guardadoLocal = true;

    function actualizarPanelIndividual() {
        const registro = sistema.obtenerModulo(modulo);

        if (!registro) {
            return;
        }

        /* ELEMENTOS DEL PANEL */

        const estado = document.getElementById("panelEstadoModulo");

        const mejorNota = document.getElementById("panelMejorNota");

        const ultimaNota = document.getElementById("panelUltimaNota");

        const intentos = document.getElementById("panelIntentos");

        const porcentaje = document.getElementById("panelPorcentaje");

        const barra = document.getElementById("panelBarraRelleno");

        const barraContenedor = document.getElementById("panelBarraContenedor");

        const mensaje = document.getElementById("panelMensajeProgreso");

        const ultimaActividad = document.getElementById("panelUltimaActividad");

        const notaAlmacenamiento = document.getElementById(
            "panelNotaAlmacenamiento",
        );

        const elementos = [
            estado,
            mejorNota,
            ultimaNota,
            intentos,
            porcentaje,
            barra,
            barraContenedor,
            mensaje,
            ultimaActividad,
            notaAlmacenamiento,
        ];

        if (elementos.some((elemento) => !elemento)) {
            console.warn(
                "BeyondSentIA | Faltan elementos del panel individual.",
            );

            return;
        }

        /* ACTUALIZAR ESTADÍSTICAS */

        mejorNota.textContent = registro.mejorPuntuacion;

        ultimaNota.textContent = registro.ultimaPuntuacion;

        intentos.textContent = registro.intentos;

        /* ACTUALIZAR RENDIMIENTO */

        const rendimiento = registro.mejorPuntuacion;

        porcentaje.textContent = `${rendimiento}%`;

        barra.style.width = `${rendimiento}%`;

        barraContenedor.setAttribute("aria-valuenow", rendimiento);

        /* LIMPIAR ESTADOS ANTERIORES */

        panel.classList.remove(
            "pendiente",

            "en-progreso",

            "completado",
        );

        estado.className = "estado-modulo";

        /* MOSTRAR ESTADO ACTUAL */

        if (registro.completado) {
            panel.classList.add("completado");

            estado.classList.add("completado");

            estado.textContent = "Completado";

            mensaje.textContent =
                "¡Felicitaciones! Has superado este módulo. Puedes continuar aprendiendo o mejorar tu puntuación.";
        } else if (registro.intentos > 0) {
            panel.classList.add("en-progreso");

            estado.classList.add("en-progreso");

            estado.textContent = "En progreso";

            mensaje.textContent =
                "Continúa practicando hasta alcanzar los 80 puntos necesarios para superar el módulo.";
        } else {
            panel.classList.add("pendiente");

            estado.classList.add("pendiente");

            estado.textContent = "Pendiente";

            mensaje.textContent =
                "Realiza la actividad formativa para comenzar tu recorrido de aprendizaje.";
        }

        /* FECHA DE LA ÚLTIMA ACTIVIDAD */

        if (registro.ultimaActividad) {
            const fecha = new Date(registro.ultimaActividad);

            ultimaActividad.textContent =
                "Última actividad: " +
                fecha.toLocaleString("es-PA", {
                    dateStyle: "medium",

                    timeStyle: "short",
                });
        } else {
            ultimaActividad.textContent =
                "Todavía no hay actividades registradas.";
        }

        /* ESTADO DEL ALMACENAMIENTO */

        notaAlmacenamiento.textContent = guardadoLocal
            ? "El progreso se almacena localmente en este navegador."
            : "El progreso no pudo guardarse y puede perderse al cerrar la página.";
    }

    /* ACTUALIZACIÓN AL FINALIZAR UN QUIZ */

    document.addEventListener(
        "beyondsentia:progresoActualizado",

        function (evento) {
            if (evento.detail?.modulo === modulo) {
                guardadoLocal = evento.detail.guardado !== false;

                actualizarPanelIndividual();
            }
        },
    );

    /* ACTUALIZACIÓN ENTRE PESTAÑAS */

    window.addEventListener(
        "storage",

        function (evento) {
            if (
                evento.key === "beyondsentia-progreso-v1" ||
                evento.key === null
            ) {
                actualizarPanelIndividual();
            }
        },
    );

    /* ACTUALIZACIÓN AL REGRESAR A LA PÁGINA */

    window.addEventListener(
        "pageshow",

        actualizarPanelIndividual,
    );

    /* CARGA INICIAL */

    actualizarPanelIndividual();

    console.info("BeyondSentIA | Panel de progreso individual inicializado.");
});

/* ==========================================
   FIN DEL INDICADOR DE PROGRESO INDIVIDUAL
========================================== */

/* ==========================================
   18. PANEL DE PROGRESO GENERAL
========================================== */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    const panel = document.getElementById("panelProgresoGeneral");

    const sistema = window.BeyondSentIAProgreso;

    if (!panel || !sistema) {
        return;
    }

    /* ==================================
           CONFIGURACIÓN DE LOS MÓDULOS
        ================================== */

    const modulos = [
        {
            id: "pensar",
            nombre: "Pensar",
            descripcion: "Inteligencia artificial",
            icono: "IA",
            enlace: "pensar.html",
        },

        {
            id: "sentir",
            nombre: "Sentir",
            descripcion: "Inteligencia emocional",
            icono: "IE",
            enlace: "sentir.html",
        },

        {
            id: "crear",
            nombre: "Crear",
            descripcion: "Creatividad y diseño",
            icono: "CR",
            enlace: "crear.html",
        },

        {
            id: "conectar",
            nombre: "Conectar",
            descripcion: "IA vs. IE",
            icono: "CN",
            enlace: "conectar.html",
        },
    ];

    /* ==================================
           ELEMENTOS DEL PANEL
        ================================== */

    const ids = [
        "generalCirculo",
        "generalPorcentaje",
        "generalDescripcion",
        "generalBarraRelleno",
        "generalCompletados",
        "generalEnProgreso",
        "generalPendientes",
        "generalListaModulos",
        "generalMensaje",
        "generalIntentos",
        "generalUltimaActividad",
        "generalNotaAlmacenamiento",
        "generalContinuar",
    ];

    const elementos = {};

    for (const id of ids) {
        elementos[id] = document.getElementById(id);

        if (!elementos[id]) {
            console.warn(
                "BeyondSentIA | Elemento del panel general no encontrado:",
                id,
            );

            return;
        }
    }

    /* ==================================
           ESTADO DEL ALMACENAMIENTO
        ================================== */

    let guardadoLocal = true;

    /* ==================================
           CREAR TARJETA DE UN MÓDULO
        ================================== */

    function crearTarjetaModulo(modulo, registro) {
        const tarjeta = document.createElement("article");

        let estado = "pendiente";

        let textoEstado = "Pendiente";

        if (registro.completado) {
            estado = "completado";

            textoEstado = "Completado";
        } else if (registro.intentos > 0) {
            estado = "en-progreso";

            textoEstado = "En progreso";
        }

        tarjeta.className = `progreso-item ${modulo.id} ${estado}`;

        /* ICONO */

        const icono = document.createElement("div");

        icono.className = "progreso-item-icono";

        icono.textContent = modulo.icono;

        icono.setAttribute("aria-hidden", "true");

        /* CONTENIDO */

        const contenido = document.createElement("div");

        contenido.className = "progreso-item-contenido";

        const titulo = document.createElement("h3");

        titulo.textContent = modulo.nombre;

        const descripcion = document.createElement("p");

        descripcion.textContent = modulo.descripcion;

        const nota = document.createElement("small");

        if (registro.intentos > 0) {
            nota.textContent =
                `Mejor nota: ${registro.mejorPuntuacion}/100 · ` +
                `Intentos: ${registro.intentos}`;
        } else {
            nota.textContent = "Sin intentos registrados";
        }

        contenido.append(
            titulo,

            descripcion,

            nota,
        );

        /* ESTADO Y BOTÓN */

        const acciones = document.createElement("div");

        acciones.className = "progreso-item-acciones";

        const indicador = document.createElement("span");

        indicador.className = `estado-modulo ${estado}`;

        indicador.textContent = textoEstado;

        const enlace = document.createElement("a");

        enlace.href = modulo.enlace;

        enlace.className = "btn btn-secundario";

        if (registro.completado) {
            enlace.textContent = "Repasar módulo →";
        } else if (registro.intentos > 0) {
            enlace.textContent = "Continuar módulo →";
        } else {
            enlace.textContent = "Explorar módulo →";
        }

        enlace.setAttribute(
            "aria-label",

            `${enlace.textContent} ${modulo.nombre}`,
        );

        acciones.append(
            indicador,

            enlace,
        );

        tarjeta.append(
            icono,

            contenido,

            acciones,
        );

        return tarjeta;
    }

    /* ==================================
           ACTUALIZAR PANEL GENERAL
        ================================== */

    function actualizarPanelGeneral() {
        const progreso = sistema.obtenerProgreso();

        const resumen = sistema.obtenerResumen();

        const porcentaje = resumen.porcentaje;

        /* PORCENTAJE GENERAL */

        elementos.generalPorcentaje.textContent = `${porcentaje}%`;

        elementos.generalCirculo.style.setProperty(
            "--porcentaje-general",

            `${porcentaje}%`,
        );

        elementos.generalCirculo.setAttribute(
            "aria-valuenow",

            porcentaje,
        );

        elementos.generalBarraRelleno.style.width = `${porcentaje}%`;

        /* DESCRIPCIÓN */

        elementos.generalDescripcion.textContent = `Has superado ${resumen.completados} de los ${resumen.total} módulos educativos.`;

        /* ESTADÍSTICAS */

        elementos.generalCompletados.textContent = resumen.completados;

        elementos.generalEnProgreso.textContent = resumen.enProgreso;

        elementos.generalPendientes.textContent = resumen.pendientes;

        elementos.generalIntentos.textContent = resumen.intentosTotales;

        /* GENERAR TARJETAS */

        elementos.generalListaModulos.replaceChildren();

        const fragmento = document.createDocumentFragment();

        modulos.forEach(function (modulo) {
            const registro = progreso.modulos[modulo.id];

            const tarjeta = crearTarjetaModulo(modulo, registro);

            fragmento.appendChild(tarjeta);
        });

        elementos.generalListaModulos.appendChild(fragmento);

        /* ÚLTIMA ACTIVIDAD */

        if (progreso.ultimaActualizacion) {
            const fecha = new Date(progreso.ultimaActualizacion);

            elementos.generalUltimaActividad.textContent = fecha.toLocaleString(
                "es-PA",

                {
                    dateStyle: "medium",
                    timeStyle: "short",
                },
            );
        } else {
            elementos.generalUltimaActividad.textContent = "Sin actividades";
        }

        /* MENSAJES MOTIVACIONALES */

        const todosCompletados = resumen.completados === resumen.total;

        panel.classList.toggle(
            "completado",

            todosCompletados,
        );

        if (todosCompletados) {
            elementos.generalMensaje.textContent =
                "¡Felicitaciones! Has completado los cuatro módulos educativos de BeyondSentIA.";
        } else if (resumen.completados === 3) {
            elementos.generalMensaje.textContent =
                "¡Estás muy cerca de la meta! Solo te falta superar un módulo.";
        } else if (resumen.completados === 2) {
            elementos.generalMensaje.textContent =
                "¡Excelente avance! Has completado la mitad de tu recorrido educativo.";
        } else if (resumen.completados === 1) {
            elementos.generalMensaje.textContent =
                "¡Muy buen comienzo! Ya superaste tu primer módulo. Continúa aprendiendo.";
        } else {
            elementos.generalMensaje.textContent =
                "Cada aprendizaje cuenta. Explora los módulos y realiza sus actividades formativas.";
        }

        /* SELECCIONAR PRÓXIMO MÓDULO */

        const siguienteModulo = modulos.find(function (modulo) {
            return !progreso.modulos[modulo.id].completado;
        });

        if (siguienteModulo) {
            elementos.generalContinuar.href = siguienteModulo.enlace;

            elementos.generalContinuar.textContent = `Continuar: ${siguienteModulo.nombre} →`;
        } else {
            elementos.generalContinuar.href = "evaluacion.html";

            elementos.generalContinuar.textContent =
                "Ir a la evaluación general →";
        }

        /* NOTA DE ALMACENAMIENTO */

        elementos.generalNotaAlmacenamiento.textContent = guardadoLocal
            ? "Tu progreso se almacena localmente en este navegador."
            : "El progreso es temporal y puede perderse al cerrar la página.";
    }

    /* ==================================
           ACTUALIZACIÓN AUTOMÁTICA
        ================================== */

    document.addEventListener(
        "beyondsentia:progresoActualizado",

        function (evento) {
            guardadoLocal = evento.detail?.guardado !== false;

            actualizarPanelGeneral();
        },
    );

    /* CAMBIOS DESDE OTRA PESTAÑA */

    window.addEventListener(
        "storage",

        function (evento) {
            if (
                evento.key === "beyondsentia-progreso-v1" ||
                evento.key === null
            ) {
                actualizarPanelGeneral();
            }
        },
    );

    /* AL REGRESAR A LA PÁGINA */

    window.addEventListener(
        "pageshow",

        actualizarPanelGeneral,
    );

    /* CARGA INICIAL */

    actualizarPanelGeneral();

    console.info(
        "BeyondSentIA | Panel de progreso general inicializado correctamente.",
    );
});

/* ==========================================
   FIN DEL PANEL DE PROGRESO GENERAL
========================================== */
