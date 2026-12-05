# Ariel Chitay · sitio web

Sitio estático (HTML, CSS y JS sin dependencias) de Ariel Chitay, consultor y formador
en inteligencia artificial y datos en Guatemala.

## Páginas

- `index.html`: página principal (`/`).
- `capacitaciones/index.html`: capacitación corporativa (`/capacitaciones/`): dominio,
  organizaciones, universidades, temas, trayectoria, galería y contacto.
- `assets/css/fondo-fotos.css` y `assets/js/fondo-fotos.js`: fondo de fotos en movimiento.
- `amplify.yml` y `customHttp.yml`: publicación en AWS Amplify Hosting (sin build) y headers.

## Cómo cambiar fotos y logos

Cada carpeta trae un `LEEME.txt` con los nombres exactos.

| Carpeta | Uso |
|---|---|
| `assets/fotos/inicio/` | Fondo en movimiento de la página principal (`foto-1.jpg`, `foto-2.jpg`...) |
| `assets/fotos/portada/` | Fondo en movimiento de Capacitaciones |
| `assets/fotos/galeria/` | Sección «En el aula» |
| `assets/fotos/perfil/` | Foto de «Sobre Ariel» |
| `assets/logos/clientes/` | Logos de organizaciones |
| `assets/logos/universidades/` | Logos de universidades |

Las fotos se leen en orden (`foto-1`, `foto-2`...) hasta el primer número que falte.
La duración y el efecto del fondo están en `assets/css/fondo-fotos.css` y en los
atributos `data-duracion` y `data-transicion` de cada página.

## Verlo en local

Desde la carpeta del proyecto: `python -m http.server 8000` y abra http://localhost:8000
