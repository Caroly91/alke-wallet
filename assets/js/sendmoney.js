// DATOS
// Cargar contactos desde localStorage o usar predefinidos
let contactos = JSON.parse(localStorage.getItem("contactos")) || [
    { nombre: "Juan Pérez", cbu: "123456789", alias: "juanp", banco: "Banco A" },
    { nombre: "María González", cbu: "987654321", alias: "mariag", banco: "Banco B" },
    { nombre: "Pedro Soto", cbu: "112233445", alias: "pedros", banco: "Banco C" }
];

// Guardar saldo inicial si no existe
let saldo = parseInt(localStorage.getItem("saldo")) || 500000;
localStorage.setItem("saldo", saldo);

// Variable para contacto seleccionado
let contactoSeleccionado = null;

// FUNCIONES
// Mostrar contactos según filtro
function renderContactos(filtro = "") {
    $("#listaContactos").empty();

    contactos.forEach((c, index) => {
        if (c.nombre.toLowerCase().includes(filtro.toLowerCase())) {
            $("#listaContactos").append(`
                <li class="list-group-item list-group-item-action" data-index="${index}">
                    <div class="d-flex justify-content-between align-items-center">
                        <span>${c.nombre}</span>
                        <a class="btn btn-sm btn-outline-info" data-bs-toggle="collapse" href="#collapse${index}" role="button">
                            Detalles
                        </a>
                    </div>
                    <div class="collapse mt-2" id="collapse${index}">
                        <div class="card card-body py-2 px-3">
                            <p class="mb-1"><strong>CBU:</strong> ${c.cbu}</p>
                            <p class="mb-1"><strong>Alias:</strong> ${c.alias}</p>
                            <p class="mb-0"><strong>Banco:</strong> ${c.banco}</p>
                        </div>
                    </div>
                </li>
            `);
        }
    });

    // Inicializar collapse dinámicos
    var collapseElements = document.querySelectorAll('#listaContactos .collapse');
    collapseElements.forEach(function (el) {
        new bootstrap.Collapse(el, { toggle: false });
    });
}

// Renderizar todos los contactos al inicio
renderContactos();

// EVENTOS
// Seleccionar contacto (sin interferir con botón collapse)
$(document).on("click", "#listaContactos li", function (e) {
    if ($(e.target).hasClass('btn')) return; // Ignorar click en botones "Detalles"

    const index = $(this).data("index");
    contactoSeleccionado = contactos[index];

    $("#listaContactos li").removeClass("active");
    $(this).addClass("active");

    $("#contactoConfirm").text(contactoSeleccionado.nombre);
    $("#montoTransfer").val("");
    $("#confirmTransferModal").modal("show");
});

// Buscar contactos
$("#searchInput").on("input", function () {
    renderContactos($(this).val());
});

// Agregar nuevo contacto
$("#newContactForm").on("submit", function (e) {
    e.preventDefault();

    const nuevo = {
        nombre: $("#contactName").val().trim(),
        cbu: $("#contactCBU").val().trim(),
        alias: $("#contactAlias").val().trim(),
        banco: $("#contactBank").val().trim()
    };

    contactos.push(nuevo);
    localStorage.setItem("contactos", JSON.stringify(contactos));
    renderContactos($("#searchInput").val());

    $(this).trigger("reset");
    $("#addContactModal").modal("hide");

    // Registrar movimiento "Nuevo contacto" con fecha
    let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];
    movimientos.push({
        tipo: "Nuevo contacto",
        detalle: `Se agregó a ${nuevo.nombre}`,
        monto: 0,
        fecha: new Date().toISOString()
    });
    localStorage.setItem("movimientos", JSON.stringify(movimientos));
});

// Confirmar transferencia
$("#btnConfirmTransfer").on("click", function () {
    const monto = parseInt($("#montoTransfer").val());

    if (!contactoSeleccionado) {
        alert("Selecciona un contacto primero");
        return;
    }
    if (isNaN(monto) || monto <= 0) {
        alert("Ingresa un monto válido");
        return;
    }
    if (monto > saldo) {
        alert("Saldo insuficiente");
        return;
    }

    // Actualizar saldo
    saldo -= monto;
    localStorage.setItem("saldo", saldo);

    // Registrar movimiento "Transferencia" con fecha
    let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];
    movimientos.push({
        tipo: "Transferencia",
        detalle: `Envío de dinero a ${contactoSeleccionado.nombre}`,
        monto: -monto,
        fecha: new Date().toISOString()
    });
    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    alert("Transferencia realizada con éxito");

    // Cerrar modal
    $("#confirmTransferModal").modal("hide");

    // Reset visual
    contactoSeleccionado = null;
    $("#montoTransfer").val("");
    $("#listaContactos li").removeClass("active");
});

// Volver al menú
$("#voucherSalir").on("click", function () {
    window.location.href = "menu.html";
});