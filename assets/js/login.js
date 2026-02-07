// tooltip a modo de efecto visual sobre ambos botones
$(function () {

    let tooltipIngresar;
    let tooltipRegister;

    // tooltip hover para boton ingresar 
    $("#btn-ingresar").on("mouseenter", function () {
        if (!tooltipIngresar) {
            tooltipIngresar = new bootstrap.Tooltip(this, {
                title: "¡Hola! Ingresa a tu Wallet Digital",
                placement: "top",
                trigger: "manual"
            });
        }
        tooltipIngresar.show();
    })
        .on("mouseleave", function () {
            tooltipIngresar.hide();
        });



    // tooltip hover para boton registrar   
    $("#btn-register").on("mouseenter", function () {
        if (!tooltipRegister) {
            tooltipRegister = new bootstrap.Tooltip(this, {
                title: "Crea una cuenta nueva para vivir la experiencia.",
                placement: "top",
                trigger: "manual"
            });
        }
        tooltipRegister.show();
    })
        .on("mouseleave", function () {
            tooltipRegister.hide();
        })
        .on("click", function () {
            window.location.href = "/assets/pages/register.html";
        });

});


/////////////////////////////////////////////////////////////

// Usuario Base
const USUARIO_BASE = {
    username: "Caroly91",
    email: "psicopedagogiaconcarol@gmail.com",
    password: "12345"
};

//submit login
$("#loginForm").on("submit", function (e) {
    e.preventDefault();

    const usuarioIngresado = $("#user").val().trim();
    const passwordIngresado = $("#password").val().trim();

    // validar usuario base
    const esUsuarioBase =
        (usuarioIngresado === USUARIO_BASE.username ||
            usuarioIngresado === USUARIO_BASE.email) &&
        passwordIngresado === USUARIO_BASE.password;

    if (esUsuarioBase) {
        alert("¡Login exitoso!");

        localStorage.setItem("activeUser", JSON.stringify(USUARIO_BASE));
        window.location.href = "menu.html";
        return;
    }


    // Validar usuarios registrados
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const usuarioEncontrado = users.find(user =>
        (user.username === usuarioIngresado || user.email === usuarioIngresado) &&
        user.password === passwordIngresado
    );

    if (usuarioEncontrado) {
        alert(`¡Bienvenid@ a Alke Wallet ${usuarioEncontrado.firstName}!`);

        localStorage.setItem("activeUser", JSON.stringify(usuarioEncontrado));
        window.location.href = "menu.html";
    } else {
        alert("Usuario o contraseña incorrectos");
    }
});
