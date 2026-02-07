// Tooltip a modo de efecto visual sobre botón
$(function () {
    let tooltip;
    const $btnIngresar = $("#btn-ingresar");

    // Evento cuando el mouse entra al botón
    $btnIngresar.on("mouseenter", function () {
        if (!tooltip) {
            tooltip = new bootstrap.Tooltip(this, {
                title: "¡Qué bueno verte! Presiona aquí para continuar.",
                placement: "top",
                trigger: "manual"
            });
        }
        tooltip.show();
    });

    // Evento cuando el mouse sale del botón
    $btnIngresar.on("mouseleave", function () {
        if (tooltip) {
            tooltip.hide();
        }
    });

    // Evento de click 
    $btnIngresar.on("click", function () {
        window.location.href = "/assets/pages/login.html";
    });
});