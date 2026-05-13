// LOGIN
function iniciarSesion() {

    let usuario = document.getElementById("usuario").value;
    let password = document.getElementById("password").value;

    if(usuario !== "" && password !== "") {

        document.getElementById("loginContainer").style.display = "none";
        document.getElementById("dashboard").style.display = "block";

    } else {
        alert("Completa todos los campos");
    }
}

// CERRAR SESION
function cerrarSesion() {

    document.getElementById("loginContainer").style.display = "flex";
    document.getElementById("dashboard").style.display = "none";
}

// CAMBIAR SECCIONES
function mostrarSeccion(id) {

    let secciones = document.querySelectorAll(".seccion");

    secciones.forEach(seccion => {
        seccion.classList.add("oculto");
    });

    document.getElementById(id).classList.remove("oculto");
}

// MOSTRAR FORMULARIO
function mostrarFormulario() {
    document.getElementById("formularioActivo").classList.remove("oculto");
}

// OCULTAR FORMULARIO
function ocultarFormulario() {
    document.getElementById("formularioActivo").classList.add("oculto");
}

// GUARDAR ACTIVO
function guardarActivo() {

    let nombre = document.getElementById("nombreActivo").value;
    let categoria = document.getElementById("categoriaActivo").value;
    let estado = document.getElementById("estadoActivo").value;
    let ubicacion = document.getElementById("ubicacionActivo").value;

    if(nombre === "" || ubicacion === "") {
        alert("Completa los campos");
        return;
    }

    let tabla = document.getElementById("tablaInventario");

    let fila = tabla.insertRow();

    fila.innerHTML = `
        <td>0${tabla.rows.length}</td>
        <td>${nombre}</td>
        <td>${categoria}</td>
        <td>${estado}</td>
        <td>${ubicacion}</td>
        <td>
            <button>Editar</button>
            <button onclick="eliminarFila(this)">Eliminar</button>
        </td>
    `;

    ocultarFormulario();

    document.getElementById("nombreActivo").value = "";
    document.getElementById("ubicacionActivo").value = "";
}

// ELIMINAR FILA
function eliminarFila(boton) {

    let fila = boton.parentNode.parentNode;
    fila.remove();
}

// VER TICKET
function verTicket() {
    document.getElementById("detalleTicket").classList.remove("oculto");
}