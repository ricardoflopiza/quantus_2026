---
codigo: P8
orden: 8
titulo: Tablero de Decisión
resultado: La reunión de directorio discute qué hacer, no si el número está bien.
capacidad: construir
formato: suscripcion
duracion: 8 a 12 semanas de implantación, luego continuo
puertaDeEntrada: false
destacado: true
problema: "«Tengo catorce reportes que no cuadran entre sí, llegan tarde, y en la reunión de directorio discutimos las cifras en lugar de discutir las decisiones.»"
paraQuien: Alta dirección, control de gestión, jefaturas de división, directorios y consejos.
noEsParaUsted: Si la organización no tiene acuerdo sobre qué indicadores importan, el tablero va a automatizar el desacuerdo. Esa conversación va primero, y es parte del trabajo.
entregables:
  - Definición formal de cada indicador, con dueño, fórmula y fuente
  - Integración automática de las fuentes de datos
  - "Tablero por nivel de decisión: directorio, gerencia y operación"
  - Alertas y reportes automáticos
  - Rutina de gobierno del dato, con responsables y periodicidad
metodologias:
  - Diseño de indicadores desde la decisión hacia atrás, no desde el dato disponible
  - Gobierno del dato con responsables nombrados
  - Modelamiento e integración de fuentes
  - Diseño de visualización orientado a la decisión
capacidadesRequeridas:
  - Ingeniería de datos
  - Control de gestión
  - Visualización
  - Modelamiento predictivo
  - Facilitación con directorio
combinaCon: [P1, P7, P9, P10]
resultados:
  - Una sola versión de cada cifra, con dueño identificado
  - Reportes que llegan solos y a tiempo, sin trabajo manual
  - Reuniones de dirección que ocupan su tiempo en decidir
---

El entregable de más valor de este producto no es el tablero: es **la definición formal de los
indicadores**. Cuál es exactamente la fórmula, de qué fuente sale, quién responde por ella y cada
cuánto se actualiza. Es el trabajo que casi nadie hace y es el que resuelve el problema de fondo,
porque catorce reportes que no cuadran son casi siempre catorce definiciones distintas del mismo
concepto.

Los indicadores se diseñan desde la decisión hacia atrás. La pregunta no es qué datos tenemos
disponibles, sino qué decisión hay que tomar, con qué frecuencia, y qué habría que saber para
tomarla mejor. Muchos tableros muestran todo lo que se puede medir y no ayudan a decidir nada.

Una vez que el flujo está limpio y automatizado, agregar capacidad predictiva —rotación, demanda,
morosidad, deserción— es un paso corto, porque la infraestructura difícil ya está hecha.
