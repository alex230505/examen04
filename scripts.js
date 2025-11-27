$(document).ready(function() {
    // Banner animado con jQuery
    let slideActual = 0;
    const slides = $('.banner-slide');
    const totalSlides = slides.length;
    
    function mostrarSiguienteSlide() {
        // Ocultar slide actual
        slides.eq(slideActual).removeClass('activo');
        
        // Calcular siguiente slide
        slideActual = (slideActual + 1) % totalSlides;
        
        // Mostrar nuevo slide
        slides.eq(slideActual).addClass('activo');
    }
    
    // Cambiar slide cada 4 segundos
    setInterval(mostrarSiguienteSlide, 4000);
    
    // Animación adicional para el formulario
    $('.formulario-viaje input').focus(function() {
        $(this).css('background-color', '#f0f8ff');
    });
    
    $('.formulario-viaje input').blur(function() {
        $(this).css('background-color', 'white');
    });
    
    // Validación básica del formulario
    $('.formulario-viaje').submit(function(e) {
        e.preventDefault();
        alert('¡Gracias por tu solicitud! Te contactaremos pronto.');
        this.reset();
    });
});