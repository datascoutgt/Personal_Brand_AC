# Ariel Chitay · sitio web

Sitio estático (HTML, CSS y JS sin dependencias) de Ariel Chitay, consultor y formador
en inteligencia artificial y datos en Guatemala.

## Páginas

- `index.html`: redirige al sitio.
- `06-propuesta-c/sitio.html`: página principal.
- `06-propuesta-c/capacitaciones.html`: capacitación corporativa (dominio, organizaciones,
  universidades, temas, trayectoria, galería y contacto).
- `archivo/`: propuestas anteriores de Signal_IA, solo como registro.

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
La duración y el efecto del fondo están en `06-propuesta-c/fondo-fotos.css` y en los
atributos `data-duracion` y `data-transicion` de cada página.

## Verlo en local

Abra `index.html` en el navegador.
