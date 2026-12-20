/* ==========================================
   BEYONDSENTIA
   Más allá del algoritmo
   Archivo: actividades.js
   Sistema de actividades formativas
========================================== */

document.addEventListener("DOMContentLoaded", function () {
    /* ======================================
       01. INICIALIZACIÓN
    ====================================== */

    const actividad = document.querySelector(".quiz[data-modulo]");

    if (!actividad) {
        return;
    }

    /* ======================================
       02. CONFIGURACIÓN
    ====================================== */

    const configuracion = {
        modulo: document.querySelector(".quiz[data-modulo]").dataset.modulo,

        puntuacionMaxima: 100,
        puntuacionMinima: 80,
    };

    /* ======================================
       03. BANCO DE PREGUNTAS
    ====================================== */

    const preguntasPensar = [
        {
            pregunta: "¿Qué es la inteligencia artificial?",

            opciones: [
                "Una máquina que necesariamente tiene sentimientos.",
                "Un campo de la informática que desarrolla sistemas capaces de realizar tareas asociadas con la inteligencia humana.",
                "Una red social dedicada a compartir información.",
                "Un programa informático que nunca se equivoca.",
            ],

            correcta: 1,

            explicacion:
                "La inteligencia artificial es un campo de la informática que permite desarrollar sistemas capaces de reconocer patrones, generar respuestas y realizar otras tareas asociadas con la inteligencia humana.",
        },

        {
            pregunta:
                "¿Qué permite el entrenamiento de un modelo de inteligencia artificial?",

            opciones: [
                "Eliminar completamente todos los errores.",
                "Desarrollar sentimientos y emociones humanas.",
                "Aprender patrones a partir de los datos.",
                "Funcionar sin utilizar información.",
            ],

            correcta: 2,

            explicacion:
                "Durante el entrenamiento, un algoritmo ajusta el modelo utilizando datos para aprender patrones que posteriormente pueden aplicarse a información nueva.",
        },

        {
            pregunta:
                "¿Cuál de las siguientes opciones representa una aplicación cotidiana de la inteligencia artificial?",

            opciones: [
                "Los sistemas de recomendación de películas y música.",
                "Una hoja de papel utilizada para escribir.",
                "Un lápiz tradicional.",
                "Una regla de madera.",
            ],

            correcta: 0,

            explicacion:
                "Los sistemas de recomendación pueden utilizar inteligencia artificial para analizar patrones y sugerir contenidos de acuerdo con determinadas preferencias.",
        },

        {
            pregunta:
                "¿Cuál es uno de los principales riesgos de utilizar inteligencia artificial?",

            opciones: [
                "Que toda la información generada sea verdadera.",
                "Que desaparezca la necesidad de verificar información.",
                "Que siempre comprenda correctamente nuestras emociones.",
                "Que genere información incorrecta o reproduzca sesgos.",
            ],

            correcta: 3,

            explicacion:
                "Los sistemas de inteligencia artificial pueden cometer errores, generar información falsa y reproducir sesgos presentes en los datos. Por eso debemos verificar sus resultados.",
        },

        {
            pregunta:
                "¿Cómo debemos utilizar la inteligencia artificial en nuestros trabajos escolares?",

            opciones: [
                "Copiando todas sus respuestas sin revisarlas.",
                "Verificando la información y reconociendo su utilización.",
                "Compartiendo datos personales innecesarios.",
                "Evitando pensar y desarrollar nuestras propias ideas.",
            ],

            correcta: 1,

            explicacion:
                "La inteligencia artificial debe utilizarse como una herramienta de apoyo al aprendizaje, verificando sus respuestas, respetando las normas académicas y conservando nuestro pensamiento crítico.",
        },
    ];

    /* ==========================================
   BANCO DE PREGUNTAS
   MÓDULO 02 — SENTIR
   Inteligencia emocional
========================================== */

    const preguntasSentir = [
        /* PREGUNTA 01 — AUTOCONOCIMIENTO */

        {
            pregunta:
                "Antes de una exposición, María identifica que siente nerviosismo y reconoce qué lo está provocando. ¿Qué dimensión de la inteligencia emocional está aplicando?",

            opciones: [
                "Motivación.",
                "Autoconocimiento.",
                "Empatía.",
                "Habilidades sociales.",
            ],

            correcta: 1,

            explicacion:
                "El autoconocimiento emocional permite identificar nuestras emociones, comprender sus posibles causas y reconocer cómo influyen en nuestro comportamiento.",
        },

        /* PREGUNTA 02 — AUTORREGULACIÓN */

        {
            pregunta:
                "Un compañero escribe un comentario ofensivo en el grupo escolar. ¿Cuál sería una respuesta adecuada de autorregulación emocional?",

            opciones: [
                "Responder inmediatamente con otro comentario ofensivo.",
                "Compartir el mensaje para provocar una discusión.",
                "Detenerse, respirar, reflexionar y responder respetuosamente.",
                "Ignorar permanentemente todas las emociones que genera.",
            ],

            correcta: 2,

            explicacion:
                "La autorregulación emocional implica reconocer lo que sentimos y gestionar conscientemente nuestras respuestas, evitando actuar de manera impulsiva.",
        },

        /* PREGUNTA 03 — MOTIVACIÓN */

        {
            pregunta:
                "Después de obtener una baja calificación, un estudiante establece nuevas metas y continúa esforzándose para mejorar. ¿Qué dimensión está desarrollando?",

            opciones: [
                "Motivación.",
                "Empatía.",
                "Autoconocimiento.",
                "Habilidades sociales.",
            ],

            correcta: 0,

            explicacion:
                "La motivación personal permite orientar nuestros esfuerzos hacia objetivos significativos, mantener la perseverancia y afrontar las dificultades como oportunidades de aprendizaje.",
        },

        /* PREGUNTA 04 — EMPATÍA */

        {
            pregunta:
                "Una compañera está triste porque tuvo dificultades durante un proyecto escolar. ¿Qué acción demuestra empatía?",

            opciones: [
                "Comparar sus problemas con los de otras personas.",
                "Decirle que sus emociones no son importantes.",
                "Imponerle una solución sin escucharla.",
                "Escucharla respetuosamente e intentar comprender cómo se siente.",
            ],

            correcta: 3,

            explicacion:
                "La empatía consiste en intentar comprender las emociones, experiencias y perspectivas de otras personas, escuchándolas con respeto y evitando juzgarlas apresuradamente.",
        },

        /* PREGUNTA 05 — IA Y EMOCIONES */

        {
            pregunta:
                "Si un sistema de inteligencia artificial genera una respuesta que parece empática, ¿qué podemos concluir?",

            opciones: [
                "Que necesariamente experimenta emociones humanas.",
                "Que puede generar respuestas empáticas sin que esto demuestre que siente emociones.",
                "Que siempre interpreta correctamente las emociones.",
                "Que puede sustituir completamente las relaciones humanas.",
            ],

            correcta: 1,

            explicacion:
                "Los sistemas de inteligencia artificial pueden reconocer patrones y generar respuestas que parecen empáticas. Sin embargo, esto no demuestra que experimenten emociones de la misma manera que los seres humanos.",
        },
    ];

    /* ==========================================
   BANCO DE PREGUNTAS
   MÓDULO 03 — CREAR
   Creatividad humana e inteligencia artificial
========================================== */

    const preguntasCrear = [
        /* PREGUNTA 01 — CREATIVIDAD HUMANA */

        {
            pregunta:
                "¿Cuál de las siguientes opciones describe mejor la creatividad humana?",

            opciones: [
                "Reproducir ideas existentes sin modificarlas.",
                "Generar ideas originales y apropiadas para un propósito.",
                "Utilizar exclusivamente herramientas digitales.",
                "Elaborar diseños sin considerar su finalidad.",
            ],

            correcta: 1,

            explicacion:
                "La creatividad combina originalidad y pertinencia para generar ideas, soluciones o producciones significativas. Se nutre de nuestros conocimientos, experiencias, emociones e imaginación.",
        },

        /* PREGUNTA 02 — DISEÑO GRÁFICO */

        {
            pregunta:
                "Un estudiante quiere destacar el mensaje principal de un afiche mediante tamaños y niveles de importancia. ¿Qué fundamento del diseño gráfico está aplicando?",

            opciones: [
                "Identidad visual.",
                "Tipografía.",
                "Jerarquía visual.",
                "Ilustración vectorial.",
            ],

            correcta: 2,

            explicacion:
                "La jerarquía visual permite organizar la información según su importancia y orientar la atención del público hacia los elementos principales de una composición.",
        },

        /* PREGUNTA 03 — PROCESO CREATIVO */

        {
            pregunta:
                "Antes de diseñar un afiche, un estudiante identifica las necesidades de su público y busca referencias visuales. ¿En qué etapa del proceso creativo se encuentra?",

            opciones: ["Investigar.", "Idear.", "Crear.", "Evaluar."],

            correcta: 0,

            explicacion:
                "Investigar es la etapa que permite comprender el problema, conocer las necesidades del público y reunir referencias antes de desarrollar propuestas creativas.",
        },

        /* PREGUNTA 04 — IA COMO APOYO CREATIVO */

        {
            pregunta:
                "¿Cuál es una manera adecuada de utilizar la inteligencia artificial durante un proceso creativo?",

            opciones: [
                "Aceptar todos sus resultados sin revisarlos.",
                "Delegar completamente las decisiones creativas.",
                "Presentar sus resultados sin considerar el propósito.",
                "Generar alternativas, revisarlas y aportar criterio personal.",
            ],

            correcta: 3,

            explicacion:
                "La inteligencia artificial puede apoyar la experimentación, la generación de ideas y la elaboración de borradores. Sin embargo, las personas deben aportar intención, sensibilidad, criterio y responsabilidad en las decisiones finales.",
        },

        /* PREGUNTA 05 — ÉTICA Y AUTORÍA */

        {
            pregunta:
                "¿Qué acción demuestra responsabilidad ética al elaborar un diseño digital?",

            opciones: [
                "Utilizar cualquier imagen encontrada en Internet sin revisar sus permisos.",
                "Reconocer las fuentes y respetar las condiciones de uso.",
                "Presentar trabajos ajenos como propios.",
                "Ocultar el uso de IA cuando se exige declararlo.",
            ],

            correcta: 1,

            explicacion:
                "Reconocer las fuentes utilizadas, verificar las licencias, respetar la autoría e informar sobre el uso de inteligencia artificial cuando corresponda son buenas prácticas de la creación digital responsable.",
        },
    ];

    /* ==========================================
   FIN DEL BANCO DE PREGUNTAS DE CREAR
========================================== */

    /* ==========================================
   SELECCIÓN AUTOMÁTICA DEL BANCO DE PREGUNTAS
========================================== */

    /* =========================================
   BANCO DE PREGUNTAS - MÓDULO CONECTAR
   Inteligencia artificial y humanidad
========================================= */

    const preguntasConectar = [
        /* PREGUNTA 01 - COMPLEMENTARIEDAD */

        {
            pregunta:
                "¿Cuál es la mejor manera de complementar la inteligencia artificial con la inteligencia emocional?",

            opciones: [
                "Permitir que la IA tome todas nuestras decisiones.",
                "Utilizar la IA como apoyo, aplicando empatía y pensamiento crítico.",
                "Evitar todas las herramientas tecnológicas.",
                "Sustituir las relaciones humanas por conversaciones con IA.",
            ],

            correcta: 1,

            explicacion:
                "La tecnología puede apoyar nuestras actividades, mientras que la empatía y el pensamiento crítico nos permiten considerar las necesidades humanas y utilizarla responsablemente.",
        },

        /* PREGUNTA 02 - EMPATÍA Y COLABORACIÓN */

        {
            pregunta:
                "Un compañero se siente excluido de un proyecto realizado con inteligencia artificial. ¿Qué debería hacer el equipo?",

            opciones: [
                "Ignorar sus sentimientos.",
                "Pedir a la IA que decida quién debe participar.",
                "Escuchar sus ideas e incluirlo activamente en el proyecto.",
                "Eliminar al compañero del grupo.",
            ],

            correcta: 2,

            explicacion:
                "Escuchar las ideas de los demás, reconocer sus emociones y promover su participación fortalece la empatía, la inclusión y el trabajo colaborativo.",
        },

        /* PREGUNTA 03 - RESPONSABILIDAD DIGITAL */

        {
            pregunta:
                "¿Cuál de las siguientes acciones representa una práctica responsable al utilizar inteligencia artificial?",

            opciones: [
                "Verificar la información antes de utilizarla o compartirla.",
                "Compartir información personal sin autorización.",
                "Presentar cualquier contenido generado por IA como propio.",
                "Confiar siempre en las respuestas generadas.",
            ],

            correcta: 0,

            explicacion:
                "Verificar la información permite identificar posibles errores y utilizar los contenidos generados por inteligencia artificial de manera crítica, ética y responsable.",
        },

        /* PREGUNTA 04 - INTELIGENCIA EMOCIONAL */

        {
            pregunta:
                "¿Cuál es una diferencia entre la inteligencia artificial y la inteligencia emocional humana?",

            opciones: [
                "Ambas experimentan emociones de la misma manera.",
                "La IA siempre comprende el contexto emocional.",
                "La inteligencia emocional solo sirve para resolver cálculos.",
                "La IA puede generar respuestas sobre emociones, pero eso no significa que las experimente como los seres humanos.",
            ],

            correcta: 3,

            explicacion:
                "Una herramienta de inteligencia artificial puede identificar patrones relacionados con las emociones y generar respuestas, pero esto no demuestra que posea experiencias emocionales humanas.",
        },

        /* PREGUNTA 05 - FILOSOFÍA BEYONDSENTIA */

        {
            pregunta: "¿Cuál es el propósito principal de BeyondSentIA?",

            opciones: [
                "Demostrar que la tecnología debe sustituir a las personas.",
                "Integrar tecnología, pensamiento crítico, creatividad y empatía.",
                "Utilizar la IA sin considerar sus consecuencias.",
                "Evitar el desarrollo de las tecnologías digitales.",
            ],

            correcta: 1,

            explicacion:
                "BeyondSentIA promueve el equilibrio entre la inteligencia artificial y las capacidades humanas mediante el pensamiento crítico, la inteligencia emocional, la creatividad y la responsabilidad digital.",
        },
    ];

    /* FIN DEL BANCO DE PREGUNTAS CONECTAR */

    const bancosPreguntas = {
        pensar: preguntasPensar,
        sentir: preguntasSentir,
        crear: preguntasCrear,
        conectar: preguntasConectar,
    };

    const moduloActual =
        document.querySelector(".quiz[data-modulo]").dataset.modulo;

    const preguntas = bancosPreguntas[moduloActual];

    if (!Array.isArray(preguntas) || preguntas.length === 0) {
        console.warn(
            "BeyondSentIA | No existe un banco de preguntas para el módulo:",
            moduloActual,
        );

        return;
    }

    console.info(
        "BeyondSentIA | Banco de preguntas cargado:",
        moduloActual,
        "| Total:",
        preguntas.length,
    );

    /* ==========================================
   FIN DE SELECCIÓN DEL BANCO DE PREGUNTAS
========================================== */

    /* ==========================================
   FIN DEL BANCO DE PREGUNTAS DE SENTIR
========================================== */

    const puntosPorPregunta = configuracion.puntuacionMaxima / preguntas.length;

    /* ======================================
       04. ELEMENTOS DEL HTML
    ====================================== */

    const ids = [
        "quizInicio",
        "quizPreguntas",
        "quizResultados",

        "btnIniciarQuiz",
        "btnComprobarQuiz",
        "btnSiguienteQuiz",
        "btnRepetirQuiz",

        "quizContador",
        "quizPuntuacion",
        "quizBarraContenedor",
        "quizBarraProgreso",

        "quizPregunta",
        "quizOpcionesGrupo",
        "quizOpciones",

        "quizRetroalimentacion",
        "quizMensaje",
        "quizExplicacion",

        "quizTituloResultado",
        "quizCirculoResultado",
        "quizNotaFinal",
        "quizMensajeFinal",

        "quizTotalCorrectas",
        "quizTotalIncorrectas",

        "quizEstadoProgreso",
        "quizMejorPuntuacion",
    ];

    const elementos = {};

    for (const id of ids) {
        elementos[id] = document.getElementById(id);

        if (!elementos[id]) {
            console.error(
                "BeyondSentIA | Elemento del cuestionario no encontrado:",
                id,
            );

            return;
        }
    }

    /* ======================================
       05. VARIABLES DEL CUESTIONARIO
    ====================================== */

    let preguntaActual = 0;

    let respuestasCorrectas = 0;

    let respuestaSeleccionada = null;

    let respuestaComprobada = false;

    let cuestionarioFinalizado = false;

    /* ======================================
       06. CAMBIAR PANTALLAS
    ====================================== */

    function mostrarPantalla(pantalla) {
        elementos.quizInicio.hidden = true;

        elementos.quizPreguntas.hidden = true;

        elementos.quizResultados.hidden = true;

        pantalla.hidden = false;
    }

    /* ======================================
       07. INICIAR CUESTIONARIO
    ====================================== */

    function iniciarCuestionario() {
        preguntaActual = 0;

        respuestasCorrectas = 0;

        respuestaSeleccionada = null;

        respuestaComprobada = false;

        cuestionarioFinalizado = false;

        elementos.quizResultados.classList.remove("aprobado", "no-aprobado");

        elementos.quizCirculoResultado.classList.remove("aprobado");

        elementos.quizCirculoResultado.style.setProperty("--porcentaje", "0%");

        mostrarPantalla(elementos.quizPreguntas);

        mostrarPregunta();
    }

    /* ======================================
       08. MOSTRAR PREGUNTA
    ====================================== */

    function mostrarPregunta() {
        const pregunta = preguntas[preguntaActual];

        respuestaSeleccionada = null;

        respuestaComprobada = false;

        elementos.quizContador.textContent = `Pregunta ${preguntaActual + 1} de ${preguntas.length}`;

        elementos.quizPregunta.textContent = pregunta.pregunta;

        elementos.quizOpciones.innerHTML = "";

        elementos.quizOpcionesGrupo.disabled = false;

        elementos.quizRetroalimentacion.hidden = true;

        elementos.quizRetroalimentacion.classList.remove(
            "correcta",
            "incorrecta",
        );

        elementos.quizMensaje.textContent = "";

        elementos.quizExplicacion.textContent = "";

        elementos.btnComprobarQuiz.hidden = false;

        elementos.btnComprobarQuiz.disabled = true;

        elementos.btnSiguienteQuiz.hidden = true;

        /* GENERAR LAS OPCIONES */

        pregunta.opciones.forEach(function (opcion, indice) {
            const etiqueta = document.createElement("label");

            etiqueta.className = "quiz-opcion";

            etiqueta.dataset.indice = indice;

            const radio = document.createElement("input");

            radio.type = "radio";

            radio.name = "respuestaQuiz";

            radio.value = indice;

            const letra = document.createElement("span");

            letra.className = "quiz-letra";

            letra.textContent = String.fromCharCode(65 + indice);

            letra.setAttribute("aria-hidden", "true");

            const texto = document.createElement("span");

            texto.className = "quiz-texto-opcion";

            texto.textContent = opcion;

            radio.addEventListener("change", function () {
                seleccionarRespuesta(indice);
            });

            etiqueta.appendChild(radio);

            etiqueta.appendChild(letra);

            etiqueta.appendChild(texto);

            elementos.quizOpciones.appendChild(etiqueta);
        });

        actualizarProgreso();

        elementos.quizPregunta.focus({
            preventScroll: true,
        });
    }

    /* ======================================
       09. SELECCIONAR RESPUESTA
    ====================================== */

    function seleccionarRespuesta(indice) {
        if (respuestaComprobada || cuestionarioFinalizado) {
            return;
        }

        respuestaSeleccionada = indice;

        const opciones =
            elementos.quizOpciones.querySelectorAll(".quiz-opcion");

        opciones.forEach(function (opcion) {
            opcion.classList.remove("seleccionada");

            if (Number(opcion.dataset.indice) === indice) {
                opcion.classList.add("seleccionada");
            }
        });

        elementos.btnComprobarQuiz.disabled = false;
    }

    /* ======================================
       10. COMPROBAR RESPUESTA
    ====================================== */

    function comprobarRespuesta() {
        if (
            respuestaSeleccionada === null ||
            respuestaComprobada ||
            cuestionarioFinalizado
        ) {
            return;
        }

        respuestaComprobada = true;

        const pregunta = preguntas[preguntaActual];

        const esCorrecta = respuestaSeleccionada === pregunta.correcta;

        if (esCorrecta) {
            respuestasCorrectas++;
        }

        /* BLOQUEAR LAS OPCIONES */

        elementos.quizOpcionesGrupo.disabled = true;

        const opciones =
            elementos.quizOpciones.querySelectorAll(".quiz-opcion");

        opciones.forEach(function (opcion) {
            const indice = Number(opcion.dataset.indice);

            opcion.classList.remove("seleccionada");

            if (indice === pregunta.correcta) {
                opcion.classList.add("correcta");
            }

            if (indice === respuestaSeleccionada && !esCorrecta) {
                opcion.classList.add("incorrecta");
            }
        });

        /* MOSTRAR RETROALIMENTACIÓN */

        elementos.quizRetroalimentacion.hidden = false;

        elementos.quizRetroalimentacion.classList.add(
            esCorrecta ? "correcta" : "incorrecta",
        );

        elementos.quizMensaje.textContent = esCorrecta
            ? "¡Respuesta correcta!"
            : "Respuesta incorrecta. Sigue aprendiendo.";

        const respuestaCorrecta = pregunta.opciones[pregunta.correcta];

        elementos.quizExplicacion.textContent = esCorrecta
            ? pregunta.explicacion
            : `Respuesta correcta: ${respuestaCorrecta} ${pregunta.explicacion}`;

        /* ACTUALIZAR BOTONES */

        elementos.btnComprobarQuiz.disabled = true;

        elementos.btnComprobarQuiz.hidden = true;

        elementos.btnSiguienteQuiz.hidden = false;

        elementos.btnSiguienteQuiz.textContent =
            preguntaActual === preguntas.length - 1
                ? "Ver resultados →"
                : "Siguiente pregunta →";

        actualizarProgreso();

        elementos.btnSiguienteQuiz.focus({
            preventScroll: true,
        });
    }

    /* ======================================
       11. ACTUALIZAR PROGRESO
    ====================================== */

    function actualizarProgreso() {
        const preguntasRespondidas =
            preguntaActual + (respuestaComprobada ? 1 : 0);

        const porcentaje = (preguntasRespondidas / preguntas.length) * 100;

        const puntuacion = respuestasCorrectas * puntosPorPregunta;

        elementos.quizBarraProgreso.style.width = `${porcentaje}%`;

        elementos.quizBarraContenedor.setAttribute(
            "aria-valuemax",
            preguntas.length,
        );

        elementos.quizBarraContenedor.setAttribute(
            "aria-valuenow",
            preguntasRespondidas,
        );

        elementos.quizPuntuacion.textContent = `${puntuacion} puntos`;
    }

    /* ======================================
       12. SIGUIENTE PREGUNTA
    ====================================== */

    function siguientePregunta() {
        if (!respuestaComprobada || cuestionarioFinalizado) {
            return;
        }

        if (preguntaActual < preguntas.length - 1) {
            preguntaActual++;

            mostrarPregunta();
        } else {
            mostrarResultados();
        }
    }

    /* ======================================
       13. MOSTRAR RESULTADOS
    ====================================== */

    function mostrarResultados() {
        if (cuestionarioFinalizado) {
            return;
        }

        cuestionarioFinalizado = true;

        const puntuacion = respuestasCorrectas * puntosPorPregunta;

        const respuestasIncorrectas = preguntas.length - respuestasCorrectas;

        const aprobado = puntuacion >= configuracion.puntuacionMinima;

        /* MOSTRAR CALIFICACIÓN */

        elementos.quizNotaFinal.textContent = puntuacion;

        elementos.quizTotalCorrectas.textContent = respuestasCorrectas;

        elementos.quizTotalIncorrectas.textContent = respuestasIncorrectas;

        elementos.quizCirculoResultado.style.setProperty(
            "--porcentaje",
            `${(puntuacion / configuracion.puntuacionMaxima) * 100}%`,
        );

        elementos.quizResultados.classList.remove("aprobado", "no-aprobado");

        elementos.quizResultados.classList.add(
            aprobado ? "aprobado" : "no-aprobado",
        );

        elementos.quizCirculoResultado.classList.toggle("aprobado", aprobado);

        /* MENSAJE SEGÚN EL RESULTADO */

        if (aprobado) {
            elementos.quizTituloResultado.textContent = "¡Módulo superado!";

            elementos.quizMensajeFinal.textContent =
                "¡Excelente trabajo! Has demostrado una buena comprensión de los fundamentos de la inteligencia artificial.";
        } else {
            elementos.quizTituloResultado.textContent = "¡Sigue aprendiendo!";

            elementos.quizMensajeFinal.textContent =
                "Repasa los contenidos del módulo Pensar y vuelve a realizar la actividad. Cada intento es una oportunidad para aprender.";
        }

        /* REGISTRO PROVISIONAL */

        elementos.quizEstadoProgreso.textContent = aprobado
            ? "Has alcanzado la puntuación necesaria para superar el módulo."
            : "Necesitas obtener al menos 80 puntos para superar el módulo.";

        elementos.quizMejorPuntuacion.textContent =
            "El almacenamiento permanente del progreso se habilitará posteriormente.";

        /* MOSTRAR PANTALLA FINAL */

        mostrarPantalla(elementos.quizResultados);

        elementos.quizTituloResultado.focus({
            preventScroll: true,
        });

        /* EVENTO PARA EL FUTURO SISTEMA DE PROGRESO */

        document.dispatchEvent(
            new CustomEvent("beyondsentia:actividadFinalizada", {
                detail: {
                    modulo: configuracion.modulo,

                    puntuacion: puntuacion,

                    correctas: respuestasCorrectas,

                    incorrectas: respuestasIncorrectas,

                    aprobado: aprobado,
                },
            }),
        );

        console.info("BeyondSentIA | Actividad finalizada.", {
            modulo: configuracion.modulo,
            puntuacion: puntuacion,
            aprobado: aprobado,
        });
    }

    /* ======================================
       14. REPETIR CUESTIONARIO
    ====================================== */

    function repetirCuestionario() {
        iniciarCuestionario();
    }

    /* ======================================
       15. EVENTOS DE LOS BOTONES
    ====================================== */

    elementos.btnIniciarQuiz.addEventListener("click", iniciarCuestionario);

    elementos.btnComprobarQuiz.addEventListener("click", comprobarRespuesta);

    elementos.btnSiguienteQuiz.addEventListener("click", siguientePregunta);

    elementos.btnRepetirQuiz.addEventListener("click", repetirCuestionario);

    /* ======================================
       16. ESTADO INICIAL
    ====================================== */

    mostrarPantalla(elementos.quizInicio);

    console.info(
        "BeyondSentIA | Cuestionario del módulo Pensar inicializado correctamente.",
    );
});

/* ==========================================
   FIN DEL SISTEMA DE ACTIVIDADES FORMATIVAS
========================================== */
