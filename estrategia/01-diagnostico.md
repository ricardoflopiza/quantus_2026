# 01 · Diagnóstico crítico del sitio actual

> Auditoría sobre `docs/index.html` (343 líneas, único documento del sitio) y `www.quantus.cl`.
> Panel: consultor de estrategia B2B · UX strategist · arquitecto de información · copywriter · director de innovación.

---

## 0. Veredicto en una frase

**El sitio comunica un proveedor técnico por hora, no una empresa de conocimiento.**

Un comprador corporativo o público que llega hoy a quantus.cl concluye, en menos de 20 segundos,
que Quantus es *"un analista de datos que programa en R y hace dashboards"*. Esa categoría tiene
tres consecuencias comerciales duras:

1. **Techo de ticket.** Se compra con presupuesto de "servicios informáticos", no con presupuesto
   de "estrategia" o "transformación". Diferencia real: 5–10x.
2. **Comparabilidad destructiva.** Compites contra freelancers y contra el sobrino que sabe Power BI.
   Nadie contrata a McKinsey porque use Excel; hoy el sitio dedica una sección entera a decir que
   Quantus usa R.
3. **Dependencia del fundador.** Todo lo que el sitio promete es una habilidad personal ("levantamos,
   analizamos, modelamos"). Nada es un activo de la empresa: ni método, ni producto, ni evidencia.

Lo grave no es que el sitio esté feo o viejo. Es que **está contando el negocio equivocado**.

---

## 1. Hero

```html
<h1>Investigación <span>Orientada a la Acción</span></h1>
```

Eso es todo. Un H1, sin subtítulo, sin CTA, sobre partículas animadas.

| Problema | Por qué importa |
|---|---|
| **La promesa es el insumo, no el resultado.** "Investigación" es lo que Quantus *hace*, no lo que el cliente *obtiene*. | El comprador no tiene un problema de "falta de investigación". Tiene un problema de decisión: no sabe por qué se le va la gente, no sabe si su programa funciona, no puede justificar el presupuesto ante su directorio. |
| **"Orientada a la Acción" es un descargo de responsabilidad.** Aclara que *esta* investigación sí sirve — lo que admite que la categoría entera no sirve. | Defensivo. Habla desde la sospecha del cliente en lugar de desde su ambición. |
| **Cero CTA.** No hay siguiente paso en la primera pantalla. | El hero es la única pantalla que el 100% de los visitantes ve. Hoy no pide nada. |
| **Cero riesgo asumido.** No hay una afirmación que pudiera ser falsa. | Un posicionamiento que nadie puede refutar es un posicionamiento que nadie recuerda. |
| **particles.js decorativo.** Librería sin mantención desde 2016. Partículas que se conectan entre sí: el cliché visual de "big data" de 2015. | Peor que anticuado: es *genérico*. Esa animación está en 40.000 sitios. Y no comunica nada — es ornamento, no evidencia. Para una empresa cuyo activo es el rigor, la decoración vacía es una contradicción de marca. |

**Diagnóstico UX:** el hero no cumple ninguna de sus tres funciones (decir qué es esto, para quién
es, qué hago ahora). Cumple una cuarta que nadie pidió: entretener.

---

## 2. Home / narrativa

El recorrido actual es:

```
Hero → Quiénes Somos → Nuestros Servicios → "Nos apasionan los datos" → Áreas de Trabajo → Nuestras Tecnologías → Contacto
```

**Seis secciones. Las seis hablan de Quantus. Ninguna habla del cliente.**

Conteo de sujeto gramatical en todo el copy del sitio: *Somos, apoyamos, realizamos, generamos,
levantamos, analizamos, modelamos, predecimos, creamos, automatizamos, trabajamos, nos apasionan,
tenemos, nuestra principal herramienta.* **14 primeras personas del plural. Cero segundas personas.**

El cliente no aparece en su propio proceso de compra. Es un monólogo.

### Bloques específicos

**"Quiénes Somos"** — abre con *"Somos una empresa de profesionales de diversas áreas, apasionados
por la investigación, los datos y la tecnología."* Tres problemas:
- "profesionales de diversas áreas" = no sabemos definirnos.
- "apasionados" = la emoción del proveedor es irrelevante para el comprador. La pasión no es una
  credencial; el método y la evidencia sí.
- Hay una frase buena enterrada: *"generando un conocimiento real de sí mismas y de su entorno"*.
  **Eso sí es el negocio.** Está en la línea 164, en cuerpo de texto, en tercer lugar. Debería ser
  el hero.

**Banner "Nos Apasionan los Datos" / "Tenemos soluciones para pequeñas y grandes ideas"** — el punto
más bajo del sitio. "Soluciones para pequeñas y grandes ideas" significa literalmente nada y
comunica *"tomamos cualquier trabajo"*. Es un anuncio de disponibilidad, no de valor. **Eliminar
completo.**

**"El real crecimiento de una empresa solo puede darse en base a metas medibles, dejando de lado
el trabajo sobre supuestos y prejuicios."** — Aquí sí hay una tesis, y es defendible. Pero está
escrita como sentencia moral hacia el cliente ("dejando de lado prejuicios" acusa al lector de
prejuicioso) en lugar de como propuesta. La tesis se rescata; el tono, no.

---

## 3. Menú

```
Quienes Somos · Servicios · Áreas · Contacto
```

Cuatro entradas, **cuatro categorías internas de Quantus**. Ni una sola formulada desde el problema
del cliente. Es el índice de un folleto institucional de 1998.

Además:
- El logo/brand del navbar apunta a `#` (no a la home).
- No hay estado de navegación útil: el primer `<li class="nav-item active">` está **vacío**
  (líneas 111-112) — un ítem de menú fantasma.
- Al ser one-pager, no hay URLs profundas. **Nada del sitio es enlazable, compartible ni
  indexable por separado.** Para una empresa de conocimiento esto es fatal: no puede posicionar
  ninguna especialidad en buscadores, ni mandar un link a "el caso de X", ni que un cliente
  reenvíe "la ficha de este producto" a su jefatura.

---

## 4. Servicios

```
1. Análisis  →  2. Visualización  →  3. Automatización
```

Este es el error estructural más profundo del sitio, más allá del tono.

**Eso no es una oferta. Es un flujo de trabajo interno expuesto al cliente.** Está numerado 1-2-3
porque describe el orden en que Quantus produce, no una decisión de compra. Y la tercera lo confiesa
textualmente: *"Automatizamos los 2 pasos anteriores"*. El cliente está leyendo el diagrama de
proceso del proveedor.

Consecuencias:
- **Nadie tiene el problema "necesito visualización".** Tienen el problema "mi directorio no me
  cree" o "tengo 14 planillas y ninguna verdad".
- **Los tres se venden como un paquete secuencial** → todo proyecto empieza de cero, se cotiza a
  medida, y no hay nada repetible. Cero escalabilidad, cero margen creciente.
- **No hay entregables, ni duración, ni resultado.** Imposible presupuestar mentalmente. Imposible
  comprar sin una reunión — y la reunión sólo la pide quien ya te conoce. El sitio no genera
  demanda nueva; sólo confirma la existente.
- **Faltan las capacidades más valiosas y mejor pagadas** que Quantus efectivamente ejerce:
  diagnóstico organizacional, evaluación de impacto, diseño de política, participación,
  acompañamiento, transferencia. Nada de eso aparece. El sitio vende la parte más comoditizada del
  portafolio y esconde la parte estratégica.

---

## 5. "Áreas de Trabajo"

```
Educación · Fundaciones · Marketing · Aseguradoras
```

Incoherente en dos niveles:

- **Mezcla de ejes.** Educación y Fundaciones son *sectores*. Aseguradoras es una *industria*.
  Marketing es una *función interna* de cualquier empresa. No son cuatro cosas del mismo tipo.
- **Mezcla de mundos.** Educación + Fundaciones = mundo público/social/desarrollo. Marketing +
  Aseguradoras = mundo comercial. Son dos empresas distintas, con dos lenguajes, dos ciclos de
  compra y dos criterios de credibilidad. Presentadas juntas y sin jerarquía, el mensaje que
  llega es **oportunismo**: "trabajamos con quien pague".

El párrafo introductorio lo empeora: *"Trabajamos con organizaciones de diversa naturaleza como
fundaciones e instituciones educativas, así como PYMES y empresas de mayor tamaño (…) Trabajamos con
todo tipo de empresas."* **"Todo tipo de empresas" = ninguna en particular.** Cuando el público es
todos, la credibilidad es cero: nadie se siente entendido en profundidad.

Y los iconos son stock genérico (birrete, manos, megáfono, paraguas). No hay evidencia sectorial:
ni un cliente, ni una cifra, ni un caso.

---

## 6. "Nuestras Tecnologías" — la sección más costosa del sitio

> *"Nuestra principal herramienta es R, lenguaje de programación estadística de fuente abierta,
> al ser un lenguaje multiparadigma posee una gran comunidad de soporte y desarrollo con más de
> 2000 paquetes…"*

Una sección completa, con imagen de RStudio, **explicándole al cliente qué es R y cuántos paquetes
tiene**.

Esto hay que decirlo sin anestesia: **es la sección que más dinero le cuesta a Quantus.**

- **Reposiciona la empresa hacia abajo.** Quien vende la herramienta se vuelve intercambiable por
  cualquiera que tenga la misma herramienta. El precio pasa a discutirse por hora.
- **Le da al comprador un criterio de descalificación gratis.** Un área de TI que estandarizó en
  Python o Power BI descarta a Quantus por una razón que no tiene nada que ver con su capacidad real.
- **Le habla al interlocutor equivocado.** Al gerente general, al alcalde o al director de fundación
  le da exactamente igual el lenguaje. Le importa si el resultado es defendible.
- **Es autorreferencia técnica**: "2000 paquetes" es un dato de la comunidad de R, no un mérito de
  Quantus. Estás usando tu escaparate para hacerle marketing gratis a R.

**Veredicto: eliminar la sección del sitio público.** El stack técnico va en una nota de anexo
metodológico, o en un `/metodo` orientado a "reproducibilidad y auditabilidad" — que sí es un
argumento de venta (*"cualquier resultado nuestro se puede reauditar línea por línea"*), a
diferencia de "usamos R".

---

## 7. Casos de éxito y clientes: **no existen** (aunque sí existen)

El sitio **no tiene ni un solo caso, ni un cliente, ni una cifra, ni un testimonio, ni un número
de proyectos, ni un año de fundación.** Cero prueba social. Para una empresa de conocimiento —
donde lo único que se compra es *confianza en el criterio ajeno* — esto es el mayor déficit del
sitio junto al posicionamiento.

Y ahora el hallazgo que más duele. En `docs/images/` hay **22 imágenes que el sitio nunca muestra**.
Entre ellas:

```
unesco.png · inter.png · nuevos_aires.png · obs.png · comp.png
research.png · teaching.png · network.png · poll.png · crowd.png · database.png · shiny.png
```

Es decir: **hay logos de clientes e institucionalidad — incluido lo que parece UNESCO — cargados en
el repositorio y no publicados.** Un logo de UNESCO sobre el pliegue cambia la conversación de venta
completa: pasas de "proveedor a evaluar" a "proveedor ya validado por una agencia internacional".
Hoy ese activo está muerto en una carpeta.

También hay assets (`poll`, `crowd`, `teaching`, `network`, `research`) que apuntan a capacidades
—participación, encuestas, formación, análisis de redes— **que el sitio nunca menciona**. La
evidencia de que la oferta real de Quantus es mucho más ancha que la oferta comunicada estaba en
el propio repositorio.

---

## 8. Mensajes y CTA

**No hay CTA.** Ni uno. El único punto de conversión del sitio es una dirección de correo en el
footer, sin verbo, sin propuesta y sin razón para escribir.

Y peor: ese correo es **`rpizarros@quantus-data.com`** en un sitio que vive en **`quantus.cl`** y
cuya marca es *Quantus*. Tres identidades distintas en la misma pantalla. Para un comprador
institucional —sobre todo público, que tiene que justificar a quién le compra— esa inconsistencia
lee como informalidad o como sitio abandonado. Es un cortocircuito de confianza en el único
momento en que el visitante decidió actuar.

Otros defectos de cierre:
- `Copyright © Quantus 2024` **hardcodeado** → hoy el sitio se anuncia como desactualizado.
- **Twitter** enlaza a `href="#"` con `onclick="return false;"` → un ícono de red social que
  visiblemente no lleva a ninguna parte.
- **LinkedIn** apunta a `linkedin.com/company/19110524/admin/` → **es la URL del panel de
  administración**. Cualquier visitante que no sea administrador de la página recibe un error.
  Dos de tres redes sociales están rotas.
- Sin formulario, sin teléfono, sin dirección precisa (sólo "Providencia"), sin RUT ni razón social
  (relevante para licitar), sin política de privacidad (relevante para manejar datos de personas —
  **crítico** en una empresa que hace encuestas y people analytics).

---

## 9. Arquitectura de información

| Dimensión | Estado |
|---|---|
| Profundidad | 1 nivel. Una página. |
| URLs indexables | 1 |
| Rutas de contenido | 0 (sin blog, sin insights, sin publicaciones) |
| Segmentación por audiencia | 0 |
| Segmentación por problema | 0 |
| Páginas de producto | 0 |
| Casos | 0 |
| Método | 0 |
| Equipo | 0 |
| Escalabilidad | Nula: agregar un producto o un caso implica editar a mano un HTML monolítico. |

Además hay deuda técnica que afecta directo al negocio:

- **La medición está muerta.** El `<head>` instala **dos** Google Analytics simultáneos: `gtag.js`
  y el legacy `analytics.js`, ambos contra la propiedad **`UA-138047677-1`**. Las propiedades
  Universal Analytics dejaron de procesar datos en julio de 2023. **Quantus no tiene ni una sola
  visita medida desde entonces**, y el doble script duplicaría los pageviews si estuviera vivo.
  No hay forma de saber si algo de esto funciona.
- **HTTPS.** El DNS apunta correctamente a GitHub Pages (`185.199.10x.153`, `www` →
  `ricardoflopiza.github.io`), pero el certificado que se sirve hoy es el de GitHub y **no cubre
  `quantus.cl` ni `www.quantus.cl`** → el navegador muestra advertencia de sitio no seguro. Es
  consistente con un certificado en aprovisionamiento tras el cambio reciente de `CNAME`; si en
  24h no se resuelve, hay que activar *Enforce HTTPS* en la configuración de Pages. **Verificar
  antes que cualquier otra cosa: hoy el sitio es inaccesible sin advertencia.**
- Stack: Bootstrap 4 + jQuery + Font Awesome 5 por CDN + plantilla con el copyright de
  Start Bootstrap 2019 aún en el CSS. `.DS_Store` y `_notes/dwsync.xml` (metadatos de Dreamweaver)
  versionados en el repo.
- `float: center` en `.screen` (no existe esa propiedad), `<img align="right">` (HTML de 1997),
  imágenes con `background-attachment: fixed` que se rompe en iOS.

---

## 10. Posicionamiento: qué categoría ocupa hoy Quantus

| | Hoy comunica | Debería comunicar |
|---|---|---|
| **Categoría** | Servicios de datos y desarrollo | Inteligencia para decidir |
| **Unidad de venta** | Proyecto a medida | Capacidad + producto |
| **Promesa** | "Investigación orientada a la acción" | "Decisiones que resisten el escrutinio" |
| **Argumento** | Herramientas (R), pasión, integración | Método, evidencia, resultados verificables |
| **Interlocutor** | Analista, jefe de TI, encargado de estudios | Directorio, gerencia general, autoridad pública |
| **Prueba** | Ninguna | Casos, clientes, métricas de impacto |
| **Riesgo asumido** | Ninguno | Explícito y medible |
| **Escalabilidad** | Depende del fundador | Productos operables por un equipo |

**El problema de fondo no es de diseño ni de redacción: es que Quantus está vendiendo sus medios
de producción en lugar de su criterio.** Los medios (software, dashboards, ciencia de datos,
investigación) son exactamente lo que se está comoditizando más rápido en el mercado — y en 2026,
lo que la IA abarata más rápido. El criterio para saber *qué preguntar*, *qué evidencia es
suficiente* y *qué hacer con el resultado* es lo que no se comoditiza. Hoy el sitio vende la
mitad barata.

---

## 11. Qué se rescata

No todo se tira. Sobrevive material real:

1. **La tesis central**, enterrada en el párrafo de "Quiénes Somos": *"generar un conocimiento real
   de sí mismas y de su entorno"* → esto es el posicionamiento, a un ajuste de distancia.
2. **La convicción sobre medición vs. supuestos** → es una postura, y las posturas venden.
3. **La integración de disciplinas** → hoy declarada ("mirada integradora"), nunca demostrada.
   Es el diferenciador estructural real y está desperdiciado como adjetivo.
4. **Los activos de prueba social sin publicar** (logos de clientes en `images/`).
5. **La paleta** (`#3D6B96` azul / `#77BBC8` celeste) es sobria y utilizable; sirve de base y no
   contradice el nuevo posicionamiento.
6. **El dominio `quantus.cl`** — corto, memorable, con extensión país. Hay que consolidar todo ahí
   (incluido el correo) y dejar de dispersar la marca.

---

**Siguiente:** [02-posicionamiento.md](02-posicionamiento.md)
