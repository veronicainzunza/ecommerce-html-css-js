const contenedor = document.getElementById("lista-carrito");
const totalHTML = document.getElementById("total");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function renderCarrito() {
    contenedor.innerHTML = "";
    let total = 0;

    if (carrito.length === 0) {
        contenedor.innerHTML = "<p>El carrito está vacío</p>";
        totalHTML.textContent = "";
        return;
    }

    carrito.forEach((producto, index) => {
        const precioNumero = parseInt(
            producto.precio.replace("$", "").replace(".", "")
        );
        total += precioNumero * producto.cantidad;

        contenedor.innerHTML += `
            <div class="card mb-3">
                <div class="row g-0 align-items-center">
                    <div class="col-md-2">
                        <img src="${producto.imagen}" class="img-fluid rounded">
                    </div>
                    <div class="col-md-5">
                        <h5>${producto.nombre}</h5>
                    </div>
                    <div class="col-md-3 text-end">
                        <strong>${producto.precio}</strong>
                    </div>
                    <div class="col-md-2 text-end">
                        <button class="btn btn-danger btn-sm" onclick="eliminarProducto(${index})">
                            Eliminar
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    totalHTML.textContent = "Total: $" + total.toLocaleString("es-CL");
}

function eliminarProducto(index) {
    carrito.splice(index, 1);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    renderCarrito();
}

// Render inicial
renderCarrito();
