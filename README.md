# StreamBox

Web de suscripción a películas, series y videojuegos (HTML, CSS, JavaScript con POO y JSON).

## Cómo abrirla

Los datos se cargan con `fetch`, así que hay que abrir el proyecto con un servidor local
(por ejemplo, la extensión **Live Server** de VS Code: clic derecho en `index.html` → *Open with Live Server*).
Si se abre con doble clic (`file://`), el navegador bloquea la carga de los JSON.

## Funcionalidades

- Datos en JSON dentro de `data/` (títulos, planes y traducciones).
- Multiidioma: español e inglés (se guarda la elección).
- Modo oscuro / claro (se guarda la elección).
- Tres páginas accesibles desde el header: Inicio, Catálogo (con filtros) y Precios.
- Simulación de popup de pago con validación del formulario.

## Estructura

```
streambox/
├── index.html
├── catalog/index.html
├── pricing/index.html
├── data/            titles.json, plans.json, translations.json
├── resources/images/
├── scripts/
│   ├── app.js
│   ├── types/       title.js, movie.js, series.js, game.js, plan.js, payment.js
│   └── controllers/ appController.js, dataController.js, languageController.js,
│                    themeController.js, viewController.js, catalogController.js,
│                    pricingController.js, paymentController.js
└── styles/          base.css, layout.css, components.css
```
