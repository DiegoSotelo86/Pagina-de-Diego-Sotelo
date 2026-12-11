/* ============ FORMULARIO DE GUSTOS =============== */

const form = document.getElementById("formularioGustos");

if (form) {
    form.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();

        alert("Gracias por participar, " + nombre + "!");
    });
}


/* =========== CARRITO DE COMPRAS =========== */

const tarjeta = document.getElementById("tarjetaProducto");
const seleccionar = document.getElementById("seleccionarProducto");
const retirar = document.getElementById("retirarProducto");
const mensaje = document.getElementById("mensajeProducto");
const listaCarrito = document.getElementById("listaCarrito");
const contadorCarrito = document.getElementById("contadorCarrito");
const totalCarrito = document.getElementById("totalCarrito");
const carritoVacio = document.getElementById("carritoVacio");

const precioProducto = 1500;
const nombreProducto = "Sudadera NFL minimalista";


function actualizarCarrito() {

    const cantidad = listaCarrito.children.length;
    let total = 0;

    for (const producto of listaCarrito.children) {
        total += Number(producto.dataset.precio);
    }

    contadorCarrito.textContent = cantidad;

    totalCarrito.textContent = total.toLocaleString("es-MX", {
        style: "currency",
        currency: "MXN"
    });

    carritoVacio.style.display = cantidad === 0 ? "block" : "none";

    tarjeta.classList.toggle("border", cantidad > 0);
    tarjeta.classList.toggle("border-success", cantidad > 0);
    tarjeta.classList.toggle("border-3", cantidad > 0);
}


function agregarProducto() {

    const producto = document.createElement("li");

    producto.classList.add(
        "list-group-item",
        "list-group-item-success"
    );

    producto.dataset.precio = precioProducto;

    producto.textContent = nombreProducto + " - " +
        precioProducto.toLocaleString("es-MX", {
            style: "currency",
            currency: "MXN"
        });

    listaCarrito.appendChild(producto);

    mensaje.textContent = "¡Producto agregado al carrito!";

    mensaje.classList.remove("text-danger");
    mensaje.classList.add("text-success");

    mensaje.style.display = "block";

    actualizarCarrito();
}


function retirarProducto() {

    const ultimoProducto = listaCarrito.lastElementChild;

    if (ultimoProducto) {

        ultimoProducto.remove();

        mensaje.textContent = "Producto retirado del carrito.";

        mensaje.classList.remove("text-success");
        mensaje.classList.add("text-danger");

    } else {

        mensaje.textContent = "El carrito está vacío.";

        mensaje.classList.remove("text-success");
        mensaje.classList.add("text-danger");

    }

    mensaje.style.display = "block";

    actualizarCarrito();
}


seleccionar.addEventListener("click", agregarProducto);

retirar.addEventListener("click", retirarProducto);

actualizarCarrito();


/* =========== LISTA INTERACTIVA DE PENDIENTES =========== */

const nuevaTarea = document.getElementById("nuevaTarea");

const botonAgregarTarea = document.getElementById("agregarTarea");

const botonEliminarTarea = document.getElementById("eliminarTarea");

const listaTareas = document.getElementById("listaTareas");

let numeroTarea = 4;


function hacerTareaInteractiva(tarea) {

    // Evita agregar dos veces el checkbox a una misma tarea.
    if (tarea.dataset.interactiva === "true") return;

    const texto = tarea.textContent.trim();

    tarea.textContent = "";

    tarea.dataset.interactiva = "true";

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    checkbox.classList.add("form-check-input", "me-2");

    checkbox.setAttribute(
        "aria-label",
        "Marcar actividad como terminada"
    );

    const etiqueta = document.createElement("span");

    etiqueta.textContent = texto;

    checkbox.addEventListener("change", function () {

        etiqueta.style.textDecoration =
            checkbox.checked ? "line-through" : "none";

        etiqueta.style.color =
            checkbox.checked ? "gray" : "";

    });

    tarea.appendChild(checkbox);

    tarea.appendChild(etiqueta);
}


// Convierte en interactivas las tareas que ya vienen en el HTML.

for (const tarea of listaTareas.children) {

    hacerTareaInteractiva(tarea);

}


// AGREGAR NUEVAS TAREAS

botonAgregarTarea.addEventListener("click", function () {

    const texto = nuevaTarea.value.trim();

    if (texto === "") {

        alert("Escribe un pendiente.");

        nuevaTarea.focus();

        return;
    }

    const tarea = document.createElement("li");

    tarea.id = "tarea" + numeroTarea;

    numeroTarea++;

    tarea.classList.add("list-group-item");

    tarea.textContent = texto;

    hacerTareaInteractiva(tarea);

    listaTareas.appendChild(tarea);

    nuevaTarea.value = "";

    nuevaTarea.focus();

});


// También permite agregar una tarea presionando ENTER.

nuevaTarea.addEventListener("keydown", function (evento) {

    if (evento.key === "Enter") {

        evento.preventDefault();

        botonAgregarTarea.click();

    }

});


// ELIMINAR PRIMER PENDIENTE

botonEliminarTarea.addEventListener("click", function () {

    const primeraTarea = listaTareas.firstElementChild;

    if (primeraTarea) {

        primeraTarea.remove();

    } else {

        alert("Ya no tienes pendientes.");

    }

});


/* =========== GALERÍA DE IMÁGENES (OPCIONAL) =========== */

// Este bloque solo se activa si agregas estos elementos al HTML.

const urlImagen = document.getElementById("urlImagen");

const agregarImagen = document.getElementById("agregarImagen");

const galeria = document.getElementById("contenedorGaleria");


if (urlImagen && agregarImagen && galeria) {

    agregarImagen.addEventListener("click", function () {

        const url = urlImagen.value.trim();

        if (!urlImagen.checkValidity() || !/^https?:\/\//i.test(url)) {

            alert("Escribe una URL válida.");

            return;
        }

        const imagen = document.createElement("img");

        imagen.alt = "Imagen de mi galería";

        imagen.classList.add("imagen-galeria", "shadow-sm");

        const columna = document.createElement("div");

        columna.classList.add("col");

        columna.appendChild(imagen);

        galeria.appendChild(columna);

        imagen.addEventListener("error", function () {

            columna.remove();

            alert("No se pudo cargar la imagen.");

        });

        imagen.src = url;

        urlImagen.value = "";

    });

}

