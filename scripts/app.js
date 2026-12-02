
/* ========================================
   CRAZY TEKKEN
   LOGICA PRINCIPAL DE LA PAGINA
======================================== */

let personajes = [];

const listaPersonajes = document.getElementById("lista-personajes");
const buscador = document.getElementById("buscador");

const menu = document.getElementById("menu");
const menuToggle = document.getElementById("menu-toggle");


// ========================================
// ESCAPAR CARACTERES ESPECIALES
// ========================================

function escaparHTML(texto) {

    return String(texto ?? "").replace(/[&<>"']/g, caracter => {

        const caracteres = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return caracteres[caracter];
    });
}


// ========================================
// OBTENER DATOS DEL PERSONAJE
// ========================================

function obtenerDato(personaje, propiedades) {

    for (const propiedad of propiedades) {

        const valor = personaje[propiedad];

        if (valor !== undefined && valor !== null && valor !== "") {

            return Array.isArray(valor)
                ? valor.join(", ")
                : String(valor);
        }
    }

    return "No disponible";
}


// ========================================
// CREAR TARJETA DE PERSONAJE
// ========================================

function crearTarjeta(personaje) {

    // Buscamos la posición del personaje en el catálogo original.
    const indice = personajes.indexOf(personaje);

    return `
        <article
            class="card"
            data-personaje="${indice}"
            tabindex="0"
            role="button"
            aria-label="Ver características de ${escaparHTML(personaje.nombre)}"
        >

            <img
                class="card__imagen"
                src="${escaparHTML(personaje.imagen)}"
                alt="Imagen de ${escaparHTML(personaje.nombre)}"
                loading="lazy"
                onerror="this.style.display='none'"
            >

            <div class="card__contenido">

                <h3 class="card__titulo">
                    ${escaparHTML(personaje.nombre)}
                </h3>

                <p class="card__genero">
                    <strong>Nombre completo:</strong>
                    ${escaparHTML(personaje.nombreCompleto)}
                </p>

                <p class="card__genero">
                    <strong>Alias:</strong>
                    ${escaparHTML(
                        Array.isArray(personaje.alias)
                            ? personaje.alias.join(", ") || "No disponible"
                            : personaje.alias || "No disponible"
                    )}
                </p>

                <span class="card__detalle">
                    VER CARACTERÍSTICAS
                </span>

            </div>

        </article>
    `;
}


// ========================================
// MOSTRAR PERSONAJES
// ========================================

function mostrarPersonajes(lista) {

    if (!listaPersonajes) return;

    if (lista.length === 0) {

        listaPersonajes.textContent =
            "No se encontraron personajes.";

        return;
    }

    listaPersonajes.innerHTML = lista
        .map(crearTarjeta)
        .join("");
}


// ========================================
// CREAR VENTANA DE DETALLES
// ========================================

function crearVentanaDetalles() {

    const ventana = document.createElement("div");

    ventana.id = "ventana-personaje";
    ventana.className = "personaje-modal";
    ventana.hidden = true;

    ventana.innerHTML = `

        <div
            class="personaje-modal__contenido"
            role="dialog"
            aria-modal="true"
            aria-labelledby="detalle-nombre"
        >

            <button
                type="button"
                class="personaje-modal__cerrar"
                id="cerrar-personaje"
                aria-label="Cerrar ventana"
            >
                &times;
            </button>

            <div class="personaje-modal__imagen-contenedor">

                <img
                    id="detalle-imagen"
                    class="personaje-modal__imagen"
                    src=""
                    alt=""
                >

            </div>

            <div class="personaje-modal__informacion">

                <p class="personaje-modal__etiqueta">
                    FICHA DEL LUCHADOR
                </p>

                <h2 id="detalle-nombre"></h2>

                <p id="detalle-nombre-completo"></p>

                <p id="detalle-alias"></p>

                <div class="personaje-modal__caracteristicas">

                    <div class="personaje-modal__dato">
                        <span>Estilo de combate</span>
                        <strong id="detalle-estilo"></strong>
                    </div>

                    <div class="personaje-modal__dato">
                        <span>Nacionalidad</span>
                        <strong id="detalle-nacionalidad"></strong>
                    </div>

                    <div class="personaje-modal__dato">
                        <span>Altura</span>
                        <strong id="detalle-altura"></strong>
                    </div>

                    <div class="personaje-modal__dato">
                        <span>Peso</span>
                        <strong id="detalle-peso"></strong>
                    </div>

                </div>

            </div>

        </div>

    `;

    document.body.appendChild(ventana);

    return ventana;
}


// ========================================
// INICIALIZAR VENTANA DE DETALLES
// ========================================

const ventanaPersonaje = crearVentanaDetalles();

const imagenDetalle = document.getElementById("detalle-imagen");
const cerrarPersonaje = document.getElementById("cerrar-personaje");

let elementoAnterior = null;


// ========================================
// ABRIR DETALLES DEL PERSONAJE
// ========================================

function abrirDetalles(personaje) {

    if (!personaje) return;

    // Guardamos el elemento que tenía el foco.
    elementoAnterior = document.activeElement;

    // Colocamos la imagen del personaje.
    imagenDetalle.src = personaje.imagen || "";
    imagenDetalle.alt = "Imagen de " + (personaje.nombre || "personaje");

    imagenDetalle.onerror = function () {
        this.style.display = "none";
    };

    imagenDetalle.style.display = "block";

    // Mostramos la información principal.
    document.getElementById("detalle-nombre").textContent =
        personaje.nombre || "Personaje";

    document.getElementById("detalle-nombre-completo").textContent =
        "Nombre completo: " +
        obtenerDato(personaje, ["nombreCompleto", "longName", "LongName"]);

    document.getElementById("detalle-alias").textContent =
        "Alias: " +
        obtenerDato(personaje, ["alias", "aliases", "Alias"]);

    // Mostramos las características disponibles en la API.
    document.getElementById("detalle-estilo").textContent =
        obtenerDato(personaje, [
            "estiloCombate",
            "estiloLucha",
            "fightingStyle",
            "FightingStyle"
        ]);

    document.getElementById("detalle-nacionalidad").textContent =
        obtenerDato(personaje, [
            "nacionalidad",
            "nationality",
            "Nationality"
        ]);

    document.getElementById("detalle-altura").textContent =
        obtenerDato(personaje, [
            "altura",
            "height",
            "Height"
        ]);

    document.getElementById("detalle-peso").textContent =
        obtenerDato(personaje, [
            "peso",
            "weight",
            "Weight"
        ]);

    // Mostramos la ventana.
    ventanaPersonaje.hidden = false;

    // Evitamos que la página se desplace detrás de la ventana.
    document.body.classList.add("modal-abierto");

    // Colocamos el foco en el botón cerrar.
    cerrarPersonaje.focus();
}


// ========================================
// CERRAR DETALLES DEL PERSONAJE
// ========================================

function cerrarDetalles() {

    ventanaPersonaje.hidden = true;

    document.body.classList.remove("modal-abierto");

    // Devolvemos el foco al elemento anterior.
    if (elementoAnterior) {
        elementoAnterior.focus();
    }
}


// ========================================
// EVENTOS DE LAS TARJETAS
// ========================================

if (listaPersonajes) {

    // Detectamos los clics en las tarjetas.
    listaPersonajes.addEventListener("click", evento => {

        const tarjeta = evento.target.closest(".card");

        if (!tarjeta) return;

        const indice = Number(tarjeta.dataset.personaje);

        abrirDetalles(personajes[indice]);
    });

    // Permitimos abrir las tarjetas con Enter o espacio.
    listaPersonajes.addEventListener("keydown", evento => {

        if (evento.key !== "Enter" && evento.key !== " ") {
            return;
        }

        const tarjeta = evento.target.closest(".card");

        if (!tarjeta) return;

        evento.preventDefault();

        const indice = Number(tarjeta.dataset.personaje);

        abrirDetalles(personajes[indice]);
    });
}


// ========================================
// EVENTOS PARA CERRAR LA VENTANA
// ========================================

// Botón de cerrar.
cerrarPersonaje.addEventListener("click", cerrarDetalles);

// Cerrar al pulsar fuera del contenido.
ventanaPersonaje.addEventListener("click", evento => {

    if (evento.target === ventanaPersonaje) {
        cerrarDetalles();
    }
});

// Cerrar con la tecla Escape.
document.addEventListener("keydown", evento => {

    if (evento.key === "Escape" && !ventanaPersonaje.hidden) {
        cerrarDetalles();
    }
});


// ========================================
// BUSCAR PERSONAJES
// ========================================

function filtrarPersonajes() {

    const texto = buscador.value.toLowerCase().trim();

    const resultado = personajes.filter(personaje => {

        const nombre = (personaje.nombre || "").toLowerCase();

        const nombreCompleto =
            (personaje.nombreCompleto || "").toLowerCase();

        const alias = Array.isArray(personaje.alias)
            ? personaje.alias.join(" ").toLowerCase()
            : String(personaje.alias || "").toLowerCase();

        return nombre.includes(texto) ||
               nombreCompleto.includes(texto) ||
               alias.includes(texto);
    });

    mostrarPersonajes(resultado);
}


// ========================================
// EVENTO DEL BUSCADOR
// ========================================

if (buscador) {
    buscador.addEventListener("input", filtrarPersonajes);
}


// ========================================
// MENU RESPONSIVE
// ========================================

if (menuToggle && menu) {

    menuToggle.addEventListener("click", function() {

        const abierto = menu.classList.toggle(
            "header__nav--abierto"
        );

        menuToggle.setAttribute("aria-expanded", abierto);
    });
}


// ========================================
// ENLACES DEL MENU
// ========================================

document.querySelectorAll(".header__link").forEach(enlace => {

    enlace.addEventListener("click", function() {

        document.querySelectorAll(".header__link").forEach(item => {
            item.classList.remove("header__link--activo");
        });

        enlace.classList.add("header__link--activo");

        if (menu && menuToggle) {

            menu.classList.remove("header__nav--abierto");

            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
});


// ========================================
// CARGAR PERSONAJES DESDE LA API
// ========================================

async function iniciarPagina() {

    if (!listaPersonajes) return;

    listaPersonajes.textContent =
        "Cargando luchadores de Tekken 8...";

    try {

        personajes = await obtenerPersonajesAPI();

        if (!personajes || personajes.length === 0) {

            listaPersonajes.textContent =
                "No se pudieron cargar los personajes.";

            return;
        }

        mostrarPersonajes(personajes);

        console.log("Personajes cargados:", personajes.length);

    } catch (error) {

        console.error("Error al iniciar la página:", error);

        listaPersonajes.textContent =
            "Ocurrió un error al cargar los personajes.";
    }
}


// ========================================
// INICIAR PAGINA
// ========================================

iniciarPagina();
