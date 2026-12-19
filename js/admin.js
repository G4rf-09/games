const CONTRASENA = "admin";

let idEditando = null;

function iniciarSesion(evento) {
  evento.preventDefault();
  const contrasena = document.getElementById("contrasena").value;

  if (contrasena === CONTRASENA) {
    sessionStorage.setItem("games_admin", "si");
    mostrarPanel();
  } else {
    document.getElementById("errorLogin").style.display = "block";
  }
}

function cerrarSesion() {
  sessionStorage.removeItem("games_admin");
  window.location.reload();
}

function mostrarPanel() {
  document.getElementById("login").style.display = "none";
  document.getElementById("panel").style.display = "block";
  document.getElementById("botonSalir").style.display = "inline-flex";
  dibujarResumen();
  dibujarTabla();
}

function dibujarResumen() {
  let unidades = 0;
  let valor = 0;
  let agotados = 0;

  productos.forEach(function (p) {
    unidades += p.stock;
    valor += p.precio * p.stock;
    if (p.stock === 0) {
      agotados++;
    }
  });

  document.getElementById("resumen").innerHTML = `
    <div class="dato"><i class="bi bi-box-seam"></i><div><p>Productos</p><strong>${productos.length}</strong></div></div>
    <div class="dato"><i class="bi bi-stack"></i><div><p>Unidades</p><strong>${unidades}</strong></div></div>
    <div class="dato"><i class="bi bi-cash-stack"></i><div><p>Valor del inventario</p><strong>${formatoPrecio(valor)}</strong></div></div>
    <div class="dato"><i class="bi bi-exclamation-triangle"></i><div><p>Agotados</p><strong>${agotados}</strong></div></div>`;
}

function dibujarTabla() {
  const texto = document.getElementById("buscadorAdmin").value.toLowerCase();
  const cuerpo = document.getElementById("cuerpoTabla");
  cuerpo.innerHTML = "";

  productos.forEach(function (p) {
    if (!p.nombre.toLowerCase().includes(texto)) {
      return;
    }

    let acciones = `
      <button class="icono-boton" onclick="editarProducto('${p.id}')" title="Editar"><i class="bi bi-pencil"></i></button>
      <button class="icono-boton peligro" onclick="eliminarProducto('${p.id}')" title="Eliminar"><i class="bi bi-trash"></i></button>`;
    let clase = "";

    if (p.protegido) {
      acciones = '<span class="bloqueado"><i class="bi bi-lock-fill"></i> Protegido</span>';
      clase = "fila-protegida";
    }

    let stock = p.stock;
    if (p.stock === 0) {
      stock = '<span class="sin-stock">0</span>';
    }

    cuerpo.innerHTML += `
      <tr class="${clase}">
        <td>
          <div class="celda-producto">
            <img src="${p.imagen}" alt="" onerror="this.src='img/sin-imagen.svg'">
            <span>${p.nombre}</span>
          </div>
        </td>
        <td>${p.categoria}<br><small>${p.plataforma}</small></td>
        <td>${formatoPrecio(p.precio)}</td>
        <td>${stock}</td>
        <td class="acciones">${acciones}</td>
      </tr>`;
  });
}

function verImagen() {
  const url = document.getElementById("imagen").value.trim();
  document.getElementById("vistaPrevia").src = url || "img/sin-imagen.svg";
}

function guardarProducto(evento) {
  evento.preventDefault();

  const datos = {
    nombre: document.getElementById("nombre").value.trim(),
    categoria: document.getElementById("categoria").value,
    plataforma: document.getElementById("plataforma").value,
    precio: Number(document.getElementById("precio").value),
    stock: Number(document.getElementById("stock").value),
    imagen: document.getElementById("imagen").value.trim() || "img/sin-imagen.svg",
    descripcion: document.getElementById("descripcion").value.trim()
  };

  if (idEditando) {
    const p = buscarProducto(idEditando);
    if (p.protegido) {
      mostrarMensaje("Este producto no se puede modificar");
      return;
    }
    Object.assign(p, datos);
    mostrarMensaje("Producto actualizado");
  } else {
    datos.id = "p" + Date.now();
    productos.push(datos);
    mostrarMensaje("Producto agregado");
  }

  guardarProductos();
  limpiarFormulario();
  dibujarResumen();
  dibujarTabla();
}

function editarProducto(id) {
  const p = buscarProducto(id);
  if (p.protegido) {
    mostrarMensaje("Este producto no se puede modificar");
    return;
  }

  idEditando = id;
  document.getElementById("nombre").value = p.nombre;
  document.getElementById("categoria").value = p.categoria;
  document.getElementById("plataforma").value = p.plataforma;
  document.getElementById("precio").value = p.precio;
  document.getElementById("stock").value = p.stock;
  document.getElementById("imagen").value = p.imagen;
  document.getElementById("descripcion").value = p.descripcion;
  verImagen();

  document.getElementById("tituloFormulario").textContent = "Editar producto";
  document.getElementById("botonGuardar").innerHTML = '<i class="bi bi-check-lg"></i> Guardar cambios';
  document.getElementById("formulario").scrollIntoView({ behavior: "smooth" });
}

function eliminarProducto(id) {
  const p = buscarProducto(id);
  if (p.protegido) {
    mostrarMensaje("Este producto no se puede eliminar");
    return;
  }

  if (confirm("¿Eliminar " + p.nombre + "?")) {
    productos = productos.filter(function (item) {
      return item.id !== id;
    });
    guardarProductos();
    if (idEditando === id) {
      limpiarFormulario();
    }
    dibujarResumen();
    dibujarTabla();
    mostrarMensaje("Producto eliminado");
  }
}

function limpiarFormulario() {
  idEditando = null;
  document.getElementById("formulario").reset();
  verImagen();
  document.getElementById("tituloFormulario").textContent = "Nuevo producto";
  document.getElementById("botonGuardar").innerHTML = '<i class="bi bi-plus-lg"></i> Agregar';
}

async function restablecerInventario() {
  if (confirm("¿Volver al inventario original? Se perderán los cambios.")) {
    localStorage.removeItem(CLAVE_PRODUCTOS);
    localStorage.removeItem(CLAVE_CARRITO);
    await cargarProductos();
    limpiarFormulario();
    dibujarResumen();
    dibujarTabla();
    mostrarMensaje("Inventario restablecido");
  }
}

async function iniciar() {
  const opciones = document.getElementById("categoria");
  CATEGORIAS.forEach(function (categoria) {
    opciones.innerHTML += `<option>${categoria}</option>`;
  });

  await cargarProductos();

  if (sessionStorage.getItem("games_admin") === "si") {
    mostrarPanel();
  }
}

iniciar();
