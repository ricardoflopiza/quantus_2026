# 05 · Roadmap de implementación

> Principio rector: **el sitio se toca al final.** Las tres primeras fases producen decisiones y
> texto, no código. Si se invierte el orden se obtiene un sitio nuevo contando la misma historia
> vieja — que es exactamente lo que ocurrió en la versión actual.

---

## Fase 0 · Higiene (esta semana, 1 día de trabajo)

Independiente de todo lo demás. Son errores que hoy cuestan clientes.

| # | Acción | Por qué es urgente |
|---|---|---|
| 0.1 | **Resolver el certificado HTTPS** de `quantus.cl` / `www.quantus.cl` | El navegador muestra hoy advertencia de sitio no seguro → pérdida total del visitante. **Bloqueante.** |
| 0.2 | Correo unificado a `@quantus.cl` (alias, redirección) | Tres marcas en la misma pantalla destruyen confianza en el punto de conversión. |
| 0.3 | Arreglar LinkedIn (quitar `/admin/`), eliminar el Twitter roto | Dos de tres redes no funcionan. |
| 0.4 | Copyright dinámico | El sitio se anuncia como desactualizado. |
| 0.5 | **Publicar los logos de clientes** que ya están en `images/` | El cambio con mayor retorno por hora de todo el proyecto. Verificar autorización de uso. |
| 0.6 | GA4 (o analítica sin cookies) reemplazando el UA muerto | Sin línea base de tráfico no se puede evaluar ninguna fase siguiente. **Hacerlo antes de cambiar contenido.** |
| 0.7 | Purgar `.DS_Store`, `_notes/`, imágenes sin uso | Higiene de repositorio. |

**Criterio de salida:** el sitio carga sin advertencias, con logos de clientes visibles, un solo
correo de marca y medición funcionando.

---

## Fase 1 · Reposicionamiento (3–4 semanas)

**No se toca el sitio.** Se decide qué empresa es Quantus.

### Actividades
| Actividad | Detalle | Entregable |
|---|---|---|
| 1.1 Validación externa | **8–10 entrevistas de 45 min**: 3 clientes actuales, 3 clientes perdidos o cotizaciones no cerradas, 2 compradores del segmento objetivo que nunca compraron, 1–2 socios/competidores. Preguntas: ¿cómo describirías lo que hace Quantus a un colega? ¿qué problema tenías cuando lo contrataste? ¿con quién más lo comparaste? ¿qué te habría hecho comprar más? | Informe de percepción actual vs. deseada. **Es la fase que más gente se salta y la que más ahorra: revela si "Radiografía Organizacional" se entiende o suena a otra cosa.** |
| 1.2 Decisión de categoría y promesa | Elegir entre las opciones A/B/C del doc 02 §2. Decisión del fundador, informada por 1.1. | Plataforma de posicionamiento de 1 página (categoría, promesa, 5 mensajes, a quién no). |
| 1.3 Decisión de arquitectura de capacidades | 4 capacidades + motor (recomendado) vs. 5 líneas renombradas. | Diagrama y definiciones cerradas. |
| 1.4 Definición de segmentos y política de encargos | Confirmar los 3 segmentos y **escribir qué encargos se dejan de tomar** (y en qué plazo, porque son caja hoy). | Documento interno de criterios de admisión. |
| 1.5 Auditoría de activos de prueba | Inventario de todo proyecto de los últimos 5 años: cliente, problema, entregable, **resultado con cifra**, autorización para publicar. | Planilla de casos candidatos. |

**Criterio de salida:** puedes explicar Quantus en 30 segundos sin usar las palabras *software,
dashboard, investigación, datos* — y dos personas distintas del equipo lo explican igual.

**Riesgo de esta fase:** paralizarse buscando el posicionamiento perfecto. Es una hipótesis, no
una lápida: se lanza y se corrige con datos de Fase 5.

---

## Fase 2 · Nueva arquitectura de contenidos (4–6 semanas)

Todo en texto. Documentos, no páginas.

| Actividad | Entregable |
|---|---|
| 2.1 Cerrar el catálogo | Los 11–12 productos con nombre definitivo y ficha completa (7 campos). **Descartar los que no pasen el test de independencia de personas** (doc 02 §4). |
| 2.2 Manuales internos | Para los **3 productos prioritarios** (recomendado: P1 Radiografía, P8 Tablero, P9 Automatización): alcance, guion metodológico, plantillas de entregable, criterios de calidad. *Esto es lo que permite contratar y delegar; es más valioso que el sitio.* |
| 2.3 Escribir los casos | **Mínimo 6, ideal 9** (2–3 por capacidad, cubriendo los 3 segmentos). Formato `Situación → Qué hicimos → Resultado con cifra`. Gestionar autorizaciones en paralelo (es lo que más demora). |
| 2.4 Copy maestro | Home completa (12 bloques del doc 04 §3), 4 páginas de capacidad, 12 fichas, `/metodo`, `/nosotros`. Un solo autor para asegurar voz única. |
| 2.5 Contenido de `/ideas` | **3 piezas al lanzamiento.** Recomendado: una tesis de posicionamiento ("por qué el informe y el sistema no pueden ir separados"), un análisis con datos propios, una nota metodológica. |
| 2.6 Legal | Política de privacidad y tratamiento de datos. No es trámite: en encuestas y people analytics **es argumento de venta**. |
| 2.7 Mapa de URLs y redirecciones | Sitemap final + plan de redirección de los anchors actuales (`#services`, `#fields`, `#who_inicial`) para no perder los enlaces existentes. |

**Criterio de salida:** existe un documento con **todo** el texto del sitio nuevo, aprobado. Ni una
página del sitio sin caso o entregable concreto que la respalde.

**Trampa a evitar:** llegar a Fase 4 sin casos. Sin casos, el sitio nuevo es sólo un sitio viejo
mejor escrito. **Si sólo se puede hacer una cosa de esta fase, es 2.3.**

---

## Fase 3 · Rediseño UX (3–4 semanas, solapable con Fase 2)

| Actividad | Entregable |
|---|---|
| 3.1 Wireframes | Home + producto + caso + capacidad, en gris, **con el copy real de Fase 2** (nunca con lorem ipsum: el texto real cambia el layout). |
| 3.2 Sistema visual | Paleta (base `#3D6B96` / `#77BBC8`, ampliada con neutros y un acento de datos), tipografía (evaluar reemplazo de Rajdhani por una serif o humanista de más autoridad — Rajdhani es condensada tecnológica, lee "startup", no "empresa de conocimiento"), escala, grilla, componentes. |
| 3.3 Sistema de visualización de datos | Es marca, no adorno: los gráficos de casos e informes tienen que verse como un solo sistema. Paleta de datos separada de la paleta de marca. |
| 3.4 Prototipo del hero interactivo | Opción A del doc 04 §5, probado en móvil. |
| 3.5 Prueba con usuarios | **5 personas del perfil comprador**, prototipo, 20 min cada una. Pregunta única: *"¿qué hace esta empresa y qué le pedirías?"* |
| 3.6 Accesibilidad y performance | Contraste AA, navegación por teclado, `prefers-reduced-motion`, presupuesto de peso. |

**Criterio de salida:** 4 de 5 personas de la prueba describen correctamente qué hace Quantus y
mencionan al menos un producto.

---

## Fase 4 · Implementación técnica (3–4 semanas)

| Actividad | Detalle |
|---|---|
| 4.1 Stack | **Astro + Markdown**, sin jQuery ni Bootstrap. Contenido en `casos/*.md` y `productos/*.md` → agregar un caso = escribir un archivo. Deploy estático en GitHub Pages (mismo costo cero, mismo dominio). |
| 4.2 Construcción | Sistema de componentes → plantillas de producto y caso → páginas singulares. En ese orden. |
| 4.3 Conversión | Formulario con destino real + agenda embebida + autorespuesta + notificación. Fichas de producto descargables en PDF (captura de contacto). |
| 4.4 Medición | GA4 con eventos: CTA del hero, CTA de cierre, vista de ficha, descarga, envío de formulario, profundidad de scroll en casos. |
| 4.5 SEO técnico | Metadatos por página, OG por página (con `https://`), `sitemap.xml`, `robots.txt`, `Organization` estructurado, redirecciones de Fase 2.7. |
| 4.6 QA | Móvil real (no sólo responsive en el navegador), Safari iOS, Lighthouse ≥ 90 en las cuatro métricas, revisión ortográfica y de enlaces. |
| 4.7 Lanzamiento | Publicar, verificar indexación, anunciar en LinkedIn con la pieza de posicionamiento de 2.5. |

**Fase 4b (posterior, 2–3 semanas):** hero con evidencia en vivo (opción B), `/ideas` con
publicación regular, versión EN si se persigue cooperación internacional.

**Criterio de salida:** sitio publicado, medido, indexado, y **el equipo puede agregar un caso sin
pedirle nada a un programador.**

---

## Fase 5 · Operación (permanente)

El reposicionamiento no termina con el lanzamiento; ahí empieza a medirse.

| Ritmo | Acción |
|---|---|
| Mensual | 1 pieza en `/ideas`. Revisión de métricas de conversión. |
| Trimestral | 1 caso nuevo publicado. Revisión del catálogo: qué producto no se vendió y por qué. |
| Semestral | 2–3 entrevistas a clientes nuevos: *"¿qué entendiste del sitio antes de contactarnos?"* |
| Anual | Revisión de la plataforma de posicionamiento. |

---

## Cronograma

```
Semana   1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16
Fase 0   ▓
Fase 1      ▓▓▓▓▓▓▓▓▓▓▓
Fase 2               ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
Fase 3                        ▓▓▓▓▓▓▓▓▓▓▓
Fase 4                                 ▓▓▓▓▓▓▓▓▓▓▓
Fase 5                                            ▓▓▓▓▓▓→
```

**~4 meses** al lanzamiento, con solapamiento entre 2 y 3. La ruta crítica es **2.3 (casos)**, no
el diseño ni el desarrollo — porque depende de autorizaciones de terceros. Empezar a pedirlas en
la semana 1.

### Versión mínima (si hay urgencia comercial)

Si hay una licitación o una reunión importante en 4 semanas, el orden de mayor retorno es:

1. Fase 0 completa (1 día).
2. Reescribir el hero, "Quiénes somos" y "Servicios" del HTML actual con el copy nuevo, y
   **eliminar** el banner de la pasión, "Áreas" y "Nuestras Tecnologías" (2 días).
3. Publicar logos + 3 casos con cifra en la misma one-pager (1 semana).
4. Cambiar el correo del footer por un CTA de diagnóstico (1 hora).

**Eso ya cambia la categoría percibida sin rediseño alguno** — y demuestra el punto de fondo: el
problema nunca fue el diseño.

---

## Métricas de éxito

| Métrica | Hoy | 6 meses post-lanzamiento |
|---|---|---|
| URLs indexadas | 1 | 20+ |
| Casos publicados con cifra | 0 | 9 |
| Clientes visibles | 0 | 5+ |
| Solicitudes de diagnóstico / mes | no medido | 4–8 |
| % de tráfico que llega a una ficha de producto | — | > 25% |
| Ticket promedio | línea base a establecer | +30% |
| **Ingreso recurrente / costo fijo** | ≈ 0% | **> 30%** |
| Encargos ejecutables sin el fundador | ≈ 0 | 3 productos con manual |
| "¿Qué hace Quantus?" respondido bien por un desconocido | no | 4 de 5 |

La penúltima y la antepenúltima son las que realmente importan: **son las únicas que distinguen una
empresa de una práctica profesional.**

---

## Riesgos y mitigaciones

| Riesgo | Mitigación |
|---|---|
| **Quedar demasiado abstracto** — "consultoría estratégica" genérica, indistinguible de cualquier otra | Los 12 productos con entregables concretos y duración son el ancla. Nunca publicar una capacidad sin productos y casos debajo. |
| **La trampa del "hacemos todo"** — 4 capacidades × 12 productos puede leerse como dispersión | Es el riesgo real y se controla con **jerarquía**: 3 productos destacados en home, un segmento núcleo, y una frase explícita de a quién no se le vende. Los 12 se descubren navegando, no se declaran de golpe. |
| **Perder los encargos técnicos que hoy pagan las cuentas** | El nuevo posicionamiento no prohíbe tomarlos, sólo deja de promocionarlos. P9 (Automatización) es la puerta legítima para ese tipo de demanda, ya subordinada al ciclo. |
| **Casos que no se pueden publicar** (confidencialidad pública o corporativa) | Empezar las autorizaciones en semana 1. Alternativa: caso anonimizado por sector con cifra verificada por el cliente. |
| **No hay contenido para `/ideas`** y la sección queda muerta | No lanzar `/ideas` sin 3 piezas y sin compromiso mensual. Una sección vacía es peor que su ausencia. |
| **El sitio queda mejor que la empresa** — la promesa supera lo entregable con el equipo actual | Los manuales de Fase 2.2 y la secuencia de contratación del doc 03 son la mitigación. No prometer capacidades que no tengan al menos una persona asignada. |
| **Reescribir es más difícil que rediseñar** y la fase 2 se estira indefinidamente | Un solo autor del copy, plazo fijo, y aceptar v1 imperfecta. El sitio es corregible; el tiempo perdido no. |
| **Pérdida de SEO existente** | Es un riesgo bajo: hoy hay 1 URL y ninguna medición. **Casi todo lo que se haga es ganancia neta.** |

---

## Lo esencial, en tres frases

1. **El problema no es el diseño ni la animación: es que Quantus vende sus medios de producción
   (datos, software, R, dashboards) en lugar de su criterio** — y los medios son justo lo que el
   mercado y la IA están abaratando más rápido.
2. **La corrección estructural es organizar la empresa alrededor del ciclo de decisión del cliente**
   (Comprender → Diseñar → Construir → Aprender), con la capacidad técnica como motor transversal y
   nunca como línea de negocio.
3. **La independencia del fundador no se logra contratando: se logra productizando** — 12 productos
   con alcance, método y entregables escritos, de los cuales al menos tres se venden por suscripción.
