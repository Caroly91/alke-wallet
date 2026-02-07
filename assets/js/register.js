// tooltip a modo de efecto visual sobre boton de ambos botones
$(function () {

    let tooltipRegister;
    let tooltipLogin;

    // tooltip botón registrase (hover)
    $("#btn-register").on("mouseenter", function () {
        if (!tooltipRegister) {
            tooltipRegister = new bootstrap.Tooltip(this, {
                title: "¡Quiero registrarme!",
                placement: "top",
                trigger: "manual"
            });
        }
        tooltipRegister.show();
    })
        .on("mouseleave", function () {
            tooltipRegister.hide();
        });

    // tooltip botón volver al login (hover)
    $("#btn-login").on("mouseenter", function () {
        if (!tooltipLogin) {
            tooltipLogin = new bootstrap.Tooltip(this, {
                title: "¡Listo! Volver al inicio de sesión",
                placement: "top",
                trigger: "manual"
            });
        }
        tooltipLogin.show();
    })
        .on("mouseleave", function () {
            tooltipLogin.hide();
        })

        .on("click", function () {
            window.location.href = "/assets/pages/login.html";
        });

});



/////////////////////////////////////////////////////////////

//Validación formulario de registro con Jquery
$("#registerForm").on("submit", function (e) {
    e.preventDefault(); // evita recarga de página

    const firstName = $("#firstName").val().trim();
    const lastName = $("#lastName").val().trim();
    const username = $("#username").val().trim();
    const email = $("#email").val().trim();
    const password = $("#password").val();
    const terms = $("#terms").is(":checked");


    // Validación email 
    if (!email.includes("@")) {
        $("#email").addClass("is-invalid");
        return;
    } else {
        $("#email").removeClass("is-invalid");
    }


    // Obtener usuarios existentes
    let users = JSON.parse(localStorage.getItem("users")) || [];


    // Verificar email duplicado
    const emailExists = users.some(user => user.email === email);

    if (emailExists) {
        alert("Este email ya está registrado");
        return;
    }

    // Crear nuevo usuario
    const newUser = {
        firstName,
        lastName,
        username,
        email,
        password
    };

    users.push(newUser);


    // Guardar en localStorage
    localStorage.setItem("users", JSON.stringify(users));

    alert("Usuario registrado correctamente");


    // Redirigir a login
    window.location.href = "/assets/pages/login.html";
});
