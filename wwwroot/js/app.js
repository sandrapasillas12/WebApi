let total = 0;

function agregar(nombre, precio) {
    let tabla = document.querySelector("#tabla tbody");

    let fila = `
        <tr>
            <td>${nombre}</td>
            <td>${precio}</td>
            <td>1</td>
            <td>${precio}</td>
        </tr>
    `;

    tabla.innerHTML += fila;

    total += precio;
    document.getElementById("total").innerText = total;
}

function pagar() {
    alert("Pago realizado: $" + total);
}
const API = "http://localhost:5292/api";

let carrito = [];
let productos = [];
let descuento = 0;
async function cargarProductos() {
    const res = await fetch(`${API}/Productos`);
    productos = await res.json();

    mostrarProductos(productos);
}
function mostrarProductos(lista) {
    let contenedor = document.querySelector(".menu");
    contenedor.innerHTML = "";

    lista.forEach(p => {
        contenedor.innerHTML += `
            <button onclick="agregarProducto(${p.id}, '${p.nombre}', ${p.precio})">
                ${p.nombre} - $${p.precio}
            </button>
        `;
    });
}
document.getElementById("buscar").addEventListener("input", e => {
    let texto = e.target.value.toLowerCase();

    let filtrados = productos.filter(p =>
        p.nombre.toLowerCase().includes(texto) ||
        p.id.toString().includes(texto)
    );

    mostrarProductos(filtrados);
});
function cambiarCantidad(id, cambio) {
    let producto = carrito.find(p => p.id === id);

    if (!producto) return;

    producto.cantidad += cambio;

    if (producto.cantidad <= 0) {
        carrito = carrito.filter(p => p.id !== id);
    }

    renderTabla();
}


function renderTabla() {
    let tabla = document.querySelector("#tabla tbody");
    tabla.innerHTML = "";

    let subtotal = 0;

    carrito.forEach(p => {
        let totalProducto = p.precio * p.cantidad;
        subtotal += totalProducto;

        tabla.innerHTML += `
            <tr>
                <td>${p.nombre}</td>
                <td>$${p.precio}</td>
                <td>
                    <button onclick="cambiarCantidad(${p.id}, -1)">-</button>
                    ${p.cantidad}
                    <button onclick="cambiarCantidad(${p.id}, 1)">+</button>
                </td>
                <td>$${totalProducto}</td>
                <td>
                    <button onclick="eliminarProducto(${p.id})">❌</button>
                </td>
            </tr>
        `;
    });

    let totalFinal = subtotal - descuento;

    document.getElementById("total").innerText = totalFinal.toFixed(2);
}


function aplicarDescuento() {
    let valor = prompt("Ingrese descuento:");

    if (valor) {
        descuento = parseFloat(valor);
        renderTabla();
    }
}
function cancelarVenta() {
    if (confirm("¿Cancelar venta?")) {
        carrito = [];
        descuento = 0;
        renderTabla();
    }
}
function imprimir() {
    let contenido = `
        <h2>Veterinaria 🐾</h2>
        <hr>
    `;

    carrito.forEach(p => {
        contenido += `
            <p>${p.nombre} x${p.cantidad} - $${p.precio * p.cantidad}</p>
        `;
    });

    contenido += `
        <hr>
        <h3>Total: $${document.getElementById("total").innerText}</h3>
    `;

    let ventana = window.open("", "", "width=300,height=600");
    ventana.document.write(contenido);
    ventana.print();
}

function eliminarProducto(id) {
    carrito = carrito.filter(p => p.id !== id);
    renderTabla();
}



async function pagar() {

    let total = carrito.reduce((sum, p) => sum + (p.precio * p.cantidad), 0) - descuento;

    const factura = {
        total: total,
        descuento: descuento,
        detalles: carrito.map(p => ({
            productoId: p.id,
            cantidad: p.cantidad,
            precio: p.precio
        }))
    };

    const res = await fetch(`${API}/Facturas`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(factura)
    });

    if (res.ok) {
        alert("Venta realizada ✅");
        cancelarVenta();
    } else {
        alert("Error ❌");
    }
}
cargarProductos();
alert("✅ Venta realizada con éxito");
function irFacturacion() {
    mostrarPantalla("facturacion");
}

function irInventario() {
    mostrarPantalla("inventario");
    cargarInventario();
}

function irVentas() {
    mostrarPantalla("ventas");
    cargarVentas();
}

function irConfiguracion() {
    mostrarPantalla("configuracion");
}
function buscarProducto() {
    let texto = document.getElementById("buscar").value.toLowerCase();

    let filtrados = productos.filter(p =>
        p.nombre.toLowerCase().includes(texto) ||
        p.id.toString().includes(texto)
    );

    mostrarProductos(filtrados);
}
function mostrarPantalla(id) {
    document.querySelectorAll(".pantalla").forEach(p => {
        p.classList.remove("activa");
    });

    document.getElementById(id).classList.add("activa");
}
async function cargarInventario() {
    const res = await fetch(`${API}/Productos`);
    const data = await res.json();

    let tabla = document.getElementById("tablaInventario");

    tabla.innerHTML = `
        <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Precio</th>
        </tr>
    `;

    data.forEach(p => {
        tabla.innerHTML += `
            <tr>
                <td>${p.id}</td>
                <td>${p.nombre}</td>
                <td>$${p.precio}</td>
            </tr>
        `;
    });
}
async function cargarVentas() {
    const res = await fetch(`${API}/Facturas`);
    const data = await res.json();

    let contenedor = document.getElementById("listaVentas");
    contenedor.innerHTML = "";

    data.forEach(f => {
        contenedor.innerHTML += `
            <div class="venta-card">
                <p>ID: ${f.id}</p>
                <p>Total: $${f.total}</p>
            </div>
        `;
    });
}
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}
async function agregarNuevoProducto() {
    let nombre = prompt("Nombre:");
    let precio = prompt("Precio:");

    await fetch(`${API}/Productos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, precio })
    });

    cargarInventario();
}
async function cargarVentas() {
    const res = await fetch(`${API}/Facturas`);
    const data = await res.json();

    let contenedor = document.getElementById("listaVentas");
    contenedor.innerHTML = "";

    data.forEach(f => {
        contenedor.innerHTML += `
            <div class="venta-card">
                <p>ID: ${f.id}</p>
                <p>Total: $${f.total}</p>
                <button onclick="verDetalle(${f.id})">Ver detalle</button>
            </div>
        `;
    });
}
async function verDetalle(id) {
    const res = await fetch(`${API}/Facturas/${id}`);
    const data = await res.json();

    alert(JSON.stringify(data, null, 2));
}
function cerrarSesion() {
    localStorage.removeItem("usuario");
    window.location.href = "/login.html";
}

