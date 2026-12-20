/* ==========================================
   BEYONDSENTIA
   Más allá del algoritmo
   Archivo: main.js
   Funcionalidades principales
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    const html = document.documentElement;

    const btnTema = document.getElementById("btnTema");
    const btnMenu = document.getElementById("btnMenu");
    const navMenu = document.getElementById("navMenu");
    const btnArriba = document.getElementById("btnArriba");

    /* ======================================
       01. MODO CLARO Y OSCURO
    ====================================== */

    let temaGuardado = null;

    try {
        temaGuardado = localStorage.getItem("beyondsentia-tema");
    } catch (error) {
        console.warn("No fue posible recuperar el tema.");
    }

    function aplicarTema(tema) {
        html.setAttribute("data-theme", tema);

        if (btnTema) {
            const modoOscuro = tema === "dark";

            btnTema.textContent = modoOscuro ? "☀" : "☾";

            btnTema.setAttribute(
                "aria-label",
                modoOscuro ? "Activar modo claro" : "Activar modo oscuro",
            );

            btnTema.title = modoOscuro
                ? "Activar modo claro"
                : "Activar modo oscuro";
        }
    }

    // Recuperar la preferencia del estudiante

    aplicarTema(temaGuardado === "light" ? "light" : "dark");

    // Cambiar el tema al presionar el botón

    if (btnTema) {
        btnTema.addEventListener("click", () => {
            const temaActual = html.getAttribute("data-theme");

            const nuevoTema = temaActual === "dark" ? "light" : "dark";

            aplicarTema(nuevoTema);

            try {
                localStorage.setItem("beyondsentia-tema", nuevoTema);
            } catch (error) {
                console.warn("No fue posible guardar el tema.");
            }
        });
    }

    /* ======================================
       02. MENÚ RESPONSIVE
    ====================================== */

    function cerrarMenu() {
        if (!btnMenu || !navMenu) return;

        navMenu.classList.remove("abierto");

        btnMenu.textContent = "☰";

        btnMenu.setAttribute("aria-expanded", "false");
        btnMenu.setAttribute("aria-label", "Abrir menú");

        btnMenu.title = "Abrir menú";
    }

    if (btnMenu && navMenu) {
        btnMenu.addEventListener("click", () => {
            const abierto = navMenu.classList.toggle("abierto");

            btnMenu.textContent = abierto ? "✕" : "☰";

            btnMenu.setAttribute("aria-expanded", String(abierto));

            btnMenu.setAttribute(
                "aria-label",
                abierto ? "Cerrar menú" : "Abrir menú",
            );

            btnMenu.title = abierto ? "Cerrar menú" : "Abrir menú";
        });

        /* Cerrar menú al seleccionar un enlace */

        navMenu.querySelectorAll("a").forEach((enlace) => {
            enlace.addEventListener("click", cerrarMenu);
        });

        /* Cerrar menú al hacer clic fuera */

        document.addEventListener("click", (evento) => {
            const clicEnMenu = navMenu.contains(evento.target);
            const clicEnBoton = btnMenu.contains(evento.target);

            if (!clicEnMenu && !clicEnBoton) {
                cerrarMenu();
            }
        });

        /* Cerrar menú con la tecla Escape */

        document.addEventListener("keydown", (evento) => {
            if (
                evento.key === "Escape" &&
                navMenu.classList.contains("abierto")
            ) {
                cerrarMenu();
                btnMenu.focus();
            }
        });

        /* Restaurar menú en computadoras */

        window.addEventListener("resize", () => {
            if (window.innerWidth > 900) {
                cerrarMenu();
            }
        });
    }

    /* ======================================
       03. BOTÓN VOLVER ARRIBA
    ====================================== */

    if (btnArriba) {
        function actualizarBotonArriba() {
            btnArriba.hidden = window.scrollY < 400;
        }

        window.addEventListener("scroll", actualizarBotonArriba, {
            passive: true,
        });

        actualizarBotonArriba();

        btnArriba.addEventListener("click", () => {
            const reducirMovimiento = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
            ).matches;

            window.scrollTo({
                top: 0,
                behavior: reducirMovimiento ? "auto" : "smooth",
            });
        });

        btnArriba.title = "Volver arriba";
    }

    /* ======================================
       04. CONFIRMACIÓN DEL SISTEMA
    ====================================== */

    console.log("BeyondSentIA | Sistema inicializado correctamente.");

    console.log("Modo claro y oscuro: disponible.");

    console.log("Menú responsive y navegación: inicializados.");

    console.log("Botón volver arriba: inicializado.");
});

/* ==========================================
   FIN DE FUNCIONALIDADES PRINCIPALES
========================================== */
