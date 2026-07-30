# quantus.cl

Sitio de Quantus. Astro + Markdown, publicado como estático en GitHub Pages desde `docs/`.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # regenera docs/ — hacerlo SIEMPRE antes de commitear
```

> ⚠️ **`docs/` es salida del build, no se edita a mano.** Cada `npm run build` la reescribe
> completa. Si algo hay que cambiar, se cambia en `src/` y se vuelve a compilar.

## Estructura

```
src/
  content/          ← el contenido del sitio, en Markdown
    capacidades/    ← las 4 fases del ciclo (fijo: agregar una es decisión estratégica)
    productos/      ← 12 fichas; el frontmatter ES la ficha
    casos/          ← `borrador: true` los deja fuera del sitio publicado
    ideas/          ← publicaciones
  pages/            ← rutas
  components/       ← Nav, Pie, Ciclo, TarjetaProducto, Cierre, Encabezado
  layouts/Base.astro
  styles/global.css ← tokens de color y tipografía; único archivo de sistema
  config.ts         ← correo, endpoint del formulario, URL de agenda, GA4
public/             ← se copia tal cual a docs/ (CNAME, robots.txt, imágenes)
estrategia/         ← el documento de reposicionamiento que originó este sitio
```

## Tareas frecuentes

**Agregar un caso.** Copiar `src/content/casos/_PLANTILLA.md` con un nombre nuevo, completar y
poner `borrador: false`. Aparece solo en `/casos`, en la home y en las fichas de los productos que
declare. Regla editorial: **un caso sin cifra no se publica.**

**Agregar una publicación.** Un `.md` en `src/content/ideas/`.

**Cambiar un producto.** Su `.md` en `src/content/productos/`. Los siete campos de la ficha son
obligatorios por schema: si un producto no puede responderlos, no es un producto.

**Publicar los logos de clientes.** Los archivos ya están en `public/images/clientes/`. En
`src/pages/index.astro`, bloque B2, reemplazar la lista de huecos por `<img>` — hay un comentario
con la instrucción exacta. Requiere autorización de uso de cada marca.

## Pendientes de configuración

Están todos en `src/config.ts`, con su explicación:

| Qué | Estado | Sin esto |
|---|---|---|
| `ENDPOINT_FORMULARIO` | vacío | El formulario abre el cliente de correo en vez de enviar por POST |
| `GA4` | vacío | No se mide nada (la propiedad `UA-138047677-1` murió en julio de 2023) |
| `URL_AGENDA` | vacío | No se muestra el botón de agenda directa en `/contacto` |
| Correo `contacto@quantus.cl` | por crear | El CTA apunta a un buzón que debe existir |
| Razón social y RUT en `/nosotros` | falta | Los pide toda licitación pública |

## Deploy

GitHub Pages sirve `docs/` de la rama `main`. El flujo es: cambiar `src/` → `npm run build` →
commit de `src/` **y** de `docs/` → push.

El dominio (`CNAME` = `www.quantus.cl`) sale de `public/CNAME`, así que sobrevive a cada build.
