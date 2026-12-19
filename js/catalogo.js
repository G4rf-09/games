const PLATAFORMAS = ["Todas", "Nintendo", "PlayStation", "Exclusivo"];

let categoriaActual = "Todas";
let plataformaActual = "Todas";

const parametros = new URLSearchParams(window.location.search);
if (parametros.get("categoria")) {
  categoriaActual = parametros.get("categoria");
}
if (parametros.get("plataforma")) {
  plataformaActual = parametros.get("plataforma");
}
if (parametros.get("buscar")) {
  document.getElementById("buscador").value = parametros.get("buscar");
  document.getElementById("buscadorCabecera").value = parametros.get("buscar");
}

function dibujarOpciones(idCaja, opciones, elegida, funcion) {
  const caja = document.getElementById(idCaja);
  caja.innerHTML = "";
  opciones.forEach(function (opcion) {
    let clase = "chip";
    if (opcion === elegida) {
      clase += " activo";
    }
    caja.innerHTML += `<button class="${clase}" onclick="${funcion}('${opcion}')">${opcion}</button>`;
  });
}

function dibujarFiltros() {
  dibujarOpciones("filtroCategoria", ["Todas"].concat(CATEGORIAS), categoriaActual, "elegirCategoria");
  dibujarOpciones("filtroPlataforma", PLATAFORMAS, plataformaActual, "elegirPlataforma");

  document.querySelectorAll(".nav-categorias a").forEach(function (enlace) {
    const texto = enlace.textContent;
    const activo = texto === categoriaActual || (texto === "Todo" && categoriaActual === "Todas");
    enlace.classList.toggle("activo", activo);
  });
}

function elegirCategoria(nombre) {
  categoriaActual = nombre;
  dibujarFiltros();
  aplicarFiltros();
}

function elegirPlataforma(nombre) {
  plataformaActual = nombre;
  dibujarFiltros();
  aplicarFiltros();
}

function limpiarFiltros() {
  categoriaActual = "Todas";
  plataformaActual = "Todas";
  document.getElementById("buscador").value = "";
  document.getElementById("precioMaximo").value = 10000;
  document.getElementById("soloDisponibles").checked = false;
  document.getElementById("orden").value = "destacados";
  dibujarFiltros();
  aplicarFiltros();
}

function aplicarFiltros() {
  const texto = document.getElementById("buscador").value.toLowerCase().trim();
  const precioMaximo = Number(document.getElementById("precioMaximo").value);
  const soloDisponibles = document.getElementById("soloDisponibles").checked;
  const orden = document.getElementById("orden").value;

  document.getElementById("textoPrecio").textContent = formatoPrecio(precioMaximo);

  let lista = productos.filter(function (p) {
    const coincideTexto = p.nombre.toLowerCase().includes(texto);
    const coincideCategoria = categoriaActual === "Todas" || p.categoria === categoriaActual;
    const coincidePlataforma = plataformaActual === "Todas" || p.plataforma === plataformaActual;
    const coincidePrecio = p.precio <= precioMaximo;
    const coincideStock = !soloDisponibles || p.stock > 0;
    return coincideTexto && coincideCategoria && coincidePlataforma && coincidePrecio && coincideStock;
  });

  if (orden === "menor") {
    lista.sort(function (a, b) {
      return a.precio - b.precio;
    });
  } else if (orden === "mayor") {
    lista.sort(function (a, b) {
      return b.precio - a.precio;
    });
  } else if (orden === "nombre") {
    lista.sort(function (a, b) {
      return a.nombre.localeCompare(b.nombre);
    });
  }

  const grilla = document.getElementById("grilla");
  grilla.innerHTML = "";
  lista.forEach(function (p, i) {
    grilla.innerHTML += tarjetaProducto(p, i);
  });

  let titulo = "Catálogo";
  if (categoriaActual !== "Todas") {
    titulo = categoriaActual;
  }
  document.getElementById("tituloCatalogo").textContent = titulo;
  document.getElementById("cantidadResultados").textContent = lista.length + " productos";
  document.getElementById("sinResultados").style.display = lista.length === 0 ? "block" : "none";
}

function alTerminarCompra() {
  aplicarFiltros();
}

async function iniciar() {
  dibujarFiltros();
  await iniciarTienda();
  aplicarFiltros();
}

iniciar();
