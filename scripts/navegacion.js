/* ========================================
   NAVEGACION POR APARTADOS
   CRAZY TEKKEN
======================================== */

// Esperamos a que el HTML esté completamente cargado.
document.addEventListener("DOMContentLoaded", () => {

    // Buscamos todas las secciones que pueden mostrarse.
    const vistas = document.querySelectorAll("[data-vista]");

    // Buscamos los enlaces del menú.
    const enlacesMenu = document.querySelectorAll(".header__link");

    // Mostramos un aviso si no encontramos elementos.
    if (vistas.length === 0 || enlacesMenu.length === 0) {
        alert("Error: no se encontraron las secciones o los enlaces del menú.");
        return;
    }

    // Función para cambiar el apartado visible.
    function cambiarVista(nombreVista) {

        // Ocultamos todas las secciones.
        vistas.forEach(vista => {
            vista.hidden = vista.dataset.vista !== nombreVista;
        });

        // Marcamos el enlace seleccionado.
        enlacesMenu.forEach(enlace => {
            const destino = enlace.getAttribute("href").replace("#", "");

            enlace.classList.toggle("vista-activa", destino === nombreVista);
        });

        // Regresamos arriba de la página.
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    // Activamos el cambio al hacer clic en cada enlace.
    enlacesMenu.forEach(enlace => {

        enlace.addEventListener("click", evento => {

            evento.preventDefault();

            const destino = enlace.getAttribute("href").replace("#", "");

            cambiarVista(destino);
        });
    });

    // Al iniciar, mostramos Inicio.
    cambiarVista("inicio");

    alert("Navegación cargada correctamente. Secciones: " + vistas.length);
});