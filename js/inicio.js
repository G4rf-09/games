let diapositivaActual = 0;
let temporizadorCarrusel;

function mostrarDiapositiva(numero) {
  const diapositivas = document.querySelectorAll(".diapositiva");
  const puntos = document.querySelectorAll(".punto");

  if (numero < 0) {
    numero = diapositivas.length - 1;
  }
  if (numero >= diapositivas.length) {
    numero = 0;
  }
  diapositivaActual = numero;

  document.getElementById("diapositivas").style.transform = "translateX(-" + numero * 100 + "%)";
  puntos.forEach(function (punto, i) {
    punto.classList.toggle("activo", i === numero);
  });
}

function moverCarrusel(cambio) {
  mostrarDiapositiva(diapositivaActual + cambio);
  reiniciarTemporizador();
}

function reiniciarTemporizador() {
  clearInterval(temporizadorCarrusel);
  temporizadorCarrusel = setInterval(function () {
    mostrarDiapositiva(diapositivaActual + 1);
  }, 5000);
}

function dibujarPuntos() {
  const total = document.querySelectorAll(".diapositiva").length;
  const caja = document.getElementById("puntos");
  for (let i = 0; i < total; i++) {
    caja.innerHTML += `<button class="punto" onclick="mostrarDiapositiva(${i}); reiniciarTemporizador()" aria-label="Diapositiva ${i + 1}"></button>`;
  }
  mostrarDiapositiva(0);
}

function dibujarCategorias() {
  const caja = document.getElementById("categorias");
  CATEGORIAS.forEach(function (categoria) {
    caja.innerHTML += `
      <a href="catalogo.html?categoria=${categoria}" class="categoria">
        <i class="bi ${ICONOS[categoria]}"></i>
        <span>${categoria}</span>
      </a>`;
  });
}

function dibujarEstante(idEstante, lista) {
  const estante = document.getElementById(idEstante);
  estante.innerHTML = "";
  lista.forEach(function (p, i) {
    estante.innerHTML += tarjetaProducto(p, i);
  });
}

function moverEstante(idEstante, direccion) {
  const estante = document.getElementById(idEstante);
  estante.scrollBy({ left: direccion * estante.clientWidth * 0.8, behavior: "smooth" });
}

function dibujarEstantes() {
  const nuevos = productos.filter(function (p) {
    return p.nuevo && !p.protegido;
  });
  const juegos = productos.filter(function (p) {
    return p.categoria === "Videojuegos";
  });
  const amiibos = productos.filter(function (p) {
    return p.categoria === "Amiibos";
  });

  dibujarEstante("estanteNuevos", nuevos);
  dibujarEstante("estanteJuegos", juegos);
  dibujarEstante("estanteAmiibos", amiibos);

  const pelucheEspecial = buscarProducto("lanzaguisantes");
  document.getElementById("precioDestacado").textContent = formatoPrecio(pelucheEspecial.precio);
}

function alTerminarCompra() {
  dibujarEstantes();
}

async function iniciar() {
  dibujarPuntos();
  reiniciarTemporizador();
  dibujarCategorias();
  await iniciarTienda();
  dibujarEstantes();
}

iniciar();
