/* =========================================
   BEYONDSENTIA
   EVALUACIÓN FINAL INTEGRADORA
   Banco de 20 preguntas
========================================= */

const preguntasEvaluacion = [
    /* =====================================
       MÓDULO 01 - PENSAR
       5 preguntas / 25 puntos
    ====================================== */

    /* PREGUNTA P01 */

    {
        id: "P01",

        modulo: "pensar",

        pregunta:
            "Un estudiante utiliza una herramienta de inteligencia artificial para resumir un texto. ¿Qué característica de la IA permite realizar esta actividad?",

        opciones: [
            "La capacidad de experimentar emociones humanas.",
            "El procesamiento de información y el reconocimiento de patrones.",
            "La capacidad de comprender cualquier situación sin información previa.",
            "La producción de respuestas que siempre son verdaderas.",
        ],

        correcta: 1,

        explicacion:
            "Los sistemas de inteligencia artificial pueden procesar información y reconocer patrones para generar resultados, como resúmenes o clasificaciones.",
    },

    /* PREGUNTA P02 */

    {
        id: "P02",

        modulo: "pensar",

        pregunta:
            "Una herramienta de IA proporciona una fecha histórica diferente a la que aparece en un libro académico. ¿Qué debería hacer el estudiante?",

        opciones: [
            "Aceptar automáticamente la respuesta de la IA.",
            "Descartar el libro sin revisar su contenido.",
            "Elegir la fecha que aparezca primero.",
            "Contrastar ambas respuestas con fuentes confiables antes de decidir.",
        ],

        correcta: 3,

        explicacion:
            "El pensamiento crítico implica comparar fuentes, revisar evidencias y reconocer que una herramienta de IA puede generar información incorrecta.",
    },

    /* PREGUNTA P03 */

    {
        id: "P03",

        modulo: "pensar",

        pregunta:
            "¿Por qué una inteligencia artificial generativa puede elaborar una respuesta convincente que contiene información incorrecta?",

        opciones: [
            "Porque genera respuestas a partir de patrones que no garantizan la veracidad de cada afirmación.",
            "Porque todas sus respuestas se revisan previamente por expertos.",
            "Porque tiene acceso garantizado a todas las fuentes oficiales.",
            "Porque nunca puede procesar información escrita.",
        ],

        correcta: 0,

        explicacion:
            "Una respuesta generada mediante IA puede parecer coherente y contener errores. La fluidez del lenguaje no garantiza la exactitud de la información.",
    },

    /* PREGUNTA P04 */

    {
        id: "P04",

        modulo: "pensar",

        pregunta:
            "Un sistema de IA fue entrenado utilizando ejemplos que representan principalmente a un solo grupo de personas. ¿Qué problema podría presentar?",

        opciones: [
            "Eliminar automáticamente todas las diferencias sociales.",
            "Generar resultados perfectamente equitativos en todas las situaciones.",
            "Producir resultados sesgados debido a una representación insuficiente de otros grupos.",
            "Desarrollar automáticamente inteligencia emocional humana.",
        ],

        correcta: 2,

        explicacion:
            "Los datos poco representativos pueden contribuir a que un sistema genere resultados sesgados o menos adecuados para determinados grupos.",
    },

    /* PREGUNTA P05 */

    {
        id: "P05",

        modulo: "pensar",

        pregunta:
            "¿Cuál de las siguientes estrategias demuestra un uso autónomo y crítico de la inteligencia artificial durante el aprendizaje?",

        opciones: [
            "Copiar una respuesta sin analizarla.",
            "Utilizar la IA como apoyo, verificar la información y elaborar una conclusión propia.",
            "Consultar únicamente una herramienta para resolver cualquier duda.",
            "Aceptar las recomendaciones generadas sin considerar el contexto.",
        ],

        correcta: 1,

        explicacion:
            "El aprendizaje autónomo exige que el estudiante participe activamente, analice la información y construya sus propias conclusiones.",
    },

    /* =====================================
       MÓDULO 02 - SENTIR
       5 preguntas / 25 puntos
    ====================================== */

    /* PREGUNTA S01 */

    {
        id: "S01",

        modulo: "sentir",

        pregunta:
            "Antes de realizar una exposición, una estudiante reconoce que siente nervios y comprende por qué está experimentando esa emoción. ¿Qué habilidad está aplicando?",

        opciones: [
            "Automatización de tareas.",
            "Memorización de información.",
            "Autoconocimiento emocional.",
            "Procesamiento de datos.",
        ],

        correcta: 2,

        explicacion:
            "El autoconocimiento emocional permite reconocer las propias emociones y reflexionar sobre las situaciones que influyen en ellas.",
    },

    /* PREGUNTA S02 */

    {
        id: "S02",

        modulo: "sentir",

        pregunta:
            "Durante un desacuerdo, un estudiante siente frustración, hace una pausa y expresa su opinión respetuosamente. ¿Qué capacidad demuestra?",

        opciones: [
            "Autorregulación emocional.",
            "Dependencia tecnológica.",
            "Supresión obligatoria de todas las emociones.",
            "Procesamiento automático de información.",
        ],

        correcta: 0,

        explicacion:
            "La autorregulación emocional implica manejar las reacciones y expresar las emociones de manera adecuada al contexto, sin necesidad de negarlas.",
    },

    /* PREGUNTA S03 */

    {
        id: "S03",

        modulo: "sentir",

        pregunta:
            "Un compañero obtiene una calificación baja y se muestra desanimado. ¿Cuál sería una respuesta que favorece la empatía?",

        opciones: [
            "Comparar su resultado con el de otros estudiantes.",
            "Asegurarle que no tiene motivos para sentirse así.",
            "Tomar decisiones por él sin consultar su opinión.",
            "Escucharlo, reconocer su experiencia y ofrecer apoyo si lo desea.",
        ],

        correcta: 3,

        explicacion:
            "La empatía implica intentar comprender la perspectiva de otras personas, escuchar respetuosamente y reconocer sus necesidades sin imponer soluciones.",
    },

    /* PREGUNTA S04 */

    {
        id: "S04",

        modulo: "sentir",

        pregunta:
            "¿Cuál es una diferencia entre mostrar una respuesta empática generada por IA y experimentar empatía humana?",

        opciones: [
            "Ambas experiencias son necesariamente idénticas.",
            "La IA puede producir expresiones de apoyo, pero eso no demuestra que experimente emociones humanas.",
            "Los seres humanos no necesitan comprender el contexto emocional.",
            "La IA posee automáticamente todas las habilidades sociales humanas.",
        ],

        correcta: 1,

        explicacion:
            "Una respuesta lingüística que expresa comprensión no demuestra por sí misma una experiencia emocional. Las relaciones humanas involucran perspectivas, vivencias y vínculos personales.",
    },

    /* PREGUNTA S05 */

    {
        id: "S05",

        modulo: "sentir",

        pregunta:
            "En un trabajo colaborativo, dos estudiantes tienen opiniones diferentes sobre el resultado final. ¿Qué estrategia favorece una convivencia respetuosa?",

        opciones: [
            "Imponer la opinión de quien tiene mayor experiencia.",
            "Evitar que uno de ellos participe.",
            "Escuchar ambas perspectivas y buscar una solución mediante el diálogo.",
            "Pedir a una IA que decida sin consultar a los integrantes.",
        ],

        correcta: 2,

        explicacion:
            "La escucha activa y el diálogo permiten comprender diferentes perspectivas y colaborar en la resolución respetuosa de conflictos.",
    },

    /* =====================================
       MÓDULO 03 - CREAR
       5 preguntas / 25 puntos
    ====================================== */

    /* PREGUNTA C01 */

    {
        id: "C01",

        modulo: "crear",

        pregunta:
            "Un equipo diseña una campaña educativa sobre responsabilidad digital. ¿Qué acción demuestra creatividad orientada a un propósito?",

        opciones: [
            "Copiar un diseño existente sin considerar al público.",
            "Utilizar todos los elementos gráficos disponibles.",
            "Seleccionar colores únicamente porque están de moda.",
            "Desarrollar una propuesta original que comunique eficazmente el mensaje al público objetivo.",
        ],

        correcta: 3,

        explicacion:
            "La creatividad aplicada integra originalidad y pertinencia. Una propuesta creativa debe responder a una necesidad o propósito comunicativo.",
    },

    /* PREGUNTA C02 */

    {
        id: "C02",

        modulo: "crear",

        pregunta:
            "Un afiche presenta texto gris claro sobre un fondo gris de tonalidad similar. ¿Qué aspecto del diseño necesita mejorarse principalmente?",

        opciones: [
            "La cantidad de imágenes.",
            "El contraste y la legibilidad.",
            "La extensión del título.",
            "La velocidad de conexión a Internet.",
        ],

        correcta: 1,

        explicacion:
            "El contraste suficiente entre el texto y el fondo facilita la lectura. Los colores demasiado similares pueden dificultar la identificación del contenido.",
    },

    /* PREGUNTA C03 */

    {
        id: "C03",

        modulo: "crear",

        pregunta:
            "Una infografía presenta todos sus textos con el mismo tamaño y peso visual, dificultando identificar el título y las ideas principales. ¿Qué principio debe aplicarse?",

        opciones: [
            "Aumentar la cantidad de elementos decorativos.",
            "Eliminar todos los espacios en blanco.",
            "Establecer una jerarquía visual clara.",
            "Utilizar una tipografía diferente en cada palabra.",
        ],

        correcta: 2,

        explicacion:
            "La jerarquía visual organiza los elementos según su importancia y permite que el lector identifique fácilmente títulos, subtítulos y contenido.",
    },

    /* PREGUNTA C04 */

    {
        id: "C04",

        modulo: "crear",

        pregunta:
            "Un estudiante utiliza inteligencia artificial para generar ideas gráficas y después desarrolla su propia composición. ¿Cómo debería actuar respecto al uso de la IA?",

        opciones: [
            "Reconocer el apoyo de la IA cuando corresponda y respetar las normas académicas y de autoría.",
            "Afirmar que nunca utilizó herramientas tecnológicas.",
            "Presentar cualquier imagen generada como completamente original sin revisarla.",
            "Eliminar los créditos de todos los recursos utilizados.",
        ],

        correcta: 0,

        explicacion:
            "La transparencia en el proceso creativo y el respeto por la autoría son buenas prácticas para utilizar herramientas de inteligencia artificial responsablemente.",
    },

    /* PREGUNTA C05 */

    {
        id: "C05",

        modulo: "crear",

        pregunta:
            "¿Qué aporte humano continúa siendo importante cuando se utilizan herramientas de IA para desarrollar un diseño educativo?",

        opciones: [
            "Aceptar únicamente la primera propuesta generada.",
            "Delegar todas las decisiones al sistema.",
            "Eliminar el proceso de revisión del contenido.",
            "Definir el propósito, comprender al público y valorar la pertinencia de la propuesta.",
        ],

        correcta: 3,

        explicacion:
            "Las herramientas de IA pueden apoyar el proceso creativo, mientras que las personas deben orientar, evaluar y adaptar el resultado según las necesidades del público.",
    },

    /* =====================================
       MÓDULO 04 - CONECTAR
       5 preguntas / 25 puntos
    ====================================== */

    /* PREGUNTA CO01 */

    {
        id: "CO01",

        modulo: "conectar",

        pregunta:
            "Un grupo utiliza inteligencia artificial para organizar un proyecto escolar. ¿Qué decisión integra adecuadamente la tecnología y la inteligencia emocional?",

        opciones: [
            "Aprovechar la IA como apoyo y escuchar las necesidades e ideas de todos los integrantes.",
            "Permitir que la IA distribuya todas las responsabilidades sin consultar al equipo.",
            "Ignorar los desacuerdos para completar el trabajo rápidamente.",
            "Evitar cualquier conversación entre los integrantes.",
        ],

        correcta: 0,

        explicacion:
            "La tecnología puede facilitar la organización, mientras que la empatía, el diálogo y la participación fortalecen el trabajo colaborativo.",
    },

    /* PREGUNTA CO02 */

    {
        id: "CO02",

        modulo: "conectar",

        pregunta:
            "Para utilizar una herramienta de IA, se solicita cargar un documento que contiene información personal de otros estudiantes. ¿Qué medida es más responsable?",

        opciones: [
            "Cargar el documento completo porque pertenece a una actividad escolar.",
            "Compartir primero la información en redes sociales.",
            "Eliminar únicamente el nombre del archivo.",
            "Evitar compartir datos identificables innecesarios y seguir las normas de privacidad del centro educativo.",
        ],

        correcta: 3,

        explicacion:
            "El uso responsable de tecnologías digitales requiere proteger la información personal, minimizar los datos compartidos y respetar las normas correspondientes.",
    },

    /* PREGUNTA CO03 */

    {
        id: "CO03",

        modulo: "conectar",

        pregunta:
            "Un estudiante recibe una imagen generada por IA que ridiculiza a un compañero. ¿Cuál es la acción más responsable?",

        opciones: [
            "Compartirla únicamente con sus amigos.",
            "Evitar su difusión y buscar apoyo adecuado si la situación puede causar daño.",
            "Publicarla sin mencionar quién la creó.",
            "Modificarla para que resulte más llamativa.",
        ],

        correcta: 1,

        explicacion:
            "La responsabilidad digital incluye evitar acciones que puedan afectar la dignidad de otras personas y buscar apoyo ante situaciones de daño o acoso.",
    },

    /* PREGUNTA CO04 */

    {
        id: "CO04",

        modulo: "conectar",

        pregunta:
            "Una inteligencia artificial recomienda una solución que beneficia a la mayoría del grupo, pero excluye injustificadamente a algunos estudiantes. ¿Qué debería hacerse?",

        opciones: [
            "Aceptar la propuesta porque beneficia a más personas.",
            "Excluir a quienes no estén de acuerdo.",
            "Revisar sus consecuencias y buscar una alternativa más inclusiva y equitativa.",
            "Considerar únicamente la rapidez de la solución.",
        ],

        correcta: 2,

        explicacion:
            "Las decisiones responsables deben considerar la inclusión, la equidad y las consecuencias para las personas afectadas, incluso cuando se utilizan recomendaciones de IA.",
    },

    /* PREGUNTA CO05 */

    {
        id: "CO05",

        modulo: "conectar",

        pregunta:
            "¿Cuál de las siguientes afirmaciones representa mejor el enfoque educativo de BeyondSentIA?",

        opciones: [
            "El desarrollo tecnológico debe complementarse con pensamiento crítico, empatía, creatividad y responsabilidad humana.",
            "La inteligencia artificial debe asumir todas las decisiones humanas.",
            "La inteligencia emocional deja de ser necesaria en los entornos digitales.",
            "La creatividad depende exclusivamente de las herramientas tecnológicas.",
        ],

        correcta: 0,

        explicacion:
            "BeyondSentIA propone integrar la inteligencia artificial con las capacidades humanas para construir experiencias de aprendizaje conscientes, creativas y responsables.",
    },
];

/* =========================================
   FIN DEL BANCO DE PREGUNTAS
========================================= */

/* =========================================
   MOTOR DE EVALUACIÓN FINAL INTEGRADORA
   BeyondSentIA
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    const evaluacion = document.getElementById("evaluacionIntegradora");

    if (!evaluacion) {
        return;
    }

    /* =====================================
       01. CONFIGURACIÓN GENERAL
    ====================================== */

    const PUNTOS_POR_PREGUNTA = 5;

    const NOTA_MINIMA = 80;

    const nombresModulos = {
        pensar: "Pensar",

        sentir: "Sentir",

        crear: "Crear",

        conectar: "Conectar",
    };

    /* =====================================
       02. ELEMENTOS DEL DOM
    ====================================== */

    const inicio = document.getElementById("evalInicio");

    const juego = document.getElementById("evalJuego");

    const revision = document.getElementById("evalRevision");

    const resultado = document.getElementById("evalResultado");

    const iniciar = document.getElementById("evalIniciar");

    const preparacion = document.getElementById("evalPreparacion");

    const anterior = document.getElementById("evalAnterior");

    const siguiente = document.getElementById("evalSiguiente");

    const revisar = document.getElementById("evalRevisar");

    const continuar = document.getElementById("evalContinuar");

    const entregar = document.getElementById("evalEntregar");

    const reiniciar = document.getElementById("evalReiniciar");

    const contador = document.getElementById("evalContador");

    const respondidas = document.getElementById("evalRespondidas");

    const barra = document.getElementById("evalBarra");

    const categoria = document.getElementById("evalCategoria");

    const pregunta = document.getElementById("evalPregunta");

    const opciones = document.getElementById("evalOpciones");

    const mapa = document.getElementById("evalMapaPreguntas");

    const tituloRevision = document.getElementById("evalTituloRevision");

    const mensajeRevision = document.getElementById("evalMensajeRevision");

    const revisionRespondidas = document.getElementById(
        "evalRevisionRespondidas",
    );

    const revisionPendientes = document.getElementById(
        "evalRevisionPendientes",
    );

    const listaRevision = document.getElementById("evalListaRevision");

    const confirmacion = document.getElementById("evalConfirmacion");

    const cancelarEntrega = document.getElementById("evalCancelarEntrega");

    const confirmarEntrega = document.getElementById("evalConfirmarEntrega");

    const nota = document.getElementById("evalNota");

    const estado = document.getElementById("evalEstado");

    const tituloResultado = document.getElementById("evalTituloResultado");

    const mensajeResultado = document.getElementById("evalMensajeResultado");

    const correctasTexto = document.getElementById("evalCorrectas");

    const incorrectasTexto = document.getElementById("evalIncorrectas");

    const porcentaje = document.getElementById("evalPorcentaje");

    const detalleRespuestas = document.getElementById("evalDetalleRespuestas");

    /* =====================================
       03. ESTADO DE LA EVALUACIÓN
    ====================================== */

    let preguntasActuales = [];

    let respuestasEstudiante = new Map();

    let preguntaActual = 0;

    let finalizada = false;

    let ultimoResultado = null;

    /* =====================================
       04. MEZCLAR LAS PREGUNTAS
       Algoritmo Fisher-Yates
    ====================================== */

    function mezclarPreguntas(preguntas) {
        const copia = [...preguntas];

        for (let i = copia.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [copia[i], copia[j]] = [copia[j], copia[i]];
        }

        return copia;
    }

    /* =====================================
       05. CAMBIAR DE PANTALLA
    ====================================== */

    function mostrarPantalla(pantalla) {
        [inicio, juego, revision, resultado].forEach(function (elemento) {
            elemento.hidden = elemento !== pantalla;
        });
    }

    /* =====================================
       06. INICIAR EVALUACIÓN
    ====================================== */

    function iniciarEvaluacion() {
        preguntasActuales = mezclarPreguntas(preguntasEvaluacion);

        respuestasEstudiante = new Map();

        preguntaActual = 0;

        finalizada = false;

        ultimoResultado = null;

        detalleRespuestas.replaceChildren();

        document.getElementById("evalConstancia").hidden = true;

        mostrarPantalla(juego);

        mostrarPregunta();
    }

    /* =====================================
       07. MOSTRAR PREGUNTA
    ====================================== */

    function mostrarPregunta() {
        const actual = preguntasActuales[preguntaActual];

        if (!actual || finalizada) {
            return;
        }

        pregunta.textContent = actual.pregunta;

        categoria.textContent = "Módulo " + nombresModulos[actual.modulo];

        categoria.className = "eval-categoria eval-" + actual.modulo;

        opciones.replaceChildren();

        /* GENERAR ALTERNATIVAS */

        actual.opciones.forEach(function (texto, indice) {
            const etiqueta = document.createElement("label");

            etiqueta.className = "eval-opcion";

            const radio = document.createElement("input");

            radio.type = "radio";

            radio.name = "eval-respuesta";

            radio.value = indice;

            radio.checked = respuestasEstudiante.get(actual.id) === indice;

            const contenido = document.createElement("span");

            contenido.textContent =
                String.fromCharCode(65 + indice) + ". " + texto;

            etiqueta.append(
                radio,

                contenido,
            );

            opciones.appendChild(etiqueta);

            /* CONSERVAR RESPUESTA */

            radio.addEventListener("change", function () {
                if (finalizada) {
                    return;
                }

                respuestasEstudiante.set(
                    actual.id,

                    indice,
                );

                actualizarSeleccion();

                actualizarIndicadores();

                actualizarMapa();
            });
        });

        anterior.disabled = preguntaActual === 0;

        siguiente.textContent =
            preguntaActual === preguntasActuales.length - 1
                ? "Revisar evaluación →"
                : "Siguiente →";

        actualizarSeleccion();

        actualizarIndicadores();

        actualizarMapa();

        pregunta.focus();
    }

    /* =====================================
       08. ACTUALIZAR OPCIÓN SELECCIONADA
    ====================================== */

    function actualizarSeleccion() {
        opciones.querySelectorAll(".eval-opcion").forEach(function (etiqueta) {
            const radio = etiqueta.querySelector("input");

            etiqueta.classList.toggle(
                "seleccionada",

                radio.checked,
            );
        });
    }

    /* =====================================
       09. ACTUALIZAR INDICADORES
    ====================================== */

    function actualizarIndicadores() {
        contador.textContent = `Pregunta ${preguntaActual + 1} de ${preguntasActuales.length}`;

        respondidas.textContent = `${respuestasEstudiante.size} de ${preguntasActuales.length} respondidas`;

        barra.max = preguntasActuales.length;

        barra.value = respuestasEstudiante.size;
    }

    /* =====================================
       10. MAPA INTERACTIVO
    ====================================== */

    function actualizarMapa() {
        mapa.replaceChildren();

        preguntasActuales.forEach(function (item, indice) {
            const boton = document.createElement("button");

            boton.type = "button";

            boton.className = "eval-mapa-boton";

            boton.textContent = indice + 1;

            const tieneRespuesta = respuestasEstudiante.has(item.id);

            if (tieneRespuesta) {
                boton.classList.add("respondida");
            }

            if (indice === preguntaActual) {
                boton.classList.add("actual");

                boton.setAttribute(
                    "aria-current",

                    "step",
                );
            }

            boton.setAttribute(
                "aria-label",

                `Pregunta ${indice + 1}: ${
                    tieneRespuesta ? "respondida" : "pendiente"
                }`,
            );

            boton.addEventListener("click", function () {
                preguntaActual = indice;

                mostrarPantalla(juego);

                mostrarPregunta();
            });

            mapa.appendChild(boton);
        });
    }

    /* =====================================
       11. NAVEGACIÓN ENTRE PREGUNTAS
    ====================================== */

    function avanzarPregunta() {
        if (finalizada) {
            return;
        }

        if (preguntaActual < preguntasActuales.length - 1) {
            preguntaActual++;

            mostrarPregunta();
        } else {
            mostrarRevision();
        }
    }

    function retrocederPregunta() {
        if (preguntaActual > 0 && !finalizada) {
            preguntaActual--;

            mostrarPregunta();
        }
    }

    /* =====================================
       12. PANTALLA DE REVISIÓN
    ====================================== */

    function mostrarRevision() {
        if (finalizada) {
            return;
        }

        mostrarPantalla(revision);

        const total = preguntasActuales.length;

        const contestadas = respuestasEstudiante.size;

        const pendientes = total - contestadas;

        revisionRespondidas.textContent = contestadas;

        revisionPendientes.textContent = pendientes;

        entregar.disabled = pendientes > 0;

        if (pendientes > 0) {
            mensajeRevision.textContent = `Todavía tienes ${pendientes} preguntas pendientes. Completa todas antes de entregar la evaluación.`;
        } else {
            mensajeRevision.textContent =
                "Has respondido todas las preguntas. Puedes revisar tus elecciones o entregar la evaluación.";
        }

        listaRevision.replaceChildren();

        preguntasActuales.forEach(function (item, indice) {
            const contestada = respuestasEstudiante.has(item.id);

            const tarjeta = document.createElement("article");

            tarjeta.className =
                "eval-revision-item " +
                (contestada ? "respondida" : "pendiente");

            const informacion = document.createElement("div");

            const encabezado = document.createElement("strong");

            encabezado.textContent = `Pregunta ${indice + 1} · ${nombresModulos[item.modulo]}`;

            const respuesta = document.createElement("p");

            if (contestada) {
                const indiceRespuesta = respuestasEstudiante.get(item.id);

                respuesta.textContent =
                    "Seleccionaste: " + item.opciones[indiceRespuesta];
            } else {
                respuesta.textContent = "Pendiente de responder";
            }

            informacion.append(
                encabezado,

                respuesta,
            );

            const boton = document.createElement("button");

            boton.type = "button";

            boton.textContent = contestada ? "Modificar" : "Responder";

            boton.setAttribute(
                "aria-label",

                `${boton.textContent} pregunta ${indice + 1}`,
            );

            boton.addEventListener("click", function () {
                preguntaActual = indice;

                mostrarPantalla(juego);

                mostrarPregunta();
            });

            tarjeta.append(
                informacion,

                boton,
            );

            listaRevision.appendChild(tarjeta);
        });

        tituloRevision.focus();
    }

    /* =====================================
       13. CONTINUAR RESPONDIENDO
    ====================================== */

    function continuarEvaluacion() {
        const primeraPendiente = preguntasActuales.findIndex(function (item) {
            return !respuestasEstudiante.has(item.id);
        });

        if (primeraPendiente !== -1) {
            preguntaActual = primeraPendiente;
        }

        mostrarPantalla(juego);

        mostrarPregunta();
    }

    /* =====================================
       14. CONFIRMAR ENTREGA
    ====================================== */

    function abrirConfirmacion() {
        if (
            finalizada ||
            respuestasEstudiante.size !== preguntasActuales.length
        ) {
            return;
        }

        confirmacion.showModal();
    }

    /* =====================================
       15. CALCULAR CALIFICACIÓN
    ====================================== */

    function calcularResultado() {
        let correctas = 0;

        const rendimiento = {
            pensar: 0,

            sentir: 0,

            crear: 0,

            conectar: 0,
        };

        const detalles = preguntasActuales.map(function (item, indice) {
            const seleccionada = respuestasEstudiante.get(item.id);

            const esCorrecta = seleccionada === item.correcta;

            if (esCorrecta) {
                correctas++;

                rendimiento[item.modulo] += PUNTOS_POR_PREGUNTA;
            }

            return {
                numero: indice + 1,

                id: item.id,

                modulo: item.modulo,

                pregunta: item.pregunta,

                respuestaEstudiante: item.opciones[seleccionada],

                respuestaCorrecta: item.opciones[item.correcta],

                correcta: esCorrecta,

                explicacion: item.explicacion,
            };
        });

        const puntuacion = correctas * PUNTOS_POR_PREGUNTA;

        return {
            totalPreguntas: preguntasActuales.length,

            correctas: correctas,

            incorrectas: preguntasActuales.length - correctas,

            puntuacion: puntuacion,

            aprobado: puntuacion >= NOTA_MINIMA,

            rendimiento: rendimiento,

            detalles: detalles,

            fecha: new Date().toISOString(),
        };
    }

    /* =====================================
       16. FINALIZAR EVALUACIÓN
    ====================================== */

    function finalizarEvaluacion() {
        if (
            finalizada ||
            respuestasEstudiante.size !== preguntasActuales.length
        ) {
            return;
        }

        finalizada = true;

        confirmacion.close();

        ultimoResultado = calcularResultado();

        /* Registrar resultado en el almacenamiento local */

        if (window.BeyondSentIAEvaluacion) {
            window.BeyondSentIAEvaluacion.registrar(ultimoResultado);
        }

        /* Mostrar informe de resultados */

        mostrarResultado(ultimoResultado);
    }

    /* =====================================
       17. MOSTRAR RESULTADOS GENERALES
    ====================================== */

    function mostrarResultado(datos) {
        mostrarPantalla(resultado);

        nota.textContent = datos.puntuacion;

        correctasTexto.textContent = datos.correctas;

        incorrectasTexto.textContent = datos.incorrectas;

        porcentaje.textContent = `${datos.puntuacion}%`;

        estado.classList.remove(
            "aprobado",

            "no-aprobado",
        );

        if (datos.aprobado) {
            tituloResultado.textContent = "¡Evaluación aprobada!";

            estado.textContent = "Aprobado";

            estado.classList.add("aprobado");

            mensajeResultado.textContent =
                "Has alcanzado la meta de aprendizaje de la Evaluación Final Integradora de BeyondSentIA.";
        } else {
            tituloResultado.textContent = "¡Continúa aprendiendo!";

            estado.textContent = "Meta aún no alcanzada";

            estado.classList.add("no-aprobado");

            mensajeResultado.textContent =
                "Repasa los contenidos de los módulos y vuelve a intentarlo para fortalecer tu aprendizaje.";
        }

        /* RENDIMIENTO POR MÓDULO */

        const nombres = {
            pensar: "Pensar",

            sentir: "Sentir",

            crear: "Crear",

            conectar: "Conectar",
        };

        Object.keys(nombres).forEach(function (modulo) {
            const sufijo = nombres[modulo];

            document.getElementById("evalNota" + sufijo).textContent =
                `${datos.rendimiento[modulo]}/25`;

            document.getElementById("evalBarra" + sufijo).value =
                datos.rendimiento[modulo];
        });

        /* RETROALIMENTACIÓN DETALLADA
           Se incorporará en el subpaso E */

        mostrarInformeEducativo(datos);

        tituloResultado.focus();
    }

    /* =========================================
   INFORME DE APRENDIZAJE PERSONALIZADO
========================================= */

    /* =========================================
   01. OBTENER NIVEL DE RENDIMIENTO
========================================= */

    function obtenerNivelRendimiento(puntuacion) {
        if (puntuacion >= 95) {
            return "Excelente";
        } else if (puntuacion >= 90) {
            return "Muy bueno";
        } else if (puntuacion >= 80) {
            return "Satisfactorio";
        } else if (puntuacion >= 60) {
            return "En desarrollo";
        } else {
            return "Requiere reforzamiento";
        }
    }

    /* =========================================
   02. MOSTRAR INFORME GENERAL
========================================= */

    function mostrarInformeEducativo(datos) {
        const panel = detalleRespuestas.closest(".eval-retroalimentacion");

        panel.hidden = false;

        const nivel = document.getElementById("evalNivelRendimiento");

        nivel.textContent = obtenerNivelRendimiento(datos.puntuacion);

        const filtro = document.getElementById("evalFiltroRespuestas");

        filtro.value = "todas";

        generarRecomendaciones(datos);

        mostrarDetalleRespuestas(
            datos.detalles,

            "todas",
        );
    }

    /* =========================================
   03. GENERAR RECOMENDACIONES
========================================= */

    function generarRecomendaciones(datos) {
        const contenedor = document.getElementById("evalRecomendaciones");

        contenedor.replaceChildren();

        const modulos = [
            {
                id: "pensar",

                nombre: "Pensar",

                icono: "🧠",

                enlace: "pensar.html",

                contenidos:
                    "los fundamentos de la IA, sus limitaciones y la verificación de información",
            },

            {
                id: "sentir",

                nombre: "Sentir",

                icono: "❤️",

                enlace: "sentir.html",

                contenidos:
                    "el autoconocimiento, la autorregulación emocional, la empatía y la convivencia",
            },

            {
                id: "crear",

                nombre: "Crear",

                icono: "💡",

                enlace: "crear.html",

                contenidos:
                    "la creatividad, la composición visual, la legibilidad y la autoría responsable",
            },

            {
                id: "conectar",

                nombre: "Conectar",

                icono: "🤝",

                enlace: "conectar.html",

                contenidos:
                    "la ética, la privacidad, la complementariedad y la responsabilidad digital",
            },
        ];

        modulos.forEach(function (modulo) {
            const puntuacion = datos.rendimiento[modulo.id];

            const tarjeta = document.createElement("article");

            tarjeta.className = "eval-recomendacion eval-" + modulo.id;

            const titulo = document.createElement("h4");

            titulo.textContent =
                modulo.icono + " " + modulo.nombre + " — " + puntuacion + "/25";

            const etiqueta = document.createElement("span");

            etiqueta.className = "eval-estado";

            const mensaje = document.createElement("p");

            if (puntuacion === 25) {
                etiqueta.textContent = "Fortaleza";

                etiqueta.classList.add("aprobado");

                mensaje.textContent =
                    "Has demostrado un excelente dominio de los contenidos de este módulo. Continúa aplicando tus conocimientos en situaciones prácticas.";
            } else if (puntuacion >= 20) {
                etiqueta.textContent = "Meta alcanzada";

                etiqueta.classList.add("aprobado");

                mensaje.textContent =
                    "Has alcanzado el rendimiento esperado. Revisa tus respuestas incorrectas para consolidar tu comprensión de " +
                    modulo.contenidos +
                    ".";
            } else {
                etiqueta.textContent = "Área por reforzar";

                etiqueta.classList.add("no-aprobado");

                mensaje.textContent =
                    "Te recomendamos repasar " +
                    modulo.contenidos +
                    " y realizar nuevamente las actividades correspondientes.";
            }

            const enlace = document.createElement("a");

            enlace.href = modulo.enlace;

            enlace.textContent = "Repasar el módulo " + modulo.nombre + " →";

            tarjeta.append(
                titulo,

                etiqueta,

                mensaje,

                enlace,
            );

            contenedor.appendChild(tarjeta);
        });
    }

    /* =========================================
   04. FILTRAR Y MOSTRAR RESPUESTAS
========================================= */

    function mostrarDetalleRespuestas(detalles, filtro) {
        detalleRespuestas.replaceChildren();

        const seleccion = detalles.filter(function (item) {
            if (filtro === "correctas") {
                return item.correcta;
            }

            if (filtro === "incorrectas") {
                return !item.correcta;
            }

            return true;
        });

        document.getElementById("evalCantidadDetalle").textContent =
            `${seleccion.length} de ${detalles.length} preguntas`;

        if (seleccion.length === 0) {
            const aviso = document.createElement("p");

            aviso.className = "eval-detalle-vacio";

            aviso.textContent =
                filtro === "incorrectas"
                    ? "¡Excelente! No hay respuestas incorrectas en este intento."
                    : "No hay preguntas en la categoría seleccionada.";

            detalleRespuestas.appendChild(aviso);

            return;
        }

        /* GENERAR TARJETAS DE RESPUESTAS */

        seleccion.forEach(function (item) {
            const tarjeta = document.createElement("article");

            tarjeta.className =
                "eval-detalle eval-" +
                item.modulo +
                (item.correcta ? " correcta" : " incorrecta");

            /* ENCABEZADO */

            const cabecera = document.createElement("div");

            cabecera.className = "eval-detalle-cabecera";

            const categoriaDetalle = document.createElement("span");

            categoriaDetalle.className = "eval-detalle-modulo";

            categoriaDetalle.textContent = `Pregunta ${item.numero} · ${nombresModulos[item.modulo]}`;

            const estadoDetalle = document.createElement("span");

            estadoDetalle.className = "eval-detalle-estado";

            estadoDetalle.textContent = item.correcta
                ? "✅ Correcta · 5 puntos"
                : "❌ Incorrecta · 0 puntos";

            cabecera.append(
                categoriaDetalle,

                estadoDetalle,
            );

            /* PREGUNTA */

            const titulo = document.createElement("h4");

            titulo.textContent = item.pregunta;

            /* RESPUESTA DEL ESTUDIANTE */

            const respuestaAlumno = document.createElement("p");

            const etiquetaAlumno = document.createElement("strong");

            etiquetaAlumno.textContent = "Tu respuesta: ";

            respuestaAlumno.append(
                etiquetaAlumno,

                item.respuestaEstudiante || "Sin respuesta",
            );

            /* RESPUESTA CORRECTA */

            const respuestaCorrecta = document.createElement("p");

            const etiquetaCorrecta = document.createElement("strong");

            etiquetaCorrecta.textContent = "Respuesta correcta: ";

            respuestaCorrecta.append(
                etiquetaCorrecta,

                item.respuestaCorrecta,
            );

            /* EXPLICACIÓN EDUCATIVA */

            const explicacionPanel = document.createElement("div");

            explicacionPanel.className = "eval-detalle-explicacion";

            const tituloExplicacion = document.createElement("strong");

            tituloExplicacion.textContent = "Explicación educativa";

            const explicacion = document.createElement("p");

            explicacion.textContent = item.explicacion;

            explicacionPanel.append(
                tituloExplicacion,

                explicacion,
            );

            /* INCORPORAR TARJETA */

            tarjeta.append(
                cabecera,

                titulo,

                respuestaAlumno,

                respuestaCorrecta,

                explicacionPanel,
            );

            detalleRespuestas.appendChild(tarjeta);
        });
    }

    /* FIN DEL INFORME DE APRENDIZAJE */

    /* =====================================
       18. EVENTOS
    ====================================== */

    iniciar.addEventListener(
        "click",

        iniciarEvaluacion,
    );

    anterior.addEventListener(
        "click",

        retrocederPregunta,
    );

    siguiente.addEventListener(
        "click",

        avanzarPregunta,
    );

    revisar.addEventListener(
        "click",

        mostrarRevision,
    );

    continuar.addEventListener(
        "click",

        continuarEvaluacion,
    );

    entregar.addEventListener(
        "click",

        abrirConfirmacion,
    );

    cancelarEntrega.addEventListener(
        "click",

        function () {
            confirmacion.close();
        },
    );

    confirmarEntrega.addEventListener(
        "click",

        finalizarEvaluacion,
    );

    reiniciar.addEventListener(
        "click",

        iniciarEvaluacion,
    );
    document
        .getElementById("evalFiltroRespuestas")
        .addEventListener("change", function () {
            if (!ultimoResultado) {
                return;
            }

            mostrarDetalleRespuestas(
                ultimoResultado.detalles,

                this.value,
            );
        });
    /* =====================================
       19. ACTIVAR EVALUACIÓN
    ====================================== */

    const bancoValido =
        preguntasEvaluacion.length === 20 &&
        new Set(preguntasEvaluacion.map((item) => item.id)).size === 20 &&
        Object.keys(nombresModulos).every(function (modulo) {
            return (
                preguntasEvaluacion.filter((item) => item.modulo === modulo)
                    .length === 5
            );
        }) &&
        preguntasEvaluacion.every(function (item) {
            return (
                item.opciones.length === 4 &&
                Number.isInteger(item.correcta) &&
                item.correcta >= 0 &&
                item.correcta < 4
            );
        });

    if (bancoValido) {
        iniciar.disabled = false;

        preparacion.textContent =
            "La evaluación está disponible. ¡Muchos éxitos!";
    } else {
        iniciar.disabled = true;

        preparacion.textContent =
            "La evaluación no está disponible. Revisa la configuración del banco de preguntas.";

        console.error("El banco de preguntas de la evaluación no es válido.");
    }
});

/* FIN DEL MOTOR DE EVALUACIÓN FINAL */
