/**
 * Configuración del sitio. Los valores que hay que completar están marcados.
 */

/** Correo de contacto público. Debe existir como buzón o alias en el dominio. */
export const CORREO = 'contacto@quantus.cl';

/**
 * Endpoint del formulario de contacto.
 *
 * GitHub Pages sirve archivos estáticos: no puede procesar un POST. Para que el
 * formulario envíe de verdad hace falta un servicio externo — Formspree, Basin,
 * Web3Forms o similar. Crear la cuenta, copiar la URL del formulario acá, y listo.
 *
 * Mientras esté vacío, el formulario no queda roto: abre el cliente de correo con
 * los campos ya redactados. Funciona, pero pierde a quien usa webmail sin cliente
 * configurado — por eso conviene completarlo.
 */
export const ENDPOINT_FORMULARIO = '';

/**
 * URL de agendamiento (Calendly, Cal.com, Google Calendar appointments).
 * Si está vacía, la página de contacto no muestra el botón de agenda directa.
 */
export const URL_AGENDA = '';

/**
 * Identificador de medición GA4 (formato G-XXXXXXXXXX).
 *
 * La propiedad antigua del sitio (UA-138047677-1) es Universal Analytics y dejó de
 * procesar datos en julio de 2023: no sirve. Crear una propiedad GA4 nueva y pegar
 * el identificador acá. Vacío = no se carga ningún script de analítica.
 */
export const GA4 = '';
