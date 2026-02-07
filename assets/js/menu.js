$(document).ready(function () {
    const $saldo = $("#saldo");
    const $tarjeta = $(".tarjeta-credito");
    const $message = $("#redirectMessage");
    const menuButtons = $(".menu-btn");
    const nombreElemento = $("#usuario-nombre");

    // Función para actualizar saldo desde localStorage
    function actualizarSaldo() {
        let saldoActual = parseInt(localStorage.getItem("saldo")) || 500000;
        $saldo.text(saldoActual.toLocaleString('es-CL'));
    }

    // Actualizamos al cargar la página
    actualizarSaldo();

    // Escuchar cambios en localStorage
    $(window).on("storage", function () {
        actualizarSaldo();
    });

    // Botones del menú con mensaje y redirección
    const screenRoutes = {
        "Depositar": "deposit.html",
        "Enviar Dinero": "sendmoney.html",
        "Últimos Movimientos": "transactions.html"
    };

    menuButtons.each(function () {
        $(this).on("click", function () {
            const screen = $(this).data("screen");

            // Mostrar mensaje de redirección
            if ($message.length) {
                $message.text(`Redirigiendo a "${screen}"...`).show();
            }

            // Redirigir después de 1 segundo
            setTimeout(() => {
                if (screenRoutes[screen]) {
                    window.location.href = screenRoutes[screen];
                }
            }, 1000);
        });
    });

    // Mostrar nombre completo del usuario activo en la tarjeta
    const activeUser = JSON.parse(localStorage.getItem("activeUser"));

    if (nombreElemento.length) {
        if (activeUser) {
            const nombreCompleto = [activeUser.firstName, activeUser.lastName].filter(Boolean).join(" ");
            nombreElemento.text(nombreCompleto || activeUser.username || "Usuario");
        } else {
            nombreElemento.text("Usuario");
        }
    }

    // Hover dinámico con gradiente
    $tarjeta.hover(
        function() { // mouse sobre la tarjeta
            $(this).css("background", "linear-gradient(135deg, #a21f7b, #550443)");
        },
        function() { // retirando el mouse
            $(this).css("background", "linear-gradient(135deg, #550443, #a21f7b)");
        }
    );
});