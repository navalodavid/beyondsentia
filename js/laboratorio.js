/* =========================================
   BEYONDSENTIA LAB
   Motor de experiencias interactivas
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    const detective = document.getElementById("actividadLabPensar");

    if (!detective) {
        return;
    }

    /* =====================================
       01. BANCO DE CASOS
    ====================================== */

    const casosDetective = [
        {
            titulo: "Caso 01: La tarea escolar",

            afirmacion:
                "La inteligencia artificial asegura que la entrega del proyecto es el viernes.",

            evidencia:
                "El mensaje oficial del docente establece que la entrega es el lunes.",

            correcta: "contradicha",

            explicacion:
                "La información de la IA contradice la instrucción oficial del docente. Debemos consultar la fuente correspondiente antes de tomar una decisión.",
        },

        {
            titulo: "Caso 02: Una noticia viral",

            afirmacion:
                "Una publicación asegura que todas las escuelas suspenderán las clases mañana.",

            evidencia:
                "La publicación no identifica su fuente ni presenta un comunicado oficial.",

            correcta: "verificar",

            explicacion:
                "No hay evidencia suficiente para confirmar la afirmación. Es necesario consultar fuentes oficiales antes de compartir la noticia.",
        },

        {
            titulo: "Caso 03: La biblioteca",

            afirmacion:
                "La inteligencia artificial indica que la biblioteca escolar abre a las 8:00 a. m.",

            evidencia:
                "El horario publicado por la biblioteca confirma que abre a las 8:00 a. m.",

            correcta: "respaldada",

            explicacion:
                "La afirmación está respaldada por la información publicada por la fuente correspondiente.",
        },

        {
            titulo: "Caso 04: La imagen generada",

            afirmacion:
                "Una imagen publicada en redes sociales demuestra que ocurrió un acontecimiento.",

            evidencia:
                "No conocemos el origen de la imagen y no existen otras fuentes que confirmen el acontecimiento.",

            correcta: "verificar",

            explicacion:
                "Una imagen aislada no demuestra por sí misma que un acontecimiento sea real. Debemos investigar su origen y contrastarla con otras fuentes.",
        },

        {
            titulo: "Caso 05: Los resultados del equipo",

            afirmacion:
                "La inteligencia artificial afirma que el equipo completó cinco actividades.",

            evidencia:
                "El registro del equipo muestra únicamente tres actividades completadas.",

            correcta: "contradicha",

            explicacion:
                "La afirmación contradice el registro de actividades. Los datos deben comprobarse antes de presentar una conclusión.",
        },
    ];

    /* =====================================
       02. ELEMENTOS DEL DOM
    ====================================== */

    const inicio = document.getElementById("detectiveInicio");

    const juego = document.getElementById("detectiveJuego");

    const resultado = document.getElementById("detectiveResultado");

    const iniciar = document.getElementById("detectiveIniciar");

    const siguiente = document.getElementById("detectiveSiguiente");

    const reiniciar = document.getElementById("detectiveReiniciar");

    const contador = document.getElementById("detectiveContador");

    const puntos = document.getElementById("detectivePuntos");

    const barra = document.getElementById("detectiveBarra");

    const titulo = document.getElementById("detectiveTitulo");

    const afirmacion = document.getElementById("detectiveAfirmacion");

    const evidencia = document.getElementById("detectiveEvidencia");

    const feedback = document.getElementById("detectiveFeedback");

    const nota = document.getElementById("detectiveNota");

    const aciertosTexto = document.getElementById("detectiveAciertos");

    const mensajeFinal = document.getElementById("detectiveMensajeFinal");

    const tituloFinal = document.getElementById("detectiveTituloFinal");

    const opciones = detective.querySelectorAll("[data-respuesta]");

    /* =====================================
       03. ESTADO DE LA ACTIVIDAD
    ====================================== */

    let casoActual = 0;

    let puntuacion = 0;

    let aciertos = 0;

    let respondido = false;

    /* =====================================
       04. INICIAR INVESTIGACIÓN
    ====================================== */

    function iniciarDetective() {
        casoActual = 0;

        puntuacion = 0;

        aciertos = 0;

        respondido = false;

        inicio.hidden = true;

        resultado.hidden = true;

        juego.hidden = false;

        mostrarCaso();
    }

    /* =====================================
       05. MOSTRAR CASO
    ====================================== */

    function mostrarCaso() {
        const caso = casosDetective[casoActual];

        respondido = false;

        titulo.textContent = caso.titulo;

        afirmacion.textContent = caso.afirmacion;

        evidencia.textContent = caso.evidencia;

        contador.textContent = `Caso ${casoActual + 1} de ${casosDetective.length}`;

        puntos.textContent = `${puntuacion} puntos`;

        barra.max = casosDetective.length;

        barra.value = casoActual;

        feedback.textContent = "";

        feedback.classList.remove("es-correcta", "es-incorrecta");

        siguiente.hidden = true;

        opciones.forEach(function (opcion) {
            opcion.disabled = false;

            opcion.classList.remove("lab-correcta", "lab-incorrecta");
        });

        titulo.focus();
    }

    /* =====================================
       06. COMPROBAR RESPUESTA
    ====================================== */

    function comprobarRespuesta(opcion) {
        if (respondido) {
            return;
        }

        respondido = true;

        const caso = casosDetective[casoActual];

        const respuesta = opcion.dataset.respuesta;

        const esCorrecta = respuesta === caso.correcta;

        if (esCorrecta) {
            puntuacion += 20;

            aciertos++;

            feedback.textContent =
                "✅ ¡Investigación correcta! +20 puntos. " + caso.explicacion;

            feedback.classList.add("es-correcta");
        } else {
            feedback.textContent =
                "❌ Revisa tu conclusión. " + caso.explicacion;

            feedback.classList.add("es-incorrecta");

            opcion.classList.add("lab-incorrecta");
        }

        opciones.forEach(function (boton) {
            boton.disabled = true;

            if (boton.dataset.respuesta === caso.correcta) {
                boton.classList.add("lab-correcta");
            }
        });

        puntos.textContent = `${puntuacion} puntos`;

        barra.value = casoActual + 1;

        siguiente.textContent =
            casoActual === casosDetective.length - 1
                ? "Ver resultados →"
                : "Siguiente caso →";

        siguiente.hidden = false;

        feedback.focus();
    }

    /* =====================================
       07. AVANZAR AL SIGUIENTE CASO
    ====================================== */

    function avanzarCaso() {
        if (!respondido) {
            return;
        }

        casoActual++;

        if (casoActual < casosDetective.length) {
            mostrarCaso();
        } else {
            mostrarResultado();
        }
    }

    /* =====================================
       08. MOSTRAR RESULTADOS
    ====================================== */

    function mostrarResultado() {
        juego.hidden = true;

        resultado.hidden = false;

        nota.textContent = puntuacion;
        window.BeyondSentIALab.registrar("pensar", puntuacion);

        aciertosTexto.textContent = `${aciertos} de ${casosDetective.length} casos resueltos correctamente.`;

        if (puntuacion >= 80) {
            tituloFinal.textContent = "¡Detective digital!";

            mensajeFinal.textContent =
                "Excelente trabajo. Has demostrado tu capacidad para analizar evidencias y verificar información.";
        } else {
            tituloFinal.textContent = "¡Sigue investigando!";

            mensajeFinal.textContent =
                "Continúa practicando. Recuerda comparar las afirmaciones con sus evidencias antes de compartir información.";
        }

        tituloFinal.focus();
    }

    /* =====================================
       09. EVENTOS
    ====================================== */

    iniciar.addEventListener("click", iniciarDetective);

    reiniciar.addEventListener("click", iniciarDetective);

    siguiente.addEventListener("click", avanzarCaso);

    opciones.forEach(function (opcion) {
        opcion.addEventListener("click", function () {
            comprobarRespuesta(opcion);
        });
    });
});

/* FIN DE DETECTIVE DE LA IA */

/* =========================================
   EXPERIENCIA 02
   EL DESAFÍO DE LA EMPATÍA
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    const empatia = document.getElementById("actividadLabSentir");

    if (!empatia) {
        return;
    }

    /* =====================================
       01. BANCO DE SITUACIONES
    ====================================== */

    const situacionesEmpatia = [
        {
            titulo: "Situación 01: Una exposición difícil",

            situacion:
                "Una compañera te comenta que siente nervios antes de presentar su proyecto frente al salón. Tiene miedo de equivocarse y ser juzgada.",

            perspectiva:
                "Hablar en público puede generar inseguridad. Una respuesta comprensiva puede ayudar a que la persona se sienta escuchada.",

            opciones: [
                {
                    texto: "Decirle que deje de preocuparse porque no es importante.",

                    explicacion:
                        "Esta respuesta podría minimizar lo que está sintiendo tu compañera.",
                },
                {
                    texto: "Escucharla y preguntarle si necesita ayuda para prepararse.",

                    explicacion:
                        "Esta respuesta reconoce sus emociones, respeta su perspectiva y ofrece apoyo.",
                },
                {
                    texto: "Obligarla a practicar frente a todo el grupo.",

                    explicacion:
                        "Aunque la práctica puede ayudar, imponerla sin su consentimiento podría aumentar su incomodidad.",
                },
            ],

            correcta: 1,
        },

        {
            titulo: "Situación 02: Una idea rechazada",

            situacion:
                "Durante un trabajo grupal, varios compañeros rechazan la propuesta de un estudiante sin escuchar su explicación. Él permanece en silencio durante el resto de la actividad.",

            perspectiva:
                "El silencio puede tener diferentes significados. Conviene preguntar y escuchar antes de asumir cómo se siente otra persona.",

            opciones: [
                {
                    texto: "Ignorar la situación para terminar el trabajo rápidamente.",

                    explicacion:
                        "Ignorar lo sucedido puede dejar al compañero sin una oportunidad para expresar su punto de vista.",
                },
                {
                    texto: "Tomar una decisión por él sin consultarle.",

                    explicacion:
                        "Actuar sin consultar su opinión limita su participación y autonomía.",
                },
                {
                    texto: "Invitarlo a explicar su idea y escucharla respetuosamente.",

                    explicacion:
                        "Permitir que todos expresen sus ideas favorece la participación, la inclusión y la colaboración.",
                },
            ],

            correcta: 2,
        },

        {
            titulo: "Situación 03: Un mensaje malinterpretado",

            situacion:
                "Recibes un mensaje breve de un compañero y piensas que está molesto contigo. Sin embargo, no conoces el contexto en el que escribió el mensaje.",

            perspectiva:
                "En la comunicación digital es fácil interpretar incorrectamente el tono o la intención de otras personas.",

            opciones: [
                {
                    texto: "Preguntarle respetuosamente qué quiso expresar antes de sacar conclusiones.",

                    explicacion:
                        "Solicitar una aclaración permite comprender mejor la situación y prevenir conflictos innecesarios.",
                },
                {
                    texto: "Responder inmediatamente con otro mensaje molesto.",

                    explicacion:
                        "Responder impulsivamente podría aumentar un conflicto basado en una interpretación equivocada.",
                },
                {
                    texto: "Compartir el mensaje con otras personas para criticarlo.",

                    explicacion:
                        "Difundir el mensaje puede afectar la privacidad del compañero y empeorar la convivencia.",
                },
            ],

            correcta: 0,
        },

        {
            titulo: "Situación 04: Una crítica inesperada",

            situacion:
                "Un compañero critica el diseño de tu proyecto escolar. Sientes frustración porque has dedicado mucho esfuerzo a realizarlo.",

            perspectiva:
                "Reconocer nuestras emociones antes de responder puede ayudarnos a expresar nuestro desacuerdo de manera respetuosa.",

            opciones: [
                {
                    texto: "Criticar también el trabajo de tu compañero para defenderte.",

                    explicacion:
                        "Responder con una crítica personal puede transformar una diferencia de opinión en un conflicto.",
                },
                {
                    texto: "Reconocer tu frustración, hacer una pausa y pedirle que explique su opinión con respeto.",

                    explicacion:
                        "Esta respuesta favorece la autorregulación emocional, el diálogo y la posibilidad de mejorar el proyecto.",
                },
                {
                    texto: "Aceptar todas sus críticas aunque no estés de acuerdo.",

                    explicacion:
                        "La empatía no exige renunciar a tus propias opiniones. Es posible expresar desacuerdos de forma respetuosa.",
                },
            ],

            correcta: 1,
        },

        {
            titulo: "Situación 05: Tecnología y relaciones humanas",

            situacion:
                "Un amigo está pasando por un momento difícil y te comenta que solo conversa con una inteligencia artificial porque piensa que nadie más lo escucha.",

            perspectiva:
                "La tecnología puede ofrecer apoyo informativo, pero las relaciones humanas y las redes de apoyo también son importantes.",

            opciones: [
                {
                    texto: "Decirle que sus sentimientos no tienen importancia.",

                    explicacion:
                        "Minimizar sus emociones puede dificultar que se sienta comprendido.",
                },
                {
                    texto: "Asegurarle que la inteligencia artificial puede reemplazar todas sus relaciones personales.",

                    explicacion:
                        "La tecnología no debe presentarse como sustituto de las relaciones humanas ni de las redes de apoyo.",
                },
                {
                    texto: "Escucharlo sin juzgarlo y animarlo a conversar también con personas de confianza.",

                    explicacion:
                        "Escuchar con respeto y favorecer el contacto con personas de confianza ayuda a fortalecer las relaciones humanas.",
                },
            ],

            correcta: 2,
        },
    ];

    /* =====================================
       02. ELEMENTOS DEL DOM
    ====================================== */

    const inicio = document.getElementById("empatiaInicio");

    const juego = document.getElementById("empatiaJuego");

    const resultado = document.getElementById("empatiaResultado");

    const iniciar = document.getElementById("empatiaIniciar");

    const siguiente = document.getElementById("empatiaSiguiente");

    const reiniciar = document.getElementById("empatiaReiniciar");

    const contador = document.getElementById("empatiaContador");

    const puntos = document.getElementById("empatiaPuntos");

    const barra = document.getElementById("empatiaBarra");

    const titulo = document.getElementById("empatiaTitulo");

    const situacion = document.getElementById("empatiaSituacion");

    const perspectiva = document.getElementById("empatiaPerspectiva");

    const opciones = document.getElementById("empatiaOpciones");

    const feedback = document.getElementById("empatiaFeedback");

    const nota = document.getElementById("empatiaNota");

    const aciertosTexto = document.getElementById("empatiaAciertos");

    const tituloFinal = document.getElementById("empatiaTituloFinal");

    const mensajeFinal = document.getElementById("empatiaMensajeFinal");

    /* =====================================
       03. ESTADO DE LA ACTIVIDAD
    ====================================== */

    let situacionActual = 0;

    let puntuacion = 0;

    let aciertos = 0;

    let respondido = false;

    /* =====================================
       04. INICIAR DESAFÍO
    ====================================== */

    function iniciarEmpatia() {
        situacionActual = 0;

        puntuacion = 0;

        aciertos = 0;

        respondido = false;

        inicio.hidden = true;

        resultado.hidden = true;

        juego.hidden = false;

        mostrarSituacion();
    }

    /* =====================================
       05. MOSTRAR SITUACIÓN
    ====================================== */

    function mostrarSituacion() {
        const caso = situacionesEmpatia[situacionActual];

        respondido = false;

        titulo.textContent = caso.titulo;

        situacion.textContent = caso.situacion;

        perspectiva.textContent = caso.perspectiva;

        contador.textContent = `Situación ${situacionActual + 1} de ${situacionesEmpatia.length}`;

        puntos.textContent = `${puntuacion} puntos`;

        barra.max = situacionesEmpatia.length;

        barra.value = situacionActual;

        opciones.replaceChildren();

        feedback.textContent = "";

        feedback.classList.remove("es-correcta", "es-incorrecta");

        siguiente.hidden = true;

        /* CREAR LAS OPCIONES DINÁMICAMENTE */

        caso.opciones.forEach(function (opcion, indice) {
            const boton = document.createElement("button");

            boton.type = "button";

            boton.className = "lab-opcion";

            boton.dataset.indice = indice;

            boton.textContent =
                String.fromCharCode(65 + indice) + ". " + opcion.texto;

            boton.addEventListener("click", function () {
                comprobarRespuesta(indice, boton);
            });

            opciones.appendChild(boton);
        });

        titulo.focus();
    }

    /* =====================================
       06. COMPROBAR RESPUESTA
    ====================================== */

    function comprobarRespuesta(indice, boton) {
        if (respondido) {
            return;
        }

        respondido = true;

        const caso = situacionesEmpatia[situacionActual];

        const esCorrecta = indice === caso.correcta;

        if (esCorrecta) {
            puntuacion += 20;

            aciertos++;

            feedback.textContent =
                "✅ ¡Respuesta empática! +20 puntos. " +
                caso.opciones[indice].explicacion;

            feedback.classList.add("es-correcta");
        } else {
            feedback.textContent =
                "💭 Reflexiona sobre tu elección. " +
                caso.opciones[indice].explicacion +
                " Una alternativa más adecuada sería: " +
                caso.opciones[caso.correcta].texto;

            feedback.classList.add("es-incorrecta");

            boton.classList.add("lab-incorrecta");
        }

        const botones = opciones.querySelectorAll("button");

        botones.forEach(function (opcion) {
            opcion.disabled = true;

            if (Number(opcion.dataset.indice) === caso.correcta) {
                opcion.classList.add("lab-correcta");
            }
        });

        puntos.textContent = `${puntuacion} puntos`;

        barra.value = situacionActual + 1;

        siguiente.textContent =
            situacionActual === situacionesEmpatia.length - 1
                ? "Ver resultados →"
                : "Siguiente situación →";

        siguiente.hidden = false;

        feedback.focus();
    }

    /* =====================================
       07. AVANZAR SITUACIÓN
    ====================================== */

    function avanzarSituacion() {
        if (!respondido) {
            return;
        }

        situacionActual++;

        if (situacionActual < situacionesEmpatia.length) {
            mostrarSituacion();
        } else {
            mostrarResultado();
        }
    }

    /* =====================================
       08. RESULTADOS FINALES
    ====================================== */

    function mostrarResultado() {
        juego.hidden = true;

        resultado.hidden = false;

        nota.textContent = puntuacion;
        window.BeyondSentIALab.registrar("sentir", puntuacion);

        aciertosTexto.textContent = `${aciertos} de ${situacionesEmpatia.length} situaciones resueltas adecuadamente.`;

        if (puntuacion >= 80) {
            tituloFinal.textContent = "¡Excelente reflexión!";

            mensajeFinal.textContent =
                "Has identificado respuestas que favorecen la empatía, la comprensión y la convivencia respetuosa.";
        } else {
            tituloFinal.textContent = "¡Continúa fortaleciendo tu aprendizaje!";

            mensajeFinal.textContent =
                "Reflexiona sobre las consecuencias de tus respuestas. Cada situación es una oportunidad para aprender a escuchar y comprender mejor a los demás.";
        }

        tituloFinal.focus();
    }

    /* =====================================
       09. EVENTOS
    ====================================== */

    iniciar.addEventListener("click", iniciarEmpatia);

    reiniciar.addEventListener("click", iniciarEmpatia);

    siguiente.addEventListener("click", avanzarSituacion);
});

/* FIN DEL DESAFÍO DE LA EMPATÍA */

/* =========================================
   EXPERIENCIA 03 - DESAFÍO CREATIVO
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    const editor = document.getElementById("actividadLabCrear");

    if (!editor) {
        return;
    }

    /* =====================================
       01. CONFIGURACIÓN DEL SIMULADOR
    ====================================== */

    const mensajes = {
        pensar: "Piensa antes de compartir",

        humanidad: "Tecnología con humanidad",

        responsabilidad: "Crea con responsabilidad",

        incorrecto: "La IA nunca se equivoca",
    };

    const paletas = {
        violeta: {
            fondo: "#1e1b4b",

            texto: "#f5f3ff",

            acento: "#c4b5fd",
        },

        cian: {
            fondo: "#083344",

            texto: "#ecfeff",

            acento: "#67e8f9",
        },

        verde: {
            fondo: "#064e3b",

            texto: "#ecfdf5",

            acento: "#6ee7b7",
        },

        gris: {
            fondo: "#cbd5e1",

            texto: "#94a3b8",

            acento: "#94a3b8",
        },
    };

    const iconos = {
        cerebro: "🧠",

        corazon: "❤️",

        idea: "💡",

        escudo: "🛡️",

        pizza: "🍕",
    };

    /* =====================================
       02. ELEMENTOS DEL DOM
    ====================================== */

    const mensaje = document.getElementById("crearMensaje");

    const paleta = document.getElementById("crearPaleta");

    const composicion = document.getElementById("crearComposicion");

    const icono = document.getElementById("crearIcono");

    const credito = document.getElementById("crearCredito");

    const muestras = document.getElementById("crearMuestras");

    const afiche = document.getElementById("crearAfiche");

    const aficheTitulo = document.getElementById("crearAficheTitulo");

    const aficheIcono = document.getElementById("crearAficheIcono");

    const aficheCredito = document.getElementById("crearAficheCredito");

    const evaluar = document.getElementById("crearEvaluar");

    const reiniciar = document.getElementById("crearReiniciar");

    const resultado = document.getElementById("crearResultado");

    const nota = document.getElementById("crearNota");

    const tituloResultado = document.getElementById("crearTituloResultado");

    const mensajeResultado = document.getElementById("crearMensajeResultado");

    const criterios = document.getElementById("crearCriterios");

    const campos = [mensaje, paleta, composicion, icono, credito];

    /* =====================================
       03. ACTUALIZAR EL AFICHE
    ====================================== */

    function actualizarDiseno() {
        /* MENSAJE PRINCIPAL */

        aficheTitulo.textContent = mensajes[mensaje.value] || "Tu mensaje aquí";

        /* PALETA CROMÁTICA */

        const colores = paletas[paleta.value] || paletas.violeta;

        afiche.style.setProperty(
            "--afiche-fondo",

            colores.fondo,
        );

        afiche.style.setProperty(
            "--afiche-texto",

            colores.texto,
        );

        afiche.style.setProperty(
            "--afiche-acento",

            colores.acento,
        );

        /* MUESTRAS DE COLOR */

        muestras.replaceChildren();

        Object.values(colores).forEach(function (color) {
            const muestra = document.createElement("span");

            muestra.className = "lab-muestra";

            muestra.style.backgroundColor = color;

            muestra.title = color;

            muestras.appendChild(muestra);
        });

        /* COMPOSICIÓN */

        afiche.classList.remove(
            "centrada",

            "editorial",

            "saturada",
        );

        if (composicion.value) {
            afiche.classList.add(composicion.value);
        }

        /* ELEMENTO GRÁFICO */

        aficheIcono.textContent = iconos[icono.value] || "🎨";

        /* RECONOCIMIENTO DE AUTORÍA */

        if (credito.value === "transparente") {
            aficheCredito.textContent = "Propuesta elaborada con apoyo de IA.";
        } else if (credito.value === "ocultar") {
            aficheCredito.textContent = "Diseño de autoría propia.";
        } else {
            aficheCredito.textContent = "Autoría por definir.";
        }

        /* HABILITAR EVALUACIÓN */

        evaluar.disabled = !campos.every(function (campo) {
            return campo.value !== "";
        });

        /* OCULTAR RESULTADOS ANTERIORES
           CUANDO EL DISEÑO SE MODIFICA */

        resultado.hidden = true;
    }

    /* =====================================
       04. EVALUAR LA PROPUESTA
    ====================================== */

    function evaluarDiseno() {
        if (evaluar.disabled) {
            return;
        }

        const evaluacion = [
            {
                nombre: "Pertinencia del mensaje",

                correcto: mensaje.value !== "incorrecto",

                positivo:
                    "El mensaje promueve una actitud crítica y responsable frente a la inteligencia artificial.",

                negativo:
                    "La inteligencia artificial puede cometer errores. Selecciona un mensaje que promueva la verificación o el uso responsable.",
            },

            {
                nombre: "Contraste y legibilidad",

                correcto: paleta.value !== "gris",

                positivo:
                    "La combinación cromática seleccionada ofrece un buen contraste entre el fondo y los textos.",

                negativo:
                    "Los tonos grises seleccionados presentan poco contraste, lo que dificulta la lectura del mensaje.",
            },

            {
                nombre: "Composición visual",

                correcto: composicion.value !== "saturada",

                positivo:
                    "La composición presenta una organización clara y permite distinguir el mensaje principal.",

                negativo:
                    "La saturación de elementos y la falta de jerarquía dificultan identificar la información más importante.",
            },

            {
                nombre: "Pertinencia del elemento gráfico",

                correcto: icono.value !== "pizza",

                positivo:
                    "El elemento seleccionado está relacionado con los conceptos educativos de BeyondSentIA.",

                negativo:
                    "El elemento gráfico no guarda una relación clara con el propósito educativo del afiche.",
            },

            {
                nombre: "Transparencia y autoría",

                correcto: credito.value === "transparente",

                positivo:
                    "Reconocer el apoyo de la inteligencia artificial favorece la transparencia y la honestidad académica.",

                negativo:
                    "En esta simulación se utilizó IA como apoyo. Es importante reconocerlo en lugar de ocultarlo.",
            },
        ];

        let puntuacion = 0;

        criterios.replaceChildren();

        evaluacion.forEach(function (criterio) {
            if (criterio.correcto) {
                puntuacion += 20;
            }

            const tarjeta = document.createElement("article");

            tarjeta.className =
                "lab-criterio " +
                (criterio.correcto ? "aprobado" : "por-mejorar");

            const encabezado = document.createElement("strong");

            encabezado.textContent =
                (criterio.correcto ? "✅ " : "⚠️ ") +
                criterio.nombre +
                " — " +
                (criterio.correcto ? "20/20 puntos" : "0/20 puntos");

            const explicacion = document.createElement("p");

            explicacion.textContent = criterio.correcto
                ? criterio.positivo
                : criterio.negativo;

            tarjeta.append(
                encabezado,

                explicacion,
            );

            criterios.appendChild(tarjeta);
        });

        /* MOSTRAR CALIFICACIÓN */

        nota.textContent = puntuacion;
        window.BeyondSentIALab.registrar("crear", puntuacion);

        evaluar.disabled = true;

        if (puntuacion === 100) {
            tituloResultado.textContent = "¡Excelente propuesta creativa!";

            mensajeResultado.textContent =
                "Tu diseño cumple los cinco criterios educativos, visuales y éticos de este desafío.";
        } else if (puntuacion >= 80) {
            tituloResultado.textContent = "¡Muy buen trabajo!";

            mensajeResultado.textContent =
                "Tu propuesta cumple la meta de aprendizaje. Revisa la retroalimentación para continuar mejorándola.";
        } else {
            tituloResultado.textContent =
                "¡Sigue desarrollando tu creatividad!";

            mensajeResultado.textContent =
                "Revisa los criterios señalados, modifica tu propuesta y vuelve a evaluarla.";
        }

        resultado.hidden = false;

        tituloResultado.focus();
    }

    /* =====================================
       05. REINICIAR EL SIMULADOR
    ====================================== */

    function reiniciarDiseno() {
        campos.forEach(function (campo) {
            campo.value = "";
        });

        criterios.replaceChildren();

        nota.textContent = "0";

        actualizarDiseno();

        mensaje.focus();
    }

    /* =====================================
       06. EVENTOS
    ====================================== */

    campos.forEach(function (campo) {
        campo.addEventListener(
            "change",

            actualizarDiseno,
        );
    });

    evaluar.addEventListener(
        "click",

        evaluarDiseno,
    );

    reiniciar.addEventListener(
        "click",

        reiniciarDiseno,
    );

    /* INICIALIZAR VISTA PREVIA */

    actualizarDiseno();
});

/* FIN DEL DESAFÍO CREATIVO */

/* =========================================
   EXPERIENCIA 04 - DECISIONES INTELIGENTES
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    const actividad = document.getElementById("actividadLabConectar");

    if (!actividad) {
        return;
    }

    /* =====================================
       01. BANCO DE DILEMAS ÉTICOS
    ====================================== */

    const dilemas = [
        /* DILEMA 01 - PRIVACIDAD */

        {
            titulo: "Dilema 01: Privacidad en riesgo",

            situacion:
                "Debes utilizar inteligencia artificial para organizar una actividad escolar. El documento contiene nombres, fotografías y datos personales de tus compañeros.",

            principio:
                "Protección de la privacidad y uso responsable de la información personal.",

            opciones: [
                {
                    texto: "Subir el documento completo sin consultar a nadie.",

                    puntos: 0,

                    consecuencia:
                        "Podrías exponer información personal de tus compañeros sin su autorización.",
                },

                {
                    texto: "Utilizar únicamente información necesaria, sin datos identificables, siguiendo las normas del centro educativo.",

                    puntos: 20,

                    consecuencia:
                        "Proteges la privacidad de tus compañeros y aprovechas la tecnología de manera responsable.",
                },

                {
                    texto: "Consultar al docente antes de comenzar, pero sin definir todavía cómo protegerás los datos.",

                    puntos: 10,

                    consecuencia:
                        "Consultar es un buen comienzo. También debes establecer medidas concretas para evitar compartir información personal.",
                },
            ],
        },

        /* DILEMA 02 - HONESTIDAD ACADÉMICA */

        {
            titulo: "Dilema 02: Un trabajo demasiado perfecto",

            situacion:
                "Tienes poco tiempo para entregar una investigación. Una herramienta de IA puede generar el trabajo completo en pocos segundos.",

            principio:
                "Honestidad académica, aprendizaje autónomo y transparencia.",

            opciones: [
                {
                    texto: "Revisar y corregir el texto generado, pero sin comprobar las normas sobre el uso de IA.",

                    puntos: 10,

                    consecuencia:
                        "Revisar el contenido es positivo, pero también debes respetar las instrucciones del docente y reconocer el apoyo recibido cuando corresponda.",
                },

                {
                    texto: "Entregar el contenido generado como si fuera completamente propio.",

                    puntos: 0,

                    consecuencia:
                        "Esta decisión puede incumplir las normas de honestidad académica y reducir tu oportunidad de aprender.",
                },

                {
                    texto: "Utilizar la IA para organizar ideas, investigar, elaborar mi propio trabajo y reconocer su apoyo según las instrucciones del docente.",

                    puntos: 20,

                    consecuencia:
                        "Aprovechas la tecnología como apoyo sin sustituir tu aprendizaje ni tu responsabilidad académica.",
                },
            ],
        },

        /* DILEMA 03 - RESPETO DIGITAL */

        {
            titulo: "Dilema 03: Una imagen que puede hacer daño",

            situacion:
                "Un compañero genera con IA una imagen falsa y humillante de otro estudiante. Te pide que la compartas en el grupo del salón.",

            principio: "Respeto, consentimiento y prevención del daño digital.",

            opciones: [
                {
                    texto: "No compartir la imagen, explicar por qué puede causar daño y buscar apoyo de un adulto de confianza si la situación continúa.",

                    puntos: 20,

                    consecuencia:
                        "Evitas contribuir a la difusión del contenido y promueves una convivencia digital respetuosa.",
                },

                {
                    texto: "Compartirla porque los demás consideran que es una broma.",

                    puntos: 0,

                    consecuencia:
                        "Difundir contenido humillante puede afectar la dignidad, la privacidad y las relaciones de la persona involucrada.",
                },

                {
                    texto: "No compartirla, pero ignorar completamente la situación.",

                    puntos: 10,

                    consecuencia:
                        "Evitas participar directamente en la difusión. Sin embargo, buscar apoyo adecuado también puede ayudar a prevenir que el daño continúe.",
                },
            ],
        },

        /* DILEMA 04 - SESGOS */

        {
            titulo: "Dilema 04: Una recomendación injusta",

            situacion:
                "Una inteligencia artificial recomienda excluir a determinados estudiantes de una actividad basándose en estereotipos, sin evaluar sus capacidades individuales.",

            principio:
                "Equidad, inclusión y reconocimiento de sesgos algorítmicos.",

            opciones: [
                {
                    texto: "Aceptar la recomendación porque la inteligencia artificial siempre es objetiva.",

                    puntos: 0,

                    consecuencia:
                        "Las herramientas de inteligencia artificial pueden reproducir sesgos. Aceptar sus resultados sin revisión puede generar decisiones injustas.",
                },

                {
                    texto: "Cuestionar la recomendación y utilizar criterios inclusivos que valoren las capacidades de cada estudiante.",

                    puntos: 20,

                    consecuencia:
                        "Reconoces las limitaciones de la tecnología y contribuyes a una participación más justa e inclusiva.",
                },

                {
                    texto: "Solicitar otra recomendación a la IA sin revisar los criterios originales.",

                    puntos: 10,

                    consecuencia:
                        "Buscar otra alternativa puede ayudar, pero no garantiza eliminar los sesgos si los criterios siguen siendo inadecuados.",
                },
            ],
        },

        /* DILEMA 05 - EQUILIBRIO HUMANO */

        {
            titulo: "Dilema 05: La decisión del equipo",

            situacion:
                "Tu equipo debe crear una campaña educativa. Algunos compañeros quieren que la IA tome todas las decisiones sobre el contenido, los colores y los mensajes, sin discutir las necesidades del público.",

            principio: "Creatividad humana, empatía y supervisión responsable.",

            opciones: [
                {
                    texto: "Aceptar todas las decisiones de la IA para finalizar rápidamente.",

                    puntos: 0,

                    consecuencia:
                        "Delegar todas las decisiones puede reducir la participación del equipo y generar una propuesta que no responda a las necesidades reales del público.",
                },

                {
                    texto: "Utilizar las sugerencias de IA y revisar únicamente los colores del diseño.",

                    puntos: 10,

                    consecuencia:
                        "Revisar los colores es útil, pero la responsabilidad también incluye evaluar el mensaje, la claridad, el contexto y las necesidades del público.",
                },

                {
                    texto: "Escuchar las ideas del equipo, utilizar la IA como apoyo y evaluar colectivamente el contenido y el diseño.",

                    puntos: 20,

                    consecuencia:
                        "Integras pensamiento crítico, creatividad, empatía y tecnología para desarrollar una propuesta responsable y significativa.",
                },
            ],
        },
    ];

    /* =====================================
       02. ELEMENTOS DEL DOM
    ====================================== */

    const inicio = document.getElementById("decisionesInicio");

    const juego = document.getElementById("decisionesJuego");

    const resultado = document.getElementById("decisionesResultado");

    const iniciar = document.getElementById("decisionesIniciar");

    const siguiente = document.getElementById("decisionesSiguiente");

    const reiniciar = document.getElementById("decisionesReiniciar");

    const contador = document.getElementById("decisionesContador");

    const puntos = document.getElementById("decisionesPuntos");

    const barra = document.getElementById("decisionesBarra");

    const titulo = document.getElementById("decisionesTitulo");

    const situacion = document.getElementById("decisionesSituacion");

    const principio = document.getElementById("decisionesPrincipio");

    const opciones = document.getElementById("decisionesOpciones");

    const feedback = document.getElementById("decisionesFeedback");

    const nota = document.getElementById("decisionesNota");

    const tituloFinal = document.getElementById("decisionesTituloFinal");

    const mensajeFinal = document.getElementById("decisionesMensajeFinal");

    const resumen = document.getElementById("decisionesResumen");

    /* =====================================
       03. ESTADO DE LA EXPERIENCIA
    ====================================== */

    let dilemaActual = 0;

    let puntuacion = 0;

    let respondido = false;

    let historial = [];

    /* =====================================
       04. INICIAR EXPERIENCIA
    ====================================== */

    function iniciarDecisiones() {
        dilemaActual = 0;

        puntuacion = 0;

        respondido = false;

        historial = [];

        resumen.replaceChildren();

        inicio.hidden = true;

        resultado.hidden = true;

        juego.hidden = false;

        mostrarDilema();
    }

    /* =====================================
       05. MOSTRAR DILEMA
    ====================================== */

    function mostrarDilema() {
        const dilema = dilemas[dilemaActual];

        respondido = false;

        titulo.textContent = dilema.titulo;

        situacion.textContent = dilema.situacion;

        principio.textContent = dilema.principio;

        contador.textContent = `Dilema ${dilemaActual + 1} de ${dilemas.length}`;

        puntos.textContent = `${puntuacion} puntos`;

        barra.max = dilemas.length;

        barra.value = dilemaActual;

        opciones.replaceChildren();

        feedback.replaceChildren();

        feedback.classList.remove(
            "es-correcta",

            "es-parcial",

            "es-incorrecta",
        );

        siguiente.hidden = true;

        /* GENERAR LAS ALTERNATIVAS */

        dilema.opciones.forEach(function (opcion, indice) {
            const boton = document.createElement("button");

            boton.type = "button";

            boton.className = "lab-opcion";

            boton.dataset.indice = indice;

            boton.textContent =
                String.fromCharCode(65 + indice) + ". " + opcion.texto;

            boton.addEventListener("click", function () {
                registrarDecision(indice, boton);
            });

            opciones.appendChild(boton);
        });

        titulo.focus();
    }

    /* =====================================
       06. REGISTRAR DECISIÓN
    ====================================== */

    function registrarDecision(indice, boton) {
        if (respondido) {
            return;
        }

        respondido = true;

        const dilema = dilemas[dilemaActual];

        const decision = dilema.opciones[indice];

        puntuacion += decision.puntos;

        /* CLASIFICAR LA DECISIÓN */

        let estado;

        if (decision.puntos === 20) {
            estado = "Decisión responsable";

            feedback.classList.add("es-correcta");

            boton.classList.add("lab-correcta");
        } else if (decision.puntos === 10) {
            estado = "Decisión por mejorar";

            feedback.classList.add("es-parcial");

            boton.classList.add("lab-parcial");
        } else {
            estado = "Decisión poco responsable";

            feedback.classList.add("es-incorrecta");

            boton.classList.add("lab-incorrecta");
        }

        /* RETROALIMENTACIÓN */

        const encabezadoFeedback = document.createElement("strong");

        encabezadoFeedback.textContent =
            estado + " — +" + decision.puntos + " puntos";

        const consecuenciaFeedback = document.createElement("p");

        consecuenciaFeedback.textContent = decision.consecuencia;

        feedback.append(
            encabezadoFeedback,

            consecuenciaFeedback,
        );

        /* GUARDAR DECISIÓN DE LA SESIÓN */

        historial.push({
            titulo: dilema.titulo,

            decision: decision.texto,

            puntos: decision.puntos,

            consecuencia: decision.consecuencia,

            estado: estado,
        });

        /* DESHABILITAR ALTERNATIVAS */

        opciones.querySelectorAll("button").forEach(function (opcion) {
            opcion.disabled = true;

            const indiceOpcion = Number(opcion.dataset.indice);

            if (dilema.opciones[indiceOpcion].puntos === 20) {
                opcion.classList.add("lab-correcta");
            }
        });

        puntos.textContent = `${puntuacion} puntos`;

        barra.value = dilemaActual + 1;

        siguiente.textContent =
            dilemaActual === dilemas.length - 1
                ? "Ver resultados →"
                : "Siguiente dilema →";

        siguiente.hidden = false;

        feedback.focus();
    }

    /* =====================================
       07. AVANZAR AL SIGUIENTE DILEMA
    ====================================== */

    function avanzarDilema() {
        if (!respondido) {
            return;
        }

        dilemaActual++;

        if (dilemaActual < dilemas.length) {
            mostrarDilema();
        } else {
            mostrarResultado();
        }
    }

    /* =====================================
       08. MOSTRAR RESULTADOS
    ====================================== */

    function mostrarResultado() {
        juego.hidden = true;

        resultado.hidden = false;

        nota.textContent = puntuacion;
        window.BeyondSentIALab.registrar("conectar", puntuacion);

        resumen.replaceChildren();

        if (puntuacion === 100) {
            tituloFinal.textContent = "¡Ciudadanía digital responsable!";

            mensajeFinal.textContent =
                "Has seleccionado las decisiones más adecuadas según los principios éticos de los cinco dilemas.";
        } else if (puntuacion >= 80) {
            tituloFinal.textContent = "¡Muy buenas decisiones!";

            mensajeFinal.textContent =
                "Has alcanzado la meta de aprendizaje. Revisa las consecuencias de tus elecciones para seguir mejorando.";
        } else {
            tituloFinal.textContent = "¡Continúa reflexionando!";

            mensajeFinal.textContent =
                "Considera cómo tus decisiones pueden afectar a otras personas y vuelve a practicar.";
        }

        /* CONSTRUIR RESUMEN INDIVIDUAL */

        historial.forEach(function (registro) {
            const tarjeta = document.createElement("article");

            tarjeta.className = "lab-criterio";

            if (registro.puntos === 20) {
                tarjeta.classList.add("aprobado");
            } else if (registro.puntos === 10) {
                tarjeta.classList.add("por-mejorar");
            } else {
                tarjeta.classList.add("no-aprobado");
            }

            const encabezado = document.createElement("strong");

            encabezado.textContent =
                registro.titulo + " — " + registro.puntos + "/20 puntos";

            const eleccion = document.createElement("p");

            eleccion.textContent = "Tu decisión: " + registro.decision;

            const consecuencia = document.createElement("p");

            consecuencia.textContent = "Consecuencia: " + registro.consecuencia;

            tarjeta.append(
                encabezado,

                eleccion,

                consecuencia,
            );

            resumen.appendChild(tarjeta);
        });

        tituloFinal.focus();
    }

    /* =====================================
       09. EVENTOS
    ====================================== */

    iniciar.addEventListener(
        "click",

        iniciarDecisiones,
    );

    reiniciar.addEventListener(
        "click",

        iniciarDecisiones,
    );

    siguiente.addEventListener(
        "click",

        avanzarDilema,
    );
});

/* FIN DE DECISIONES INTELIGENTES */
