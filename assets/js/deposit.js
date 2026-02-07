// tooltip a modo de efecto visual
$(function () {

    let tooltip;

    $("#depositForm").on("mouseenter", function () {

        if (!tooltip) {
            tooltip = new bootstrap.Tooltip(this, {
                title: "¡Déposita entre tus cuentas!.",
                placement: "top",
                trigger: "manual"
            });
        }

        tooltip.show();
    });
})
    .on("mouseleave", function () {
        tooltipRegister.hide();
    });
    


// Saldo inicial
let saldo = parseInt(localStorage.getItem("saldo")) || 500000;
$("#saldoDisplay").text(saldo.toLocaleString("es-CL"));

// Depósito
$("#depositForm").on("submit", function (e) {
    e.preventDefault();

    let monto = parseInt($("#monto").val());

    if (isNaN(monto) || monto <= 0) {
        alert("Ingresa un monto válido");
        return;
    }

    // actualizar saldo
    saldo += monto;
    localStorage.setItem("saldo", saldo);
    $("#saldoDisplay").text(saldo.toLocaleString("es-CL"));

    // guardar movimiento con fecha para mostrar en transactions
    let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

    movimientos.push({
        tipo: "Depósito",
        monto: monto,
        fecha: new Date().toISOString()
    });

    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    alert("Depósito realizado con éxito");
    $("#monto").val("");
});