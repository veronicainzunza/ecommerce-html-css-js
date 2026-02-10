// Obtener el id desde la URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// Base simple de productos
const productos = {
    blusa: {
        nombre: "Blusa Mujer",
        imagen: "assets/img/blusa_1.jpg",
        descripcion: "Blusa de algodón, cómoda y elegante.",
        precio: "$19.990"
    },
    jeansMujer: {
        nombre: "Jeans Mujer",
        imagen: "assets/img/jeans_1.jpg",
        descripcion: "Jeans clásico de tiro alto.",
        precio: "$24.990"
    },
    vestidos: {
        nombre: "Vestidos Mujer",
        imagen: "assets/img/vestidos_1.jpg",
        descripcion: "Vestido clásico de primavera.",
        precio: "$30.000"
    },
    pantalones: {
        nombre: "Pantalones Mujer",
        imagen: "assets/img/pantalones_1.jpg",
        descripcion: "Pantalon clásico de tiro alto.",
        precio: "$30.000"
    },
    jeansHombre: {
        nombre: "Jeans Hombre",
        imagen: "assets/img/jeans_2.jpg",
        descripcion: "Jeans clásico de tiro alto.",
        precio: "$25.000"
    },
    camisas: {
        nombre: "Camisas Hombre",
        imagen: "assets/img/camisas.jpg",
        descripcion: "Camisas de algodón, cómoda y elegante.",
        precio: "$25.000"
    },
    poleras: {
        nombre: "Poleras Hombre",
        imagen: "assets/img/poleras.jpg",
        descripcion: "Poleras de algodón, cómoda y elegante.",
        precio: "$15.000"
    },
    terno: {
        nombre: "Terno Hombre",
        imagen: "assets/img/terno.jpg",
        descripcion: "Terno formal ideal para ocasiones especiales.",
        precio: "$79.990"
    }
};

// Cargar producto
const producto = productos[id];

if (producto) {
    document.getElementById("producto-nombre").textContent = producto.nombre;
    document.getElementById("producto-imagen").src = producto.imagen;
    document.getElementById("producto-descripcion").textContent = producto.descripcion;
    document.getElementById("producto-precio").textContent = producto.precio;
}

//carrito

const btnAgregar = document.getElementById("btn-agregar");
const btnIrCarrito = document.getElementById("btn-ir-carrito");

btnAgregar.addEventListener("click", () => {

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    carrito.push({
        id: id,
        nombre: producto.nombre,
        precio: producto.precio,
        imagen: producto.imagen,
        cantidad: 1
    });

    localStorage.setItem("carrito", JSON.stringify(carrito));

    alert("Producto agregado al carrito 🛒");

    btnIrCarrito.classList.remove("d-none");
});
