/* ==================================================
   BeyondSentIA
   BIBLIOTECA DIGITAL INTERACTIVA

   Archivo: recursos.js
================================================== */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    /* ==============================================
       01. ELEMENTOS DEL DOM
    ============================================== */

    const modal = document.getElementById("infografiaModal");

    const modalTitulo = document.getElementById("infografiaModalTitulo");

    const modalImagen = document.getElementById("infografiaModalImagen");

    const modalCerrar = document.getElementById("infografiaModalCerrar");

    const modalDescargar = document.getElementById("infografiaModalDescargar");

    const modalOriginal = document.getElementById("infografiaModalOriginal");

    const botonesAmpliar = document.querySelectorAll(".infografia-ampliar");

    let ultimoBoton = null;

    /* ==============================================
       02. VERIFICAR DISPONIBILIDAD DEL VISOR
    ============================================== */

    if (
        !modal ||
        !modalTitulo ||
        !modalImagen ||
        !modalCerrar ||
        !modalDescargar ||
        !modalOriginal ||
        typeof modal.showModal !== "function"
    ) {
        return;
    }

    /* ==============================================
       03. ABRIR INFOGRAFÍA
    ============================================== */

    function abrirInfografia(evento) {
        /* Conservar navegación alternativa */

        if (
            evento.ctrlKey ||
            evento.metaKey ||
            evento.shiftKey ||
            evento.altKey
        ) {
            return;
        }

        const boton = evento.currentTarget;

        const tarjeta = boton.closest(".infografia-tarjeta");

        const imagenMiniatura = tarjeta?.querySelector("img");

        const rutaImagen = boton.href;

        const titulo = boton.dataset.titulo || "Infografía educativa";

        evento.preventDefault();

        ultimoBoton = boton;

        /* Actualizar contenido */

        modalTitulo.textContent = titulo;

        modalImagen.src = rutaImagen;

        modalImagen.alt = imagenMiniatura?.alt || titulo;

        modalDescargar.href = rutaImagen;

        modalOriginal.href = rutaImagen;

        /* Abrir ventana modal */

        if (!modal.open) {
            modal.showModal();
        }
    }

    /* ==============================================
       04. CERRAR INFOGRAFÍA
    ============================================== */

    function cerrarInfografia() {
        if (modal.open) {
            modal.close();
        }
    }

    /* ==============================================
       05. RESTAURAR ENFOQUE
    ============================================== */

    function restaurarEnfoque() {
        if (ultimoBoton && ultimoBoton.isConnected) {
            ultimoBoton.focus();
        }

        ultimoBoton = null;

        modalImagen.removeAttribute("src");

        modalDescargar.removeAttribute("href");

        modalOriginal.removeAttribute("href");
    }

    /* ==============================================
       06. EVENTOS DE LA GALERÍA
    ============================================== */

    botonesAmpliar.forEach(function (boton) {
        boton.addEventListener("click", abrirInfografia);
    });

    modalCerrar.addEventListener("click", cerrarInfografia);

    modal.addEventListener("close", restaurarEnfoque);

    /* ==============================================
       07. CERRAR AL HACER CLIC FUERA
    ============================================== */

    modal.addEventListener("click", function (evento) {
        if (evento.target !== modal) {
            return;
        }

        const area = modal.getBoundingClientRect();

        const fueraDelModal =
            evento.clientX < area.left ||
            evento.clientX > area.right ||
            evento.clientY < area.top ||
            evento.clientY > area.bottom;

        if (fueraDelModal) {
            cerrarInfografia();
        }
    });
});

/* ==================================================
   BUSCADOR Y FILTROS DE RECURSOS EDUCATIVOS
   BeyondSentIA
================================================== */

(function () {
    "use strict";

    function iniciarBuscadorRecursos() {
        /* EVITAR DUPLICACIÓN DEL BUSCADOR */

        if (document.getElementById("bsi-buscador-recursos")) {
            return;
        }

        /* IDENTIFICAR RECURSOS EXISTENTES */

        const tarjetas = Array.from(
            document.querySelectorAll(".recurso-item"),
        ).filter((tarjeta) => !tarjeta.closest("#referencias"));

        if (tarjetas.length === 0) {
            return;
        }

        /* NORMALIZAR TEXTO */

        function normalizar(texto) {
            return String(texto || "")
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .toLowerCase()
                .trim();
        }

        /* CATEGORÍAS DISPONIBLES */

        const categorias = {
            todos: "Todos",
            infografias: "Infografías",
            videos: "Videos",
            podcasts: "Pódcast",
            lecturas: "Lecturas",
            herramientas: "Herramientas",
        };

        /* IDENTIFICAR CATEGORÍA DEL RECURSO */

        function identificarCategoria(tarjeta) {
            function detectar(texto) {
                const contenido = normalizar(texto);

                if (/infograf|galeria-imagen/.test(contenido)) {
                    return "infografias";
                }

                if (/video|videoteca/.test(contenido)) {
                    return "videos";
                }

                if (/podcast|audio/.test(contenido)) {
                    return "podcasts";
                }

                if (/lectura|articulo|publicacion/.test(contenido)) {
                    return "lecturas";
                }

                if (/herramienta|plataforma/.test(contenido)) {
                    return "herramientas";
                }

                return null;
            }

            const categoriaDirecta = detectar(
                tarjeta.dataset.categoria || tarjeta.dataset.tipo || "",
            );

            if (categoriaDirecta) {
                return categoriaDirecta;
            }

            const categoriaClase = detectar(tarjeta.className);

            if (categoriaClase) {
                return categoriaClase;
            }

            const contenedor = tarjeta.parentElement;

            const categoriaContenedor = detectar(
                contenedor.className + " " + contenedor.id,
            );

            if (categoriaContenedor) {
                return categoriaContenedor;
            }

            const seccion = tarjeta.closest(".recursos-seccion");

            if (seccion) {
                const encabezado = seccion.querySelector("h2");

                const categoriaSeccion = detectar(
                    seccion.id +
                        " " +
                        (encabezado ? encabezado.textContent : ""),
                );

                if (categoriaSeccion) {
                    return categoriaSeccion;
                }
            }

            if (tarjeta.querySelector("iframe")) {
                return "videos";
            }

            if (tarjeta.querySelector("audio")) {
                return "podcasts";
            }

            return "otros";
        }

        /* PREPARAR INFORMACIÓN DE CADA TARJETA */

        const recursos = tarjetas.map((tarjeta) => {
            const categoria = identificarCategoria(tarjeta);

            const textoImagenes = Array.from(tarjeta.querySelectorAll("img"))
                .map((imagen) => imagen.alt)
                .join(" ");

            const texto = normalizar(
                [
                    tarjeta.textContent,
                    tarjeta.dataset.modulo || "",
                    tarjeta.dataset.categoria || "",
                    categoria,
                    categorias[categoria] || "",
                    textoImagenes,
                ].join(" "),
            );

            return {
                elemento: tarjeta,
                categoria: categoria,
                texto: texto,
            };
        });

        /* CREAR PANEL DE BÚSQUEDA */

        const panel = document.createElement("section");

        panel.id = "bsi-buscador-recursos";
        panel.className = "bsi-buscador-panel";

        panel.setAttribute("aria-labelledby", "bsi-buscador-titulo");

        panel.innerHTML = `
            <div class="bsi-buscador-encabezado">

                <h2 id="bsi-buscador-titulo">
                    Explora nuestra biblioteca
                </h2>

                <p>
                    Encuentra los recursos ideales para
                    complementar tu aprendizaje.
                </p>

            </div>

            <div class="bsi-buscador-campo">

                <label for="bsi-buscar-recurso">
                    Buscar recursos
                </label>

                <input
                    type="search"
                    id="bsi-buscar-recurso"
                    placeholder="Buscar recursos educativos..."
                    autocomplete="off"
                >

            </div>

            <div
                class="bsi-filtros-recursos"
                role="group"
                aria-label="Filtrar recursos por categoría"
            >

                <button
                    type="button"
                    class="bsi-filtro activo"
                    data-filtro="todos"
                    aria-pressed="true"
                >
                    Todos
                </button>

                <button
                    type="button"
                    class="bsi-filtro"
                    data-filtro="infografias"
                    aria-pressed="false"
                >
                    Infografías
                </button>

                <button
                    type="button"
                    class="bsi-filtro"
                    data-filtro="videos"
                    aria-pressed="false"
                >
                    Videos
                </button>

                <button
                    type="button"
                    class="bsi-filtro"
                    data-filtro="podcasts"
                    aria-pressed="false"
                >
                    Pódcast
                </button>

                <button
                    type="button"
                    class="bsi-filtro"
                    data-filtro="lecturas"
                    aria-pressed="false"
                >
                    Lecturas
                </button>

                <button
                    type="button"
                    class="bsi-filtro"
                    data-filtro="herramientas"
                    aria-pressed="false"
                >
                    Herramientas
                </button>

            </div>

            <div class="bsi-buscador-informacion">

                <p
                    id="bsi-contador-recursos"
                    role="status"
                    aria-live="polite"
                ></p>

                <button
                    type="button"
                    id="bsi-restablecer-filtros"
                    class="bsi-restablecer"
                >
                    Restablecer filtros
                </button>

            </div>

            <div
                id="bsi-sin-resultados"
                class="bsi-sin-resultados"
                hidden
            >

                <span aria-hidden="true">🔎</span>

                <h3>No se encontraron recursos</h3>

                <p>
                    Prueba con otras palabras o selecciona
                    una categoría diferente.
                </p>

                <button
                    type="button"
                    id="bsi-ver-todos"
                    class="bsi-restablecer"
                >
                    Ver todos los recursos
                </button>

            </div>
        `;

        /* INSERTAR ANTES DE LOS RECURSOS */

        const primeraSeccion = tarjetas[0].closest(".recursos-seccion");

        if (primeraSeccion) {
            primeraSeccion.before(panel);
        } else {
            tarjetas[0].parentElement.before(panel);
        }

        /* IDENTIFICAR ELEMENTOS DEL BUSCADOR */

        const campoBusqueda = panel.querySelector("#bsi-buscar-recurso");

        const botonesFiltro = panel.querySelectorAll(".bsi-filtro");

        const contador = panel.querySelector("#bsi-contador-recursos");

        const sinResultados = panel.querySelector("#bsi-sin-resultados");

        const botonRestablecer = panel.querySelector(
            "#bsi-restablecer-filtros",
        );

        const botonVerTodos = panel.querySelector("#bsi-ver-todos");

        let categoriaActual = "todos";

        /* IDENTIFICAR SECCIONES DE RECURSOS */

        const secciones = Array.from(
            new Set(
                tarjetas
                    .map((tarjeta) => tarjeta.closest(".recursos-seccion"))
                    .filter(Boolean),
            ),
        );

        /* ACTUALIZAR BOTONES */

        function actualizarBotones() {
            botonesFiltro.forEach((boton) => {
                const activo = boton.dataset.filtro === categoriaActual;

                boton.classList.toggle("activo", activo);

                boton.setAttribute("aria-pressed", String(activo));
            });
        }

        /* FILTRAR RECURSOS */

        function aplicarFiltros() {
            const busqueda = normalizar(campoBusqueda.value);

            const palabras = busqueda.split(/\s+/).filter(Boolean);

            let visibles = 0;

            recursos.forEach((recurso) => {
                const coincideCategoria =
                    categoriaActual === "todos" ||
                    recurso.categoria === categoriaActual;

                const coincideBusqueda = palabras.every((palabra) =>
                    recurso.texto.includes(palabra),
                );

                const mostrar = coincideCategoria && coincideBusqueda;

                recurso.elemento.classList.toggle(
                    "bsi-recurso-oculto",
                    !mostrar,
                );

                if (mostrar) {
                    visibles++;
                }
            });

            /* OCULTAR SECCIONES SIN COINCIDENCIAS */

            secciones.forEach((seccion) => {
                const contieneVisibles = recursos.some(
                    (recurso) =>
                        seccion.contains(recurso.elemento) &&
                        !recurso.elemento.classList.contains(
                            "bsi-recurso-oculto",
                        ),
                );

                seccion.classList.toggle(
                    "bsi-seccion-oculta",
                    !contieneVisibles,
                );
            });

            /* ACTUALIZAR CONTADOR */

            contador.textContent = `${visibles} de ${recursos.length} recursos`;

            /* MOSTRAR MENSAJE SIN RESULTADOS */

            sinResultados.hidden = visibles !== 0;

            actualizarBotones();
        }

        /* RESTABLECER FILTROS */

        function restablecerFiltros() {
            categoriaActual = "todos";

            campoBusqueda.value = "";

            aplicarFiltros();
        }

        /* EVENTO DE BÚSQUEDA INSTANTÁNEA */

        campoBusqueda.addEventListener("input", aplicarFiltros);

        /* EVENTOS DE CATEGORÍAS */

        botonesFiltro.forEach((boton) => {
            boton.addEventListener("click", function () {
                categoriaActual = this.dataset.filtro;

                aplicarFiltros();
            });
        });

        /* EVENTOS DE RESTABLECIMIENTO */

        botonRestablecer.addEventListener("click", restablecerFiltros);

        botonVerTodos.addEventListener("click", restablecerFiltros);

        /* INICIALIZAR BUSCADOR */

        aplicarFiltros();

        /* DIAGNÓSTICO TÉCNICO */

        console.info(
            "BeyondSentIA: buscador inicializado.",
            recursos.length + " recursos detectados.",
        );
    }

    /* ESPERAR A QUE EL DOCUMENTO ESTÉ DISPONIBLE */

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarBuscadorRecursos);
    } else {
        iniciarBuscadorRecursos();
    }
})();
