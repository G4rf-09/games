const CLAVE_PRODUCTOS = "games_productos";
const CLAVE_CARRITO = "games_carrito";
const API_AMIIBO = "https://www.amiiboapi.org/api/amiibo/?id=";

let productos = [];
let carrito = [];

function formatoPrecio(numero) {
  return "Bs. " + Number(numero).toFixed(2);
}

function guardarProductos() {
  localStorage.setItem(CLAVE_PRODUCTOS, JSON.stringify(productos));
}

function protegerLanzaguisantes() {
  const original = PRODUCTOS_BASE.find(function (p) {
    return p.protegido;
  });
  productos = productos.filter(function (p) {
    return p.id !== original.id;
  });
  productos.unshift(Object.assign({}, original));
}

async function cargarAmiibos() {
  for (let i = 0; i < AMIIBOS.length; i++) {
    try {
      const respuesta = await fetch(API_AMIIBO + AMIIBOS[i].id);
      const datos = await respuesta.json();
      const amiibo = datos.amiibo;
      productos.push({
        id: "amiibo-" + AMIIBOS[i].id,
        nombre: "Amiibo " + amiibo.name,
        categoria: "Amiibos",
        plataforma: "Nintendo",
        precio: AMIIBOS[i].precio,
        stock: 5,
        imagen: amiibo.image,
        descripcion: "Figura de la serie " + amiibo.amiiboSeries + ". Personaje de " + amiibo.gameSeries + "."
      });
    } catch (error) {
      console.log("No se pudo cargar el amiibo " + AMIIBOS[i].id);
    }
  }
}

async function cargarProductos() {
  const guardados = localStorage.getItem(CLAVE_PRODUCTOS);
  if (guardados) {
    productos = JSON.parse(guardados);
  } else {
    productos = PRODUCTOS_BASE.map(function (p) {
      return Object.assign({}, p);
    });
    await cargarAmiibos();
  }
  protegerLanzaguisantes();
  guardarProductos();
}

function buscarProducto(id) {
  return productos.find(function (p) {
    return p.id === id;
  });
}

function tarjetaProducto(p, indice) {
  let etiquetas = "";
  if (p.protegido) {
    etiquetas += '<span class="etiqueta etiqueta-unica">Pieza única</span>';
  } else if (p.nuevo) {
    etiquetas += '<span class="etiqueta">Nuevo</span>';
  }
  if (p.stock === 0) {
    etiquetas += '<span class="etiqueta etiqueta-agotado">Agotado</span>';
  }

  let clase = "tarjeta";
  if (p.protegido) {
    clase += " tarjeta-especial";
  }

  return `
    <article class="${clase}" style="animation-delay:${(indice || 0) * 0.04}s" onclick="abrirDetalle('${p.id}')">
      <div class="tarjeta-imagen">
        <div class="etiquetas">${etiquetas}</div>
        <img src="${p.imagen}" alt="${p.nombre}" loading="lazy" onerror="this.src='img/sin-imagen.svg'">
      </div>
      <div class="tarjeta-cuerpo">
        <p class="tarjeta-categoria">${p.plataforma} · ${p.categoria}</p>
        <h3>${p.nombre}</h3>
        <p class="tarjeta-precio">${formatoPrecio(p.precio)}</p>
      </div>
    </article>`;
}

function abrirDetalle(id) {
  const p = buscarProducto(id);
  const modal = document.getElementById("modalDetalle");

  let boton = `<button class="boton boton-verde" onclick="agregarAlCarrito('${p.id}')"><i class="bi bi-cart-plus"></i> Agregar al carrito</button>`;
  if (p.stock === 0) {
    boton = '<button class="boton" disabled>Agotado</button>';
  }

  let aviso = "";
  if (p.protegido) {
    aviso = '<p class="aviso-unico"><i class="bi bi-stars"></i> Solo existe 1 en todo el inventario.</p>';
  }

  document.getElementById("contenidoDetalle").innerHTML = `
    <div class="detalle-imagen ${p.protegido ? "detalle-especial" : ""}">
      <img src="${p.imagen}" alt="${p.nombre}" onerror="this.src='img/sin-imagen.svg'">
    </div>
    <div class="detalle-info">
      <p class="tarjeta-categoria">${p.plataforma} · ${p.categoria}</p>
      <h2>${p.nombre}</h2>
      <p class="detalle-precio">${formatoPrecio(p.precio)}</p>
      <p>${p.descripcion}</p>
      ${aviso}
      <p class="detalle-stock">Disponibles: <strong>${p.stock}</strong></p>
      ${boton}
    </div>`;
  modal.classList.add("abierto");
}

function cerrarDetalle() {
  document.getElementById("modalDetalle").classList.remove("abierto");
}

function cargarCarrito() {
  const guardado = localStorage.getItem(CLAVE_CARRITO);
  if (guardado) {
    carrito = JSON.parse(guardado);
  }
  carrito = carrito.filter(function (item) {
    return buscarProducto(item.id);
  });
}

function guardarCarrito() {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
  dibujarCarrito();
}

function agregarAlCarrito(id) {
  const p = buscarProducto(id);
  const item = carrito.find(function (c) {
    return c.id === id;
  });

  if (item) {
    if (item.cantidad >= p.stock) {
      mostrarMensaje("No hay más unidades de " + p.nombre);
      return;
    }
    item.cantidad++;
  } else {
    carrito.push({ id: id, cantidad: 1 });
  }

  guardarCarrito();
  cerrarDetalle();
  mostrarMensaje(p.nombre + " se agregó al carrito");
}

function cambiarCantidad(id, cambio) {
  const item = carrito.find(function (c) {
    return c.id === id;
  });
  const p = buscarProducto(id);

  item.cantidad += cambio;
  if (item.cantidad > p.stock) {
    item.cantidad = p.stock;
    mostrarMensaje("Solo hay " + p.stock + " disponibles");
  }
  if (item.cantidad <= 0) {
    carrito = carrito.filter(function (c) {
      return c.id !== id;
    });
  }
  guardarCarrito();
}

function dibujarCarrito() {
  const lista = document.getElementById("listaCarrito");
  let total = 0;
  let unidades = 0;
  lista.innerHTML = "";

  if (carrito.length === 0) {
    lista.innerHTML = '<p class="carrito-vacio"><i class="bi bi-bag"></i><br>Tu carrito está vacío</p>';
  }

  carrito.forEach(function (item) {
    const p = buscarProducto(item.id);
    total += p.precio * item.cantidad;
    unidades += item.cantidad;
    lista.innerHTML += `
      <div class="item-carrito">
        <img src="${p.imagen}" alt="${p.nombre}" onerror="this.src='img/sin-imagen.svg'">
        <div>
          <p class="item-nombre">${p.nombre}</p>
          <p class="item-precio">${formatoPrecio(p.precio)}</p>
          <div class="cantidad">
            <button onclick="cambiarCantidad('${p.id}', -1)">−</button>
            <span>${item.cantidad}</span>
            <button onclick="cambiarCantidad('${p.id}', 1)">+</button>
          </div>
        </div>
      </div>`;
  });

  document.getElementById("totalCarrito").textContent = formatoPrecio(total);
  document.getElementById("contadorCarrito").textContent = unidades;
  document.getElementById("contadorCarrito").style.display = unidades > 0 ? "flex" : "none";
}

function abrirCarrito() {
  document.getElementById("carrito").classList.add("abierto");
  document.getElementById("fondoCarrito").classList.add("abierto");
}

function cerrarCarrito() {
  document.getElementById("carrito").classList.remove("abierto");
  document.getElementById("fondoCarrito").classList.remove("abierto");
}

function finalizarCompra() {
  if (carrito.length === 0) {
    mostrarMensaje("Agrega productos antes de comprar");
    return;
  }

  carrito.forEach(function (item) {
    const p = buscarProducto(item.id);
    if (!p.protegido) {
      p.stock -= item.cantidad;
    }
  });

  carrito = [];
  guardarProductos();
  guardarCarrito();
  cerrarCarrito();
  mostrarMensaje("¡Gracias por tu compra!");

  if (typeof alTerminarCompra === "function") {
    alTerminarCompra();
  }
}

function mostrarMensaje(texto) {
  const mensaje = document.getElementById("mensaje");
  mensaje.textContent = texto;
  mensaje.classList.add("visible");
  clearTimeout(mensaje.temporizador);
  mensaje.temporizador = setTimeout(function () {
    mensaje.classList.remove("visible");
  }, 2500);
}

function alternarMenu() {
  document.getElementById("navCategorias").classList.toggle("abierto");
}

function buscarDesdeCabecera(evento) {
  evento.preventDefault();
  const texto = document.getElementById("buscadorCabecera").value.trim();
  window.location.href = "catalogo.html?buscar=" + encodeURIComponent(texto);
}

async function iniciarTienda() {
  await cargarProductos();
  cargarCarrito();
  dibujarCarrito();
}
