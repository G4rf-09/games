# Games

Sitio web responsivo de una tienda de videojuegos con productos de Nintendo y PlayStation: consolas, videojuegos, controles, accesorios, juguetes y amiibos.

## Páginas

- **index.html**: inicio con carrusel de promociones, categorías, novedades, producto destacado, videojuegos, plataformas y amiibos.
- **catalogo.html**: catálogo con búsqueda, filtros por categoría, plataforma, precio y disponibilidad, y orden por precio o nombre.
- **admin.html**: acceso de administrador y CRUD del inventario.

## Funciones

- Carrito de compras lateral que guarda los productos en el navegador y descuenta el stock al finalizar la compra.
- Ventana de detalle de cada producto.
- Amiibos cargados desde la [AmiiboAPI](https://www.amiiboapi.org/) con `fetch`.
- Inventario guardado en `localStorage`.
- El Peluche Lanzaguisantes es una pieza única: no se puede editar ni eliminar desde el CRUD.
- Diseño adaptable a computadora, tablet y celular.

## Tecnologías

- HTML5
- CSS3 (Flexbox, Grid, variables, animaciones y media queries)
- JavaScript
- Bootstrap Icons y fuente Nunito de Google Fonts
- GitHub Pages

## Acceso de administrador

- Contraseña: `admin`

## Estructura

```
index.html
catalogo.html
admin.html
css/estilos.css
js/datos.js
js/tienda.js
js/inicio.js
js/catalogo.js
js/admin.js
img/
```
