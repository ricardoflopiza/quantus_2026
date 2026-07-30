import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Capacidades: las cuatro fases del ciclo. Son narrativa — posicionan, no se cotizan.
 * Su cantidad es fija: agregar una quinta es una decisión estratégica, no editorial.
 */
const capacidades = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/capacidades' }),
  schema: z.object({
    orden: z.number(),
    numeral: z.string(),          // ①②③④
    titulo: z.string(),           // "Comprender"
    resumen: z.string(),          // una línea, para la tarjeta del ciclo
    dolor: z.string(),            // la frase del cliente
    descripcion: z.string(),      // párrafo de la página
    disciplinas: z.array(z.string()),
  }),
});

/**
 * Productos: unidades comprables y repetibles. Los siete campos de la ficha son
 * obligatorios a propósito — si un producto no puede responderlos, no es un producto.
 */
const productos = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/productos' }),
  schema: z.object({
    codigo: z.string(),                     // P1, P2… X1
    orden: z.number(),
    titulo: z.string(),
    resultado: z.string(),                  // qué logra el cliente, en una línea
    capacidad: z.string(),                  // slug de la capacidad; 'transversal' para X1
    formato: z.enum(['proyecto', 'suscripcion', 'retainer']),
    duracion: z.string(),
    puertaDeEntrada: z.boolean().default(false),
    destacado: z.boolean().default(false),  // aparece en la home
    problema: z.string(),                   // en palabras del cliente
    paraQuien: z.string(),
    noEsParaUsted: z.string(),              // descalificar sube la credibilidad
    entregables: z.array(z.string()),
    metodologias: z.array(z.string()),
    capacidadesRequeridas: z.array(z.string()),
    combinaCon: z.array(z.string()),        // códigos de otros productos
    resultados: z.array(z.string()),
  }),
});

/**
 * Casos: `borrador: true` los mantiene fuera del sitio publicado.
 * Regla editorial: un caso sin cifra no se publica.
 */
const casos = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/casos' }),
  schema: z.object({
    titulo: z.string(),
    cliente: z.string(),
    sector: z.enum(['publico', 'fundaciones', 'organizaciones']),
    anio: z.number(),
    capacidad: z.string(),
    productos: z.array(z.string()),
    situacion: z.string(),
    intervencion: z.string(),
    resultado: z.string(),
    cifra: z.object({ valor: z.string(), glosa: z.string() }),
    borrador: z.boolean().default(true),
  }),
});

/** Ideas: publicaciones propias. Señal de empresa que piensa. */
const ideas = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/ideas' }),
  schema: z.object({
    titulo: z.string(),
    bajada: z.string(),
    fecha: z.date(),
    tipo: z.enum(['tesis', 'analisis', 'nota metodologica']),
    borrador: z.boolean().default(false),
  }),
});

export const collections = { capacidades, productos, casos, ideas };
