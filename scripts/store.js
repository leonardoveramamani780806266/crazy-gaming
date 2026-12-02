/* ========================================
   CRAZY TEKKEN STORE
   CATÁLOGO DE PRODUCTOS
======================================== */

// Obtenemos los elementos HTML que utilizaremos.
const storeGrid = document.getElementById("store-grid");
const storeSearch = document.getElementById("store-search");
const storeCategory = document.getElementById("store-category");

// ========================================
// LISTA DE PRODUCTOS
// ========================================

const productos = [

    {
        nombre: "Figura Jin Kazama S.H.Figuarts",
        categoria: "figuras",
        descripcion: "Figura coleccionable de Jin Kazama inspirada en Tekken 8.",
        imagen: "./assets/images/figura-jin.jpg",
        busqueda: "Tekken 8 Jin Kazama SH Figuarts figure"
    },

    {
        nombre: "Figura Kazuya Mishima S.H.Figuarts",
        categoria: "figuras",
        descripcion: "Figura de colección del poderoso Kazuya Mishima.",
        imagen: "./assets/images/figura-kazuya.jpg",
        busqueda: "Tekken 8 Kazuya Mishima SH Figuarts figure"
    },

    {
        nombre: "Collar guante de Jin Kazama",
        categoria: "accesorios",
        descripcion: "Accesorio inspirado en el diseño de Jin Kazama.",
        imagen: "./assets/images/collar-jin.jpg",
        busqueda: "Tekken 8 RockLove Jin Kazama glove necklace"
    },

    {
        nombre: "Collar guante de Kazuya",
        categoria: "accesorios",
        descripcion: "Accesorio coleccionable inspirado en Kazuya Mishima.",
        imagen: "./assets/images/collar-kazuya.jpg",
        busqueda: "Tekken 8 RockLove Kazuya Mishima glove necklace"
    },

    {
        nombre: "Letrero LED de Kazuya Mishima",
        categoria: "accesorios",
        descripcion: "Decoración luminosa inspirada en el universo Tekken.",
        imagen: "./assets/images/led-kazuya.jpg",
        busqueda: "Tekken 8 Kazuya Mishima LED neon sign"
    },

    {
        nombre: "Póster de Tekken 8",
        categoria: "posters",
        descripcion: "Decoración para los fanáticos del torneo del Puño de Hierro.",
        imagen: "./assets/images/poster-tekken.jpg",
        busqueda: "Tekken 8 poster Jin Kazuya"
    },

    {
        nombre: "Decoración Fist Meets Fate",
        categoria: "posters",
        descripcion: "Diseño decorativo inspirado en el enfrentamiento de Jin y Kazuya.",
        imagen: "./assets/images/decoracion-tekken.jpg",
        busqueda: "Tekken 8 Fist Meets Fate wall decor"
    },

    {
        nombre: "Camiseta de Tekken 8",
        categoria: "ropa",
        descripcion: "Ropa temática para los seguidores de la saga.",
        imagen: "./assets/images/camiseta-tekken.jpg",
        busqueda: "Tekken 8 official t shirt"
    }

];

// ========================================
// MOSTRAR PRODUCTOS EN LA PÁGINA
// ========================================

function mostrarProductos(listaProductos) {

    // Limpiamos el catálogo antes de mostrar los resultados.
    storeGrid.innerHTML = "";

    // Comprobamos si existen productos para mostrar.
    if (listaProductos.length === 0) {

        storeGrid.innerHTML = `
            <p class="store-loading">
                No se encontraron productos.
            </p>
        `;

        return;
    }

    // Recorremos la lista y creamos una tarjeta por producto.
    listaProductos.forEach(producto => {

        // Creamos el enlace de búsqueda correspondiente en eBay.
        const enlaceEbay =
            "https://www.ebay.com/sch/i.html?_nkw=" +
            encodeURIComponent(producto.busqueda);

        // Insertamos la tarjeta del producto en el catálogo.
        storeGrid.innerHTML += `

            <article class="store-card">

                <img
                    src="${producto.imagen}"
                    alt="${producto.nombre}"
                    loading="lazy"
                    onerror="this.onerror=null; this.src='https://placehold.co/600x400/151515/ffffff?text=Crazy+Tekken+Store';"
                >

                <div class="store-card-content">

                    <span class="store-card-category">
                        ${producto.categoria}
                    </span>

                    <h3>${producto.nombre}</h3>

                    <p>${producto.descripcion}</p>

                    <a
                        href="${enlaceEbay}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="store-button"
                    >
                        VER EN EBAY
                    </a>

                </div>

            </article>

        `;

    });

}

// ========================================
// BUSCADOR Y FILTRO DE CATEGORÍAS
// ========================================

function filtrarProductos() {

    // Obtenemos el texto escrito por el usuario.
    const texto = storeSearch.value.toLowerCase().trim();

    // Obtenemos la categoría seleccionada.
    const categoria = storeCategory.value;

    // Filtramos los productos según los criterios.
    const resultados = productos.filter(producto => {

        const coincideNombre =
            producto.nombre.toLowerCase().includes(texto);

        const coincideCategoria =
            categoria === "todos" ||
            producto.categoria === categoria;

        return coincideNombre && coincideCategoria;

    });

    // Actualizamos las tarjetas con los resultados.
    mostrarProductos(resultados);

}

// ========================================
// EVENTOS DE LOS CONTROLES
// ========================================

// Ejecutamos el filtro cuando el usuario escribe.
storeSearch.addEventListener("input", filtrarProductos);

// Ejecutamos el filtro cuando cambia la categoría.
storeCategory.addEventListener("change", filtrarProductos);

// ========================================
// INICIAR CATÁLOGO
// ========================================

// Mostramos todos los productos al abrir la tienda.
mostrarProductos(productos);
