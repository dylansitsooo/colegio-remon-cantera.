document.addEventListener('DOMContentLoaded', () => {
    // ------------------------------------
    // 1. Lógica del Carrusel de Imágenes con FADE
    // ------------------------------------
    const carousel = document.querySelector('.carousel');
    const images = carousel.querySelectorAll('img');
    let currentImageIndex = 0;

    // Aseguramos que solo la primera imagen comience visible (ya debería estar en HTML)
    if (images.length > 0) {
        images[0].classList.add('active');
    }

    function showNextImage() {
        // 1. Quitar la clase 'active' de la imagen actual (inicia el fade-out)
        images[currentImageIndex].classList.remove('active');

        // 2. Calcular el índice de la siguiente imagen
        currentImageIndex = (currentImageIndex + 1) % images.length;

        // 3. Añadir la clase 'active' a la siguiente imagen (inicia el fade-in)
        images[currentImageIndex].classList.add('active');
    }

    // Iniciar la rotación del carrusel cada 5 segundos (5000 ms)
    setInterval(showNextImage, 5000);

    // ------------------------------------
    // 2. Lógica de Navegación Sticky
    // ------------------------------------
    const navbar = document.getElementById("navbar");
    const sticky = navbar.offsetTop;

    function stickyNavbar() {
      if (window.pageYOffset >= sticky) {
        // ...
      } else {
        // ...
      }
    }

    window.onscroll = stickyNavbar;
});