/**
 * Contenido de producto ADMIX (videos de la plantilla + landing FREE/PRO).
 * Los IDs de YouTube salen de los hipervínculos de «Cómo usar» en el Excel.
 */

export const ADMIX_LANDING_PATH = '/admix';

/** Slug legacy que aparece en descripciones de YouTube del curso / plantilla. */
export const ADMIX_LEGACY_DOWNLOAD_SLUG =
  'descarga-gratis-plantilla-excel-avanzada-control-inventario';

export interface AdmixGuideVideo {
  title: string;
  description: string;
  youtubeUrl: string;
}

/** Videos del panel «Cómo manejar» de ADMIX FREE (orden de la plantilla). */
export const ADMIX_GUIDE_VIDEOS: readonly AdmixGuideVideo[] = [
  {
    title: 'Cómo desbloquear la herramienta',
    description: 'Activa el archivo descargado en Windows antes de abrir ADMIX.',
    youtubeUrl: 'https://youtu.be/Jcfzt_Cw6pw',
  },
  {
    title: 'Crear productos',
    description: 'Alta de ítems, códigos y datos básicos del catálogo.',
    youtubeUrl: 'https://youtu.be/fH6AlxcuhCg',
  },
  {
    title: 'Registro de entradas',
    description: 'Compras o ingresos de mercancía al kardex.',
    youtubeUrl: 'https://youtu.be/HXqDvhnRT7s',
  },
  {
    title: 'Registro de salidas',
    description: 'Ventas o egresos de inventario con validaciones.',
    youtubeUrl: 'https://youtu.be/PMnQfKfIjtM',
  },
  {
    title: 'Devoluciones en entradas',
    description: 'Devolver mercancía al proveedor sin romper el kardex.',
    youtubeUrl: 'https://youtu.be/udBGzmdn0Wk',
  },
  {
    title: 'Devoluciones en salidas',
    description: 'Devoluciones de clientes sobre salidas ya registradas.',
    youtubeUrl: 'https://youtu.be/lKT6troaT0U',
  },
  {
    title: 'Leer reporte de inventario',
    description: 'Informe, filtros y lectura de existencias valorizadas.',
    youtubeUrl: 'https://youtu.be/7k857U68KXE',
  },
  {
    title: 'Crear terceros (clientes y proveedores)',
    description: 'Maestro de terceros para documentos y exportaciones.',
    youtubeUrl: 'https://youtu.be/W3hS6h5M_-U',
  },
  {
    title: 'Crear tipos documentales',
    description: 'Tipos de documento para entradas, salidas y devoluciones.',
    youtubeUrl: 'https://youtu.be/WzV5Kh5WEo4',
  },
  {
    title: 'Modificar documentos',
    description: 'Corregir movimientos ya grabados con control.',
    youtubeUrl: 'https://youtu.be/bnwjQs05SW0',
  },
  {
    title: 'Exportar terceros, kardex y documentos',
    description: 'Sacar datos a hojas o archivos para análisis externo.',
    youtubeUrl: 'https://youtu.be/dQ7YHk95nl4',
  },
] as const;

export const ADMIX_COURSE = {
  categorySlug: 'curso-control-inventarios-en-excel',
  title: 'Curso Inventarios en Excel',
  description:
    'Temario gratuito con videos: valoración, PEPS/UEPS, promedio ponderado y práctica paso a paso. Complementa el uso de ADMIX.',
  playlistUrl: 'https://youtube.com/playlist?list=PLRR0O7Ber9Iz9cepC8ztdOStVwiiqz7nI',
} as const;

export const ADMIX_FREE_FEATURES = [
  'Kardex con promedio ponderado y existencias valorizadas',
  'Registro de entradas, salidas y devoluciones con formularios',
  'Catálogo de productos y maestro de terceros',
  'Tipos documentales y modificación controlada de movimientos',
  'Informe de inventario con filtros y actualización',
  'Exportación de terceros, kardex y documentos',
  'Videos guía embebidos desde la propia plantilla',
  'Ideal para practicar, microempresas y talleres del curso',
] as const;

export const ADMIX_PRO_FEATURES = [
  'Cuentas por cobrar vinculadas a salidas y clientes',
  'Cuentas por pagar vinculadas a entradas y proveedores',
  'Mayor capacidad de registros y catálogos amplios',
  'Nueva interfaz más clara para operación diaria',
  'Reportes de cartera, antigüedad y flujo de caja operativo',
  'Tableros adicionales de rotación y alertas de stock',
  'Mejoras de soporte y actualizaciones prioritarias',
  'Exportaciones y vistas pensadas para cierre contable',
] as const;
