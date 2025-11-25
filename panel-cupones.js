// Usamos una clave específica para el admin para evitar conflictos
const STORAGE_KEY = "cupones_admin";

// Datos iniciales por si está vacío el localStorage
const cuponesPorDefecto = [
    {
      "titulo": "Habitación Sencilla",
      "descripcion": "Cama doble 🛏️\nBaño compartido 🚿\nWifi",
      "precio": 80000,
      "activo": true
    },
    {
      "titulo": "Cabaña Familiar",
      "descripcion": "2 Habitaciones 🛏️\nCocina privada 🍽️\nParqueadero 🚗\nVista a la montaña 🏔️",
      "precio": 250000,
      "activo": true
    }
];

let cupones = JSON.parse(localStorage.getItem(STORAGE_KEY)) || cuponesPorDefecto;
let modoEdicion = false; // false = creando, true = editando

// --- FUNCIONES PRINCIPALES ---

function guardarEnStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cupones));
    cargarCuponesAdmin(); // Recargar la vista
}

function cargarCuponesAdmin() {
    let contenedor = document.getElementById("listaCuponesAdmin");
    contenedor.innerHTML = "";

    if(cupones.length === 0) {
        contenedor.innerHTML = "<p>No hay cupones creados.</p>";
        return;
    }

    cupones.forEach((c, i) => {
        contenedor.innerHTML += `
            <div class="cupon-card-admin ${c.activo ? '' : 'inactivo'}">
                <h3>${c.titulo}</h3>
                <div class="descripcion-preview">${c.descripcion}</div>
                <span class="precio-tag">$${parseInt(c.precio).toLocaleString()}</span>

                <div class="admin-actions">
                    <div style="display:flex; align-items:center; gap:5px;">
                        <label class="switch">
                            <input type="checkbox" ${c.activo ? "checked" : ""} onchange="toggleEstado(${i})">
                            <span class="slider"></span>
                        </label>
                        <small>${c.activo ? "Visible" : "Oculto"}</small>
                    </div>

                    <div style="display:flex; gap:5px;">
                        <button class="btn-editar" onclick="abrirModalEditar(${i})">
                            <i class="fa-solid fa-pen-to-square"></i> Editar
                        </button>
                        <button class="btn-eliminar" onclick="eliminarCupon(${i})">
                             <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

// --- OPERACIONES CRUD ---

function toggleEstado(index) {
    cupones[index].activo = !cupones[index].activo;
    guardarEnStorage();
}

function eliminarCupon(index) {
    if(confirm("¿Estás seguro de eliminar este cupón permanentemente?")) {
        cupones.splice(index, 1);
        guardarEnStorage();
    }
}

// --- MANEJO DEL MODAL (Crear y Editar) ---

const modal = document.getElementById("modalCupon");
const tituloInput = document.getElementById("tituloInput");
const descripcionInput = document.getElementById("descripcionInput");
const precioInput = document.getElementById("precioInput");
const editIndexInput = document.getElementById("editIndex");
const modalTitle = document.getElementById("modalTitle");

function abrirModalCrear() {
    modoEdicion = false;
    modalTitle.innerText = "Crear Nuevo Cupón";
    // Limpiar formulario
    tituloInput.value = "";
    descripcionInput.value = "";
    precioInput.value = "";
    editIndexInput.value = "";
    modal.style.display = "flex";
}

function abrirModalEditar(index) {
    modoEdicion = true;
    modalTitle.innerText = "Editar Cupón Existente";
    // Llenar formulario con datos existentes
    editIndexInput.value = index;
    tituloInput.value = cupones[index].titulo;
    descripcionInput.value = cupones[index].descripcion;
    precioInput.value = cupones[index].precio;
    modal.style.display = "flex";
}

function cerrarModal() {
    modal.style.display = "none";
}

// Función unificada para guardar (sea nuevo o edición)
function guardarDatosCupon() {
    const titulo = tituloInput.value.trim();
    const descripcion = descripcionInput.value.trim();
    const precio = parseInt(precioInput.value, 10);

    if (!titulo || !descripcion || isNaN(precio)) {
        alert("Por favor completa todos los campos correctamente.");
        return;
    }

    const datosCupon = {
        titulo: titulo,
        descripcion: descripcion,
        precio: precio,
        activo: true // Por defecto los nuevos nacen activos
    };

    if (modoEdicion) {
        // Actualizar existente
        const index = parseInt(editIndexInput.value);
        datosCupon.activo = cupones[index].activo; // Mantener el estado que tenía
        cupones[index] = datosCupon;
    } else {
        // Crear nuevo (al principio de la lista)
        cupones.unshift(datosCupon);
    }

    guardarEnStorage();
    cerrarModal();
}

// Inicializar al cargar la página
document.addEventListener("DOMContentLoaded", cargarCuponesAdmin);