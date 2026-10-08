// Verificación de conexión
console.log('✅ JavaScript conectado correctamente');

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Quality Remodel - Sitio cargado');

    // 1. Verificar si la librería Swiper está cargada en esta página
    // 2. Verificar si existe un elemento con la clase .mySwiper en el HTML actual
    const swiperElement = document.querySelector('.mySwiper');

    if (typeof Swiper !== 'undefined' && swiperElement) {
        const swiper = new Swiper(".mySwiper", {
            loop: true,               // Infinito
            autoplay: {
                delay: 6500,          // Cambia cada 6.5 segundos
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            effect: "fade",           // Efecto elegante de desvanecido
            fadeEffect: {
                crossFade: true
            },
        });
        console.log('✨ Swiper inicializado en esta página');
    } else {
        // Si la página no tiene carrusel o no usa Swiper, no hace nada y no lanza ningún error
        console.log('ℹ️ Esta página no requiere carrusel Swiper');
    }
});