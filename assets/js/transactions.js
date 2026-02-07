$(document).ready(function () {

    const $movimientosList = $("#movimientosList");

    // Renderiza saldo
    function renderSaldo() {
        let saldo = parseInt(localStorage.getItem("saldo")) || 0;
        if ($("#saldoDisplay").length === 0) {
            $movimientosList.before(`
                <div class="mb-3 text-end fw-bold fs-5">
                    Saldo actual: $<span id="saldoDisplay">${saldo.toLocaleString('es-CL')}</span>
                </div>
            `);
        } else {
            $("#saldoDisplay").text(saldo.toLocaleString('es-CL'));
        }
    }

    // Renderiza movimientos
    function renderMovimientos() {
        const movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];
        $movimientosList.empty();

        renderSaldo(); // actualiza y muestra el saldo debajo del título

        if (movimientos.length === 0) {
            $movimientosList.html(`
                <div class="list-group-item text-center text-muted">
                    No hay movimientos registrados aún.
                </div>
            `);
            return;
        }

        [...movimientos].reverse().forEach(m => {
            const tipoClase = `tipo-${m.tipo.toLowerCase().replace(/\s+/g, '-')}`;
            const fecha = new Date(m.fecha);
            const fechaStr = fecha.toLocaleDateString('es-CL') + " " + fecha.toLocaleTimeString('es-CL');

            $movimientosList.append(`
                <div class="list-group-item list-group-item-action mb-2">
                    <div class="d-flex flex-column flex-sm-row w-100 justify-content-between gap-2">
                        <h5 class="mb-0 ${tipoClase}">${m.tipo}</h5>
                        <small class="text-muted text-sm-end">${fechaStr}</small>
                    </div>
                    <p class="mt-2 mb-1">${m.detalle}</p>
                    <small class="${m.monto < 0 ? 'text-danger' : 'text-success'} fw-semibold">
                        ${m.monto < 0 ? '-' : ''}$${Math.abs(m.monto).toLocaleString('es-CL')}
                    </small>
                </div>
            `);
        });
    }

    // Renderiza al cargar la página
    renderMovimientos();

    // Escucha cambios en localStorage 
    $(window).on('storage', renderMovimientos);

});