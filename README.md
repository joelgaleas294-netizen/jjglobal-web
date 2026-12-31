# JJ Global, sitio web

Sitio estático, sin compilación en Vercel. Dominio: https://www.jjglobalsa.com

Las páginas se generan con `python3 fuente/generar.py` (solo Python, sin dependencias). No edite los HTML a mano, porque se sobrescriben.

- `fuente/textos.json`: textos en español e inglés.
- `fuente/paginas.py`: estructura y contenido de cada página.
- `fuente/generar.py`: encabezado, pie, formulario y plantilla.
- `css/sitio.css`, `js/`: diseño y herramientas.
- `en/`: versión en inglés. `blog/`: artículos, conservan sus direcciones.
- `firma/qr-jjglobalsa.png`: no mover ni borrar, lo usan las firmas de correo.
- `fuente/articulos/` y `fuente/terminos-origen.html`: textos originales.
