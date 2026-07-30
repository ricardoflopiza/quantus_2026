# 04 · Nueva arquitectura del sitio

---

## 1. Qué se elimina

Sin nostalgia. Estas piezas no aportan al nuevo posicionamiento y **restan**:

| Se elimina | Razón |
|---|---|
| Sección **"Nuestras Tecnologías"** (R) | Reposiciona la empresa hacia abajo y da criterios de descarte. Ver 01 §6. Migra a `/metodo` como "reproducibilidad y auditabilidad". |
| Banner **"Nos Apasionan los Datos / soluciones para pequeñas y grandes ideas"** | Cero contenido. Comunica disponibilidad indiscriminada. |
| Bloque **"Áreas de Trabajo"** con 4 iconos (Educación/Fundaciones/Marketing/Aseguradoras) | Ejes mezclados y sin evidencia. Se reemplaza por 3 segmentos con casos reales. |
| Servicios **"1. Análisis / 2. Visualización / 3. Automatización"** | Es el flujo interno de producción, no una oferta. Se reemplaza por 4 capacidades + 11 productos. |
| **particles.js** + `app.js` + `smoothscroll.js` | Ornamento genérico de 2015, librería sin mantención. Ver §5 para el reemplazo. |
| **jQuery + Bootstrap 4 + Font Awesome por CDN** | Deuda técnica sin beneficio; 3 dependencias externas para una página estática. |
| **Doble Google Analytics con propiedad UA** | No mide desde 2023. Reemplazar por una sola instalación GA4 o (mejor para este perfil) analítica sin cookies. |
| El **22 imágenes sin usar** | Purgar las genéricas; **publicar los logos de clientes** (§3, bloque de prueba social). |
| `.DS_Store`, `images/_notes/dwsync.xml` | Basura versionada. |
| Ícono de **Twitter** (`href="#"`) | Si no hay cuenta activa, no va. Un link roto cuesta más que un ícono menos. |

**Corregir de inmediato, antes de cualquier rediseño (bugs que cuestan dinero hoy):**
1. **Certificado HTTPS** — el sitio muestra advertencia de sitio no seguro. Bloqueante absoluto.
2. **LinkedIn** apunta a `/admin/` → cambiar a la URL pública de la página.
3. **Correo** `@quantus-data.com` → `@quantus.cl`. Una sola marca.
4. **Copyright 2024** hardcodeado.

---

## 2. Sitemap propuesto

De **1 página** a **~20 URLs indexables**, todas justificadas por el posicionamiento.

```
/                                   Home
│
├── /capacidades                    Hub del ciclo (Comprender·Diseñar·Construir·Aprender)
│   ├── /capacidades/comprender
│   ├── /capacidades/disenar
│   ├── /capacidades/construir
│   └── /capacidades/aprender
│
├── /productos                      Catálogo comprable (índice filtrable)
│   ├── /productos/radiografia-organizacional
│   ├── /productos/escucha-continua
│   ├── /productos/mapa-actores-territorio
│   ├── /productos/rediseno-de-servicios
│   ├── /productos/hoja-de-ruta
│   ├── /productos/diseno-de-politica
│   ├── /productos/sistema-de-gestion
│   ├── /productos/tablero-de-decision
│   ├── /productos/automatizacion
│   ├── /productos/evaluacion-de-impacto
│   ├── /productos/transferencia
│   └── /productos/observatorio
│
├── /casos                          Índice de casos (filtro por capacidad y sector)
│   └── /casos/<slug>               1 página por caso — el contenido más valioso del sitio
│
├── /metodo                         Cómo trabaja Quantus · reproducibilidad · ética de datos
├── /nosotros                       Equipo, disciplinas, manifiesto (mensaje B del doc 02)
├── /ideas                          Publicaciones, análisis propios, informes abiertos
│   └── /ideas/<slug>
├── /contacto                       Conversión: sesión de diagnóstico
└── /legal/privacidad               Política de datos — obligatoria y además vende confianza
```

### Menú principal

```
Capacidades   ·   Productos   ·   Casos   ·   Método   ·   Ideas        [ Agendar diagnóstico ]
```

Cinco entradas + un CTA persistente. Comparación:

| Hoy | Propuesto | Cambio |
|---|---|---|
| Quienes Somos | *(baja a footer y a `/nosotros`)* | Deja de ser lo primero. Nadie llega a un sitio B2B a conocer al proveedor; llega a resolver algo. |
| Servicios | Capacidades + Productos | Se separa el *posicionar* del *vender*. |
| Áreas | *(eliminado del menú)* | Los sectores se demuestran en `/casos` con filtro, no se declaran con iconos. |
| — | **Casos** | La ausencia más grave del sitio actual. |
| — | **Método** | Es lo que sostiene el precio y desactiva la objeción "¿por qué ustedes?". |
| — | **Ideas** | Es lo que hace que una empresa de conocimiento *parezca* una empresa de conocimiento. |
| Contacto | **CTA en botón** | Deja de ser un ítem de menú pasivo y pasa a ser acción con valor. |

**Nota:** el orden es intencional — `Capacidades` (¿de qué se trata?) → `Productos` (¿qué compro?)
→ `Casos` (¿le funcionó a alguien?) → `Método` (¿son serios?) → `Ideas` (¿piensan?). Es la secuencia
real de la decisión de compra institucional.

---

## 3. Home: estructura bloque por bloque

Doce bloques. Cada uno con su función en el embudo y el copy propuesto.

### B1 · Hero
**Función:** definir categoría, audiencia y siguiente paso en 5 segundos.

```
Decisiones que resisten el escrutinio.

Ayudamos a organizaciones complejas a comprender sus problemas,
diseñar soluciones, implementarlas y probar que funcionan.

[ Agendar una conversación de diagnóstico ]   [ Ver cómo trabajamos ]
```

Ver §5 para el tratamiento visual/interactivo.

### B2 · Barra de credibilidad
**Función:** desactivar la duda antes de que se formule. **El bloque de mayor retorno del sitio y
el más fácil de hacer: los logos ya están en el repo.**

```
Han trabajado con nosotros
[UNESCO] [logo] [logo] [logo] [logo]

+N organizaciones · +N años · N regiones del país
```

> Si hay restricción contractual para mostrar un logo, se usa descripción genérica ("una agencia
> del sistema de Naciones Unidas", "un municipio de la Región Metropolitana"). Nunca se deja vacío.

### B3 · El problema (no la solución)
**Función:** que el visitante se reconozca. Es el bloque que hoy no existe en ninguna forma, y el
que convierte tráfico frío.

```
Su organización probablemente no tiene un problema de datos.

"Sé que algo no funciona, pero cada área me da una versión distinta."
"Tengo que ir al directorio y no tengo con qué sostener lo que propongo."
"Llevamos cuatro años con este programa y nadie sabe si sirvió."

Tres formas del mismo problema: decidir sin saber.
```

### B4 · El ciclo — las 4 capacidades
**Función:** entregar la arquitectura mental completa. Es el corazón del posicionamiento.

```
                    Un solo equipo para el ciclo completo.

┌ COMPRENDER ─────┐  ┌ DISEÑAR ────────┐  ┌ CONSTRUIR ──────┐  ┌ APRENDER ───────┐
│ Saber qué está  │  │ Definir qué     │  │ Hacer que       │  │ Saber si sirvió │
│ pasando, con    │→ │ hacer, con un   │→ │ ocurra, y que   │→ │ y qué cambiar   │
│ evidencia.      │  │ plan ejecutable.│  │ se sostenga.    │  │ la próxima vez. │
└─────────────────┘  └─────────────────┘  └─────────────────┘  └────────┬────────┘
         ▲                                                              │
         └──────────────────────────────────────────────────────────────┘

La mayoría de los proveedores cubre una etapa y entrega el problema a la siguiente.
Nosotros no soltamos el hilo.
```

Cada tarjeta enlaza a `/capacidades/<slug>`. Interacción propuesta: al pasar por una capacidad se
iluminan los productos y los casos asociados (§5).

### B5 · El motor (donde vive lo técnico, subordinado)
**Función:** convertir la capacidad técnica de *oferta* en *ventaja de velocidad y costo*.

```
Nuestro propio motor de datos, IA y software.

No subcontratamos la parte técnica: la construimos. Modelos, plataformas,
automatización y visualización propios nos permiten hacer en semanas lo que
el método tradicional hace en meses — sin bajar el estándar de evidencia.

Y todo resultado nuestro es reproducible: se puede reconstruir, línea por línea,
cómo llegamos a él.
```

**Ni una tecnología con nombre propio en este bloque.** Los nombres van en `/metodo`, para el
lector técnico que llega tarde en la decisión.

### B6 · Productos destacados
**Función:** que la oferta sea comprable, no sólo admirable. 3 tarjetas con problema + duración +
entregable principal + link a la ficha. Recomendados: P1 Radiografía, P8 Tablero de Decisión,
P10 Evaluación de Impacto (cubren las tres motivaciones de compra distintas).

### B7 · Casos (2–3 destacados)
**Función:** prueba. Formato obligatorio: **`Situación → Qué hicimos → Resultado con cifra`**.
Un caso sin cifra no se publica; se reescribe hasta tenerla o se deja fuera.

### B8 · Segmentos
**Función:** que cada audiencia se sienta entendida en profundidad. Tres bloques (Público y
territorial · Fundaciones y cooperación · Organizaciones complejas), cada uno con su lenguaje,
sus productos típicos y **su caso**. Reemplaza los 4 iconos genéricos actuales.

### B9 · Diferenciador: capacidad instalada
```
Al terminar, su equipo sabe hacerlo.

Entregamos los datos, el código, los manuales y la capacidad de operarlos.
No construimos dependencia: construimos capacidad.
```
*(Mensaje maestro #4. Es la objeción principal de todo comprador institucional, desarmada de frente
— y algo que las consultoras grandes no pueden decir.)*

### B10 · Método (resumen + link)
Cuatro pasos de cómo se trabaja un encargo, con énfasis en **reproducibilidad, protección de datos
y transferencia**. Link a `/metodo`.

### B11 · Ideas (últimas 3)
Señal de empresa que piensa. Vacío al lanzar → **lanzar con al menos 3 publicaciones**. Un `/ideas`
vacío es peor que no tenerlo.

### B12 · CTA de cierre
```
Empecemos por entender el problema.

Una conversación de 60 minutos con nuestro equipo, sin costo:
salimos de ahí con un diagnóstico preliminar del problema y una
recomendación de por dónde partir — la contrate con nosotros o no.

[ Agendar conversación ]        o escríbanos a hola@quantus.cl
```

**Ese es el CTA correcto** y reemplaza el correo suelto del footer: ofrece valor antes de pedirlo,
es de bajo compromiso, filtra bien, y es exactamente el producto que Quantus vende (comprender el
problema) entregado como muestra gratis.

---

## 4. Página de producto: plantilla

Cada una de las 12 fichas usa la **misma estructura**, derivada de los 7 campos del doc 03. La
consistencia es lo que hace que el catálogo se lea como empresa y no como colección de encargos.

```
1. Nombre del producto + una línea de resultado
2. "¿Le pasa esto?"            → el problema en las palabras del cliente (2-3 frases textuales)
3. "Para quién es"             → segmentos + interlocutor típico + cuándo NO es para usted
4. "Qué recibe"                → entregables enumerados, concretos, tangibles
5. "Cómo lo hacemos"           → método en 4-5 pasos + duración + qué se le pide al cliente
6. "Qué logra"                 → resultados esperados; con cifras de casos previos si existen
7. Caso relacionado            → 1 caso real de este producto
8. "Suele combinarse con"      → 2-3 productos (cross-sell explícito y honesto)
9. CTA                         → agendar / descargar ficha PDF
```

**"Cuándo NO es para usted"** (punto 3) es contraintuitivo y muy potente: descalificar
explícitamente sube la credibilidad de todo el resto del sitio y ahorra reuniones inútiles. Es lo
que hace una empresa que puede elegir sus encargos.

---

## 5. El hero interactivo: qué hacer con la animación

Tu punto de partida fue querer más interactividad. La respuesta estratégica: **sí, pero la
interacción tiene que ser evidencia, no decoración.** Para una empresa cuyo producto es el rigor,
una animación ornamental es una contradicción de marca; una animación que *demuestra la capacidad*
es el mejor argumento posible.

Criterio: **el hero debe ser la primera demostración del servicio, no un fondo de pantalla.**

### Opción A — El ciclo vivo *(recomendada)*
Los cuatro nodos del ciclo (Comprender→Diseñar→Construir→Aprender) dibujados como un circuito
cerrado que respira. Al pasar el cursor por un nodo, el resto se atenúa y aparecen sus productos y
casos; al hacer clic, navega. El H1 permanece fijo y legible.
- **Por qué:** la interacción *es* la arquitectura. El visitante aprende el modelo de negocio
  jugando con él. Cero riesgo de "cool pero vacío". Reutiliza el bloque B4 y ahorra trabajo.
- **Costo:** bajo. SVG + CSS + ~80 líneas de JS. Sin dependencias.

### Opción B — Evidencia en vivo
Una visualización real, alimentada por un dato público que Quantus procese y actualice
automáticamente (indicador territorial, sectorial, laboral). Con una línea: *"esto se actualizó
hace 3 horas, solo."*
- **Por qué:** es la prueba irrefutable de la capacidad — no la afirma, la ejecuta. Genera además
  contenido para `/ideas` y refuerza el producto Observatorio.
- **Riesgo:** requiere un pipeline que no se caiga. Un hero roto es peor que un hero aburrido.
  Necesita monitoreo. Buen candidato para **Fase 4b**, no para el lanzamiento.

### Opción C — El diagnóstico interactivo
El visitante elige su dolor ("no sé qué pasa" / "no sé qué hacer" / "no logro que ocurra" / "no sé
si sirvió") y el hero se recompone mostrando la capacidad, el producto y el caso que corresponden.
- **Por qué:** convierte el hero en un instrumento de calificación, personaliza en el primer
  segundo y captura intención medible.
- **Riesgo:** exige elegir antes de entender qué es Quantus. Funciona mejor **debajo del hero**
  (como bloque B3) que reemplazándolo.

**Recomendación: A en el hero, C como bloque B3, B en Fase 4b.** Las tres son coherentes y
acumulativas.

**Descartar en todos los casos:** partículas conectadas, redes neuronales decorativas, lluvia de
código, números aleatorios en marquesina, globo terráqueo girando. Todo eso comunica *"queremos
parecer tecnológicos"*, que es lo contrario de *"somos rigurosos"*.

### Reglas de interacción para todo el sitio
- Toda animación tiene función: revelar jerarquía, mostrar relación, dar feedback. Nada por gusto.
- `prefers-reduced-motion` respetado (accesibilidad — y muchos compradores institucionales
  auditan esto).
- Nada de scroll hijacking ni parallax pesado. El `background-attachment: fixed` actual se rompe
  en iOS.
- Presupuesto: **< 150 KB de JS**, LCP < 2s en 4G. Un sitio de empresa de datos lento es una
  contradicción medible por cualquiera.

---

## 6. Notas de implementación técnica

*(Detalle en el doc 05, Fase 4.)*

- **Salir del HTML monolítico.** Con 20+ URLs, casos y fichas de producto, editar a mano es
  insostenible. Recomendado: **Astro** con contenido en Markdown (`casos/*.md`, `productos/*.md`)
  → sigue publicándose como estático en GitHub Pages, sin servidor, sin costo. Agregar un caso
  pasa a ser un archivo de texto, y lo puede hacer alguien que no programe.
- **Sin jQuery, sin Bootstrap.** CSS moderno (grid, custom properties). Menos peso, menos deuda,
  control total del diseño.
- **SEO por primera vez:** una URL por producto/caso/sector, `sitemap.xml`, metadatos correctos
  (hoy hay `<meta charset>` duplicado y OG con `http://` en un sitio HTTPS), datos estructurados
  `Organization`.
- **Analítica útil:** GA4 o alternativa sin cookies + eventos de conversión reales (clics en CTA,
  descargas de ficha, formulario). Hoy no hay medición de nada.
- **Formulario** con destino real y respuesta automática. `mailto:` no es un formulario.
- **Bilingüe (ES/EN)** si se persigue cooperación internacional. Decisión de Fase 2, no de Fase 4:
  cambia la estructura de URLs.

---

**Siguiente:** [05-roadmap.md](05-roadmap.md)
