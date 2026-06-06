# THUNDER — Tienda de ropa deportiva

Tienda online de ropa de gimnasio de alto rendimiento, diseñada en Bogotá, Colombia. Sitio estático (HTML, CSS y JavaScript puro, sin dependencias) con tema oscuro "Tormenta Roja", carrito persistente, filtros de catálogo y SEO técnico.

## Páginas

- `index.html` — Página principal (hero, categorías, productos destacados, valores, testimonios)
- `tienda.html` — Catálogo con filtros por categoría, talla y precio
- `producto.html` — Ficha de producto (galería, tallas, colores, relacionados)
- `carrito.html` — Carrito y checkout demo
- `nosotros.html` — Historia y valores de la marca
- `contacto.html` — Contacto, envíos, guía de tallas y FAQ

## Características

- 100% estático: se abre directamente en el navegador, sin servidor ni build.
- Carrito con `localStorage` (persiste al recargar), drawer lateral y barra de envío gratis.
- Catálogo dinámico desde `js/products.js` (precios en COP).
- Tema oscuro con acentos de fuego y animaciones (brasas, tilt 3D, barra de progreso, parallax) que respetan `prefers-reduced-motion`.
- SEO: metadatos, Open Graph, JSON-LD (Organization, Product, FAQ, Breadcrumb), `sitemap.xml` y `robots.txt`.

## Estructura

```
thunder-web/
├── index.html, tienda.html, producto.html, carrito.html, nosotros.html, contacto.html
├── css/styles.css
├── js/products.js, app.js, tienda.js, producto.js, effects.js
├── assets/ (logos, favicon)
├── sitemap.xml, robots.txt, site.webmanifest
```

## Ver en local

Abre `index.html` en el navegador. Para evitar problemas de caché tras cambios, recarga con `Ctrl + F5`.

## Publicar gratis (GitHub Pages)

1. Sube el repo a GitHub.
2. En el repositorio: **Settings → Pages → Branch: `main` / root → Save**.
3. La tienda quedará publicada en `https://TU-USUARIO.github.io/NOMBRE-REPO/`.

---

© Thunder S.A.S. · Bogotá, Colombia. Datos de contacto y productos de demostración.
