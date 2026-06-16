// Nuestro archivador de datos (El Objeto)
const pistaMusical = {
    nombre: "Crimen",
    artista: "Gustavo Cerati",
    album: "Ahí Vamos",
    estado: "▶ Reproduciendo ahora..."
};

// Esperamos a que el HTML cargue completamente
document.addEventListener("DOMContentLoaded", () => {
    
    // Buscamos los elementos en el HTML
    const tituloElemento = document.getElementById("titulo");
    const infoElemento = document.getElementById("info");
    const tarjetaElemento = document.getElementById("tarjeta-reproductor");

    // Le decimos a JS: "Cuando alguien haga CLIC en la tarjeta, ejecuta esto:"
    tarjetaElemento.addEventListener("click", () => {
        
        // 1. Cambiamos los textos por los datos de la canción
        tituloElemento.textContent = pistaMusical.nombre;
        infoElemento.textContent = `${pistaMusical.estado} | ${pistaMusical.artista} (${pistaMusical.album})`;
        
        // 2. ¡Hacemos algo extra! Cambiamos el color del borde y el texto desde JavaScript
        tarjetaElemento.style.borderColor = "#ff0055";
        tituloElemento.style.color = "#ff0055";
    });

});