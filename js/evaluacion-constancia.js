/* ==================================================
   BeyondSentIA
   SISTEMA DE CONSTANCIAS EDUCATIVAS
================================================== */

(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", function () {
        /* ==========================================
           01. ELEMENTOS DEL DOM
        ========================================== */

        const panel = document.getElementById("constanciaPanel");

        if (!panel) {
            return;
        }

        const estado = document.getElementById("constanciaEstado");

        const formulario = document.getElementById("constanciaFormulario");

        const nombre = document.getElementById("constanciaNombre");

        const vistaPrevia = document.getElementById("constanciaVistaPrevia");

        const documento = document.getElementById("constanciaDocumento");

        const nombreEstudiante = document.getElementById(
            "constanciaNombreEstudiante",
        );

        const puntuacion = document.getElementById("constanciaPuntuacion");

        const fecha = document.getElementById("constanciaFecha");

        const botonImprimir = document.getElementById("constanciaImprimir");

        /* ==========================================
           02. OBTENER RESULTADO APROBADO
        ========================================== */

        function obtenerResultadoAprobado() {
            if (!window.BeyondSentIAEvaluacion) {
                return null;
            }

            const resultado =
                window.BeyondSentIAEvaluacion.obtenerMejorResultado();

            if (!resultado || resultado.puntuacion < 80) {
                return null;
            }

            return resultado;
        }

        /* ==========================================
           03. ACTUALIZAR DISPONIBILIDAD
        ========================================== */

        function actualizarDisponibilidad() {
            const resultado = obtenerResultadoAprobado();

            estado.classList.remove("disponible", "bloqueada");

            vistaPrevia.hidden = true;

            if (resultado) {
                estado.textContent =
                    "¡Felicidades! Has superado la " +
                    "evaluación final. Ya puedes generar " +
                    "tu constancia educativa personalizada.";

                estado.classList.add("disponible");

                formulario.hidden = false;
            } else {
                estado.textContent =
                    "La constancia estará disponible " +
                    "cuando superes la evaluación final " +
                    "con un mínimo de 80 puntos.";

                estado.classList.add("bloqueada");

                formulario.hidden = true;
            }
        }

        /* ==========================================
           04. FORMATEAR FECHA
        ========================================== */

        function formatearFecha(valor) {
            return new Date(valor).toLocaleDateString("es-PA", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
            });
        }

        /* ==========================================
           05. GENERAR CONSTANCIA
        ========================================== */

        function generarConstancia(evento) {
            evento.preventDefault();

            const resultado = obtenerResultadoAprobado();

            if (!resultado) {
                actualizarDisponibilidad();

                return;
            }

            const nombreCompleto = nombre.value.trim().replace(/\s+/g, " ");

            if (nombreCompleto.length < 2) {
                nombre.setCustomValidity("Escribe un nombre válido.");

                nombre.reportValidity();

                return;
            }

            nombre.setCustomValidity("");

            /* Incorporar datos del estudiante */

            nombreEstudiante.textContent = nombreCompleto;

            puntuacion.textContent = `${resultado.puntuacion}/100`;

            fecha.textContent = formatearFecha(resultado.fecha);

            /* Mostrar constancia */

            vistaPrevia.hidden = false;

            vistaPrevia.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                    .matches
                    ? "auto"
                    : "smooth",
                block: "start",
            });
        }

        /* ==========================================
           06. PREPARAR IMPRESIÓN
        ========================================== */

        function imprimirConstancia() {
            if (vistaPrevia.hidden || !obtenerResultadoAprobado()) {
                return;
            }

            /* Eliminar impresión anterior si existe */

            limpiarImpresion();

            /* Crear contenedor independiente */

            const contenedor = document.createElement("div");

            contenedor.id = "constanciaImpresion";

            /* Copiar únicamente la constancia */

            const copia = documento.cloneNode(true);

            copia.removeAttribute("id");

            copia.querySelectorAll("[id]").forEach(function (elemento) {
                elemento.removeAttribute("id");
            });

            contenedor.appendChild(copia);

            document.body.appendChild(contenedor);

            document.body.classList.add("imprimiendo-constancia");

            /* Abrir ventana de impresión */

            try {
                window.print();
            } finally {
                limpiarImpresion();
            }
        }

        /* ==========================================
           07. RESTAURAR PÁGINA ORIGINAL
        ========================================== */

        function limpiarImpresion() {
            const contenedor = document.getElementById("constanciaImpresion");

            if (contenedor) {
                contenedor.remove();
            }

            document.body.classList.remove("imprimiendo-constancia");
        }

        /* ==========================================
           08. EVENTOS
        ========================================== */

        formulario.addEventListener("submit", generarConstancia);

        nombre.addEventListener("input", function () {
            nombre.setCustomValidity("");

            vistaPrevia.hidden = true;
        });

        botonImprimir.addEventListener("click", imprimirConstancia);

        window.addEventListener("afterprint", limpiarImpresion);

        window.addEventListener(
            "beyondsentia:evaluacion-registrada",
            actualizarDisponibilidad,
        );

        /* ==========================================
           09. INTERFAZ PÚBLICA
        ========================================== */

        window.BeyondSentIAConstancia = {
            actualizarDisponibilidad,

            obtenerResultadoAprobado,
        };

        /* ==========================================
           10. INICIALIZACIÓN
        ========================================== */

        actualizarDisponibilidad();
    });
})();
