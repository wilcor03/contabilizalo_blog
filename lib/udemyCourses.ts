export const COURSES_LANDING_PATH = '/cursos/certificados';

export type UdemyCourse = {
  slug: string;
  title: string;
  shortTitle: string;
  udemyUrl: string;
  image: string;
  imageAlt: string;
  free: boolean;
  featured: boolean;
  rating: string;
  ratingsCount: number;
  students?: number;
  hours: string;
  lectures: number;
  level: string;
  eyebrow: string;
  promise: string;
  problem: string;
  example: string;
  forWho: string[];
  outcomes: string[];
  syllabus: { title: string; detail: string }[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  h1: string;
  workload: string;
  related: string[];
  faq: { q: string; a: string }[];
};

export const UDEMY_COURSES: UdemyCourse[] = [
  {
    slug: 'contabilidad-excel-macros',
    title: 'ConTabilidad + Excel, Macros: crea tu propio sistema contable',
    shortTitle: 'Contabilidad + Excel',
    udemyUrl:
      'https://www.udemy.com/course/curso-contabilidad-excel-vba-power-query/?referralCode=148BBB42F407B38605F4',
    image: '/cursos/contabilidad-excel-macros.jpg',
    imageAlt: 'Sistema contable en Excel con libro diario, inventario y reportes',
    free: false,
    featured: true,
    rating: '4,4',
    ratingsCount: 115,
    students: 772,
    hours: '17,5 horas',
    lectures: 157,
    level: 'Todos los niveles',
    eyebrow: 'Curso principal',
    promise: 'Aprende contabilidad y arma en Excel el sistema con el que registras, consultas y reportas.',
    problem:
      'Saber la teoría no basta cuando el día a día pide un libro diario, un inventario y un estado financiero que se puedan revisar. Este curso une las dos cosas: primero entiendes el asiento, después lo dejas funcionando en Excel.',
    example:
      'Imagina una tienda que compra a crédito, vende y necesita ver cuánto le deben y cuánto ganó. En el curso registras esas compras y ventas, mueves el inventario y sacas el estado de resultados y la situación financiera desde los mismos datos.',
    forWho: [
      'Estudiantes que ya vieron la cuenta T y quieren practicarla en Excel',
      'Auxiliares y emprendedores que llevan la contabilidad en hojas de cálculo',
      'Quien quiere pasar de macros sencillas a formularios y una base en Access',
    ],
    outcomes: [
      'Registrar compras, ventas, devoluciones e inventario',
      'Armar balance de comprobación, resultados y situación financiera',
      'Automatizar el libro diario con macros y formularios',
      'Conectar el libro con Access para guardar los datos fuera de la hoja',
    ],
    syllabus: [
      {
        title: 'La base contable',
        detail: 'Cuentas, cuenta T, partida doble, naturaleza de las cuentas y causación.',
      },
      {
        title: 'El movimiento del negocio',
        detail: 'Libro diario, terceros, IVA, compras, ventas, devoluciones e inventario.',
      },
      {
        title: 'Los informes',
        detail: 'Saldos, tablas dinámicas, balance de comprobación, tablero y estados financieros.',
      },
      {
        title: 'El sistema',
        detail: 'Macros, formularios, VBA, consultas y conexión con Access.',
      },
    ],
    seoTitle: 'Curso de contabilidad y Excel con macros',
    seoDescription:
      'Curso en Udemy para aprender contabilidad y armar tu sistema en Excel: libro diario, inventario, reportes, macros y Access. El certificado lo emite Udemy.',
    keywords: [
      'curso contabilidad excel',
      'contabilidad y macros excel',
      'sistema contable en excel',
      'curso contabilidad udemy',
      'curso de contabilidad y excel',
    ],
    h1: 'Curso de contabilidad y Excel con macros',
    workload: 'PT17H30M',
    related: ['macros-vba-excel', 'excel-power-query-power-pivot', 'power-pivot-dax-gratis'],
    faq: [
      {
        q: '¿Qué se aprende en este curso de contabilidad y Excel?',
        a: 'Se ven las bases contables y se arma en Excel un sistema con libro diario, inventario, reportes, macros y una conexión con Access.',
      },
      {
        q: '¿Sirve si apenas estoy empezando contabilidad?',
        a: 'Sí. El curso parte de cuentas, cuenta T y partida doble, y después sube a reportes y automatización.',
      },
      {
        q: '¿Quién emite el certificado?',
        a: 'Udemy emite el certificado de finalización cuando terminas el curso. Contabilizalo no emite ese certificado.',
      },
      {
        q: '¿Dónde veo el precio?',
        a: 'El precio vigente lo muestra la ficha del curso en Udemy, porque cambia con las promociones de la plataforma.',
      },
    ],
  },
  {
    slug: 'power-pivot-dax-gratis',
    title: 'Introducción a Power Pivot y DAX',
    shortTitle: 'Power Pivot gratis',
    udemyUrl:
      'https://www.udemy.com/course/curso-power-pivot-gratis/?referralCode=96369E47DA72A2EC5D0B',
    image: '/cursos/power-pivot-dax-gratis.jpg',
    imageAlt: 'Modelo de datos de Excel con tablas relacionadas y un informe',
    free: true,
    featured: false,
    rating: '4,4',
    ratingsCount: 482,
    students: 17093,
    hours: '1 hora 15 min',
    lectures: 11,
    level: 'Introducción',
    eyebrow: 'Curso gratis',
    promise: 'En poco más de una hora ves cómo relacionar tablas y calcular con DAX, sin llenar la hoja de fórmulas.',
    problem:
      'Cuando el informe junta ventas, productos y clientes, las fórmulas se vuelven lentas y difíciles de revisar. Power Pivot guarda esas tablas relacionadas y deja el cálculo en medidas.',
    example:
      'Tienes una tabla de ventas y otra de productos. En vez de buscar el costo con una fórmula en cada fila, relacionas las dos tablas y armas una tabla dinámica que suma por categoría.',
    forWho: [
      'Quien ya usa tablas dinámicas y quiere cruzar varias tablas',
      'Contadores y auxiliares que arman informes desde Excel',
      'Quien quiere probar Power Pivot antes de un curso más largo',
    ],
    outcomes: [
      'Activar Power Pivot y cargar tablas al modelo',
      'Distinguir una columna calculada de una medida',
      'Usar medidas sencillas con tablas dinámicas',
      'Ver para qué sirve el modelado cuando hay más de una tabla',
    ],
    syllabus: [
      {
        title: 'Entrar al modelo',
        detail: 'Habilitar Power Pivot y decidir cuándo usarlo en lugar de la hoja.',
      },
      {
        title: 'DAX desde cero',
        detail: 'Medidas, columnas calculadas y el uso de esas medidas en tablas dinámicas.',
      },
      {
        title: 'Varias tablas',
        detail: 'Relacionar tablas y consultarlas juntas en un informe.',
      },
    ],
    seoTitle: 'Curso gratis de Power Pivot y DAX en Excel',
    seoDescription:
      'Curso gratis en Udemy para empezar con Power Pivot, medidas DAX y tablas relacionadas en Excel. Dura poco más de una hora y el certificado lo emite Udemy.',
    keywords: [
      'curso power pivot gratis',
      'dax excel gratis',
      'power pivot desde cero',
      'modelo de datos excel',
      'curso dax gratis',
    ],
    h1: 'Curso gratis de Power Pivot y DAX en Excel',
    workload: 'PT1H15M',
    related: ['excel-power-query-power-pivot', 'contabilidad-excel-macros'],
    faq: [
      {
        q: '¿El curso de Power Pivot es gratis?',
        a: 'Sí. Udemy ofrece este curso de introducción como gratis. Dura 1 hora y 15 minutos.',
      },
      {
        q: '¿Necesito saber tablas dinámicas?',
        a: 'Ayuda haber usado una tabla dinámica. El curso muestra cómo relacionar tablas y calcular con medidas DAX.',
      },
      {
        q: '¿Qué diferencia hay con el curso de Power Query?',
        a: 'Este curso corto presenta Power Pivot y DAX. El curso de Excel práctico cubre limpieza con Power Query, modelo y tableros.',
      },
      {
        q: '¿Udemy da certificado en un curso gratis?',
        a: 'Al terminar, el certificado de finalización lo emite Udemy.',
      },
    ],
  },
  {
    slug: 'macros-vba-excel',
    title: 'De 0 a máster en macros y VBA de Excel',
    shortTitle: 'Macros y VBA',
    udemyUrl:
      'https://www.udemy.com/course/de-0-a-experto-en-macros-y-vba-excel-facil-para-humanos/?referralCode=E7FC50E0FB91493D69A3',
    image: '/cursos/macros-vba-excel.jpg',
    imageAlt: 'Botones de Excel que automatizan una tarea repetida',
    free: false,
    featured: false,
    rating: '4,4',
    ratingsCount: 64,
    hours: '10,5 horas',
    lectures: 92,
    level: 'Hasta nivel experto',
    eyebrow: 'Automatización',
    promise: 'Pasa de grabar una macro a construir formularios y pequeñas aplicaciones dentro de Excel.',
    problem:
      'Hay tareas que repites todos los días: copiar, filtrar, armar el mismo informe. Una macro las deja en un botón, y VBA te deja controlar lo que ese botón hace.',
    example:
      'Cada lunes armas el mismo reporte de ventas. En el curso grabas los pasos, los corriges y terminas con un formulario que pide la fecha y genera el reporte.',
    forWho: [
      'Quien ya maneja Excel y quiere dejar de repetir los mismos clics',
      'Auxiliares que preparan informes periódicos',
      'Quien quiere aprender VBA con ejemplos de oficina',
    ],
    outcomes: [
      'Grabar macros y entender el código que generan',
      'Usar variables, condiciones y recorridos',
      'Crear formularios que otras personas puedan usar',
      'Armar una automatización completa, de principio a fin',
    ],
    syllabus: [
      {
        title: 'La grabadora',
        detail: 'Grabar, revisar y ajustar una macro sin empezar desde cero.',
      },
      {
        title: 'El lenguaje',
        detail: 'Variables, decisiones y repeticiones aplicadas a hojas de Excel.',
      },
      {
        title: 'La aplicación',
        detail: 'Formularios e interfaces para que el archivo lo use otra persona.',
      },
    ],
    seoTitle: 'Curso de macros y VBA en Excel',
    seoDescription:
      'Curso en Udemy para aprender macros y VBA de Excel: grabadora, código, formularios y automatización de tareas de oficina.',
    keywords: [
      'curso macros excel',
      'curso vba excel',
      'macros y vba desde cero',
      'automatizar excel',
      'aprender vba excel',
    ],
    h1: 'Curso de macros y VBA en Excel',
    workload: 'PT10H30M',
    related: ['grabadora-macros-excel', 'contabilidad-excel-macros', 'web-scraping-excel'],
    faq: [
      {
        q: '¿Este curso de macros empieza desde cero?',
        a: 'Sí. Parte de grabar una macro, explica el código y llega a formularios y una automatización completa.',
      },
      {
        q: '¿Cuál es la diferencia con el curso de la grabadora?',
        a: 'La grabadora se centra en automatizar sin programar. Este curso entra a VBA, variables, condiciones y formularios.',
      },
      {
        q: '¿Para qué sirve VBA en el trabajo?',
        a: 'Sirve para dejar en un botón tareas que hoy se repiten, como armar el mismo informe o pedir una fecha y generar el reporte.',
      },
      {
        q: '¿Quién emite el certificado?',
        a: 'Udemy emite el certificado de finalización. El precio vigente aparece en la ficha de Udemy.',
      },
    ],
  },
  {
    slug: 'grabadora-macros-excel',
    title: 'Grabadora de macros PRO',
    shortTitle: 'Grabadora de macros',
    udemyUrl:
      'https://www.udemy.com/course/macros-pro-sin-programar-100-practico/?referralCode=7FF6BE087B7F204A510E',
    image: '/cursos/grabadora-macros-excel.jpg',
    imageAlt: 'Factura en Excel que se llena con botones de macros',
    free: false,
    featured: false,
    rating: '4,7',
    ratingsCount: 10,
    hours: '3,5 horas',
    lectures: 37,
    level: 'Intermedio',
    eyebrow: 'Sin programar',
    promise: 'Automatiza una hoja de trabajo usando la grabadora, botones y un caso de factura.',
    problem:
      'No siempre hace falta escribir código. Si la tarea es repetible, la grabadora guarda los pasos y un botón los vuelve a ejecutar.',
    example:
      'Llenas una factura, imprimes y actualizas un informe. El curso arma ese recorrido con macros grabadas, para que el archivo lo use alguien que no programa.',
    forWho: [
      'Quien quiere automatizar sin entrar todavía a VBA',
      'Negocios que llenan formatos parecidos todos los días',
      'Quien ya vio la grabadora y quiere un caso completo',
    ],
    outcomes: [
      'Grabar macros útiles y asignarlas a botones',
      'Insertar, leer, modificar y borrar datos con macros',
      'Armar una factura dinámica e imprimible',
      'Cerrar con un informe gráfico que se actualiza',
    ],
    syllabus: [
      {
        title: 'Antes de grabar',
        detail: 'Qué conviene automatizar y cómo dejar la hoja lista.',
      },
      {
        title: 'Los datos',
        detail: 'Crear, consultar, cambiar y borrar registros con macros.',
      },
      {
        title: 'El caso práctico',
        detail: 'Factura, impresión e informe gráfico.',
      },
    ],
    seoTitle: 'Curso de grabadora de macros en Excel',
    seoDescription:
      'Curso en Udemy para automatizar Excel con la grabadora de macros, botones, una factura dinámica y un informe, sin escribir código.',
    keywords: [
      'grabadora de macros excel',
      'curso macros sin programar',
      'automatizar factura excel',
      'botones macros excel',
      'macros excel sin vba',
    ],
    h1: 'Curso de grabadora de macros en Excel',
    workload: 'PT3H30M',
    related: ['macros-vba-excel', 'contabilidad-excel-macros'],
    faq: [
      {
        q: '¿Puedo automatizar Excel sin programar?',
        a: 'Sí. Este curso usa la grabadora de macros, botones y un caso de factura para que el archivo lo use alguien que no escribe código.',
      },
      {
        q: '¿Qué se construye en el curso?',
        a: 'Se graban macros para crear, leer, modificar y borrar datos, y se cierra con una factura imprimible y un informe gráfico.',
      },
      {
        q: '¿Cuándo conviene pasar a VBA?',
        a: 'Cuando la grabadora ya no alcanza para controlar la lógica. Para eso está el curso de macros y VBA.',
      },
      {
        q: '¿Dónde se ve el precio y el certificado?',
        a: 'El precio lo muestra Udemy. Al terminar, Udemy emite el certificado de finalización.',
      },
    ],
  },
  {
    slug: 'web-scraping-excel',
    title: 'Web scraping con Excel y VBA',
    shortTitle: 'Web scraping',
    udemyUrl:
      'https://www.udemy.com/course/webscraping-escanea-paginas-web-con-excel-y-visual-basic/?referralCode=F72640190BBF1E5B7006',
    image: '/cursos/web-scraping-excel.jpg',
    imageAlt: 'Datos de una página web pasando a una hoja de Excel',
    free: false,
    featured: false,
    rating: '4,4',
    ratingsCount: 113,
    hours: '8 horas',
    lectures: 78,
    level: 'Intermedio',
    eyebrow: 'Datos de la web',
    promise: 'Trae a Excel información que hoy copias a mano desde páginas web.',
    problem:
      'Precios, noticias o listados cambian y alguien termina copiándolos fila por fila. Con VBA, Excel puede abrir la página, leer lo que necesitas y dejarlo en la hoja.',
    example:
      'Cada mañana revisas precios en una tienda en línea. El curso muestra cómo recorrer esas páginas y guardar nombre y precio en Excel, para compararlos sin copiar a mano.',
    forWho: [
      'Quien ya conoce macros y quiere traer datos externos',
      'Analistas que arman bases desde sitios públicos',
      'Quien necesita llenar o leer formularios web desde Excel',
    ],
    outcomes: [
      'Leer el contenido de una página y pasarlo a la hoja',
      'Recorrer listados de comercio, noticias o indicadores',
      'Enviar datos desde Excel hacia un formulario web',
      'Entrar a un panel e iniciar sesión cuando el caso lo pide',
    ],
    syllabus: [
      {
        title: 'Leer una página',
        detail: 'Abrir el sitio desde Excel y ubicar el dato que necesitas.',
      },
      {
        title: 'Recorrer listados',
        detail: 'Pasar por varias páginas y acumular los resultados en la hoja.',
      },
      {
        title: 'Escribir en la web',
        detail: 'Enviar información y trabajar con formularios y accesos.',
      },
    ],
    seoTitle: 'Curso de web scraping con Excel y VBA',
    seoDescription:
      'Curso en Udemy para extraer datos de páginas web hacia Excel con VBA, recorrer listados y trabajar con formularios.',
    keywords: [
      'web scraping excel',
      'excel vba paginas web',
      'extraer datos web excel',
      'curso scraping excel',
      'traer datos de internet a excel',
    ],
    h1: 'Curso de web scraping con Excel y VBA',
    workload: 'PT8H',
    related: ['macros-vba-excel', 'excel-power-query-power-pivot'],
    faq: [
      {
        q: '¿Qué es web scraping con Excel?',
        a: 'Es usar Excel y VBA para abrir una página, leer el dato que necesitas y dejarlo en la hoja, en vez de copiarlo a mano.',
      },
      {
        q: '¿Hace falta saber macros antes?',
        a: 'Sí. El curso está pensado para quien ya conoce macros y quiere traer datos externos a Excel.',
      },
      {
        q: '¿Qué casos se practican?',
        a: 'Leer una página, recorrer listados de precios, noticias o indicadores, y enviar datos a un formulario web.',
      },
      {
        q: '¿El certificado lo da Contabilizalo?',
        a: 'No. El certificado de finalización lo emite Udemy cuando terminas el curso.',
      },
    ],
  },
  {
    slug: 'excel-power-query-power-pivot',
    title: 'Excel práctico, Power Query, Power Pivot y tableros',
    shortTitle: 'Excel práctico y tableros',
    udemyUrl:
      'https://www.udemy.com/course/excel-practico-power-query-power-pivot-dax-dashboard/?referralCode=56AC5BF7E29F53D1DB7F',
    image: '/cursos/excel-power-query-power-pivot.jpg',
    imageAlt: 'Tablero de Excel alimentado con datos limpios de Power Query',
    free: false,
    featured: false,
    rating: '4,2',
    ratingsCount: 32,
    hours: '11,5 horas',
    lectures: 101,
    level: 'Todos los niveles',
    eyebrow: 'Análisis de datos',
    promise: 'Ordena datos desordenados, crúzalos y termina en un tablero que se puede actualizar.',
    problem:
      'El archivo llega con columnas mezcladas, fechas raras y varios libros. Antes de graficar hay que limpiar, y Power Query deja esos pasos guardados para repetirlos.',
    example:
      'Te llegan las ventas de tres sucursales en archivos distintos. El curso une esos archivos, corrige los datos y arma un tablero con tablas dinámicas y Power Pivot.',
    forWho: [
      'Quien recibe listados sucios y necesita dejarlos listos para analizar',
      'Auxiliares que consolidan varios archivos cada mes',
      'Quien quiere pasar de la tabla dinámica clásica al modelo de datos',
    ],
    outcomes: [
      'Limpiar y transformar datos con Power Query',
      'Unir varios archivos en una sola consulta',
      'Modelar tablas con Power Pivot y DAX básico',
      'Armar un tablero que se actualiza cuando cambian los datos',
    ],
    syllabus: [
      {
        title: 'Excel de trabajo',
        detail: 'Funciones, validaciones, formatos y tablas dinámicas.',
      },
      {
        title: 'Power Query',
        detail: 'Importar, limpiar, combinar y volver a cargar los datos.',
      },
      {
        title: 'Modelo y tablero',
        detail: 'Power Pivot, DAX de entrada y reportes que se pueden leer rápido.',
      },
    ],
    seoTitle: 'Curso de Excel, Power Query y Power Pivot',
    seoDescription:
      'Curso en Udemy de Excel práctico: Power Query, Power Pivot, DAX y tableros para limpiar, cruzar y analizar datos.',
    keywords: [
      'curso power query excel',
      'curso power pivot excel',
      'dashboard excel',
      'excel practico',
      'curso power query y power pivot',
    ],
    h1: 'Curso de Excel, Power Query y Power Pivot',
    workload: 'PT11H30M',
    related: ['power-pivot-dax-gratis', 'contabilidad-excel-macros', 'macros-vba-excel'],
    faq: [
      {
        q: '¿Qué problema resuelve Power Query?',
        a: 'Limpia y une datos que llegan desordenados o en varios archivos, y deja esos pasos guardados para repetirlos.',
      },
      {
        q: '¿El curso incluye un tablero?',
        a: 'Sí. Después de limpiar y modelar los datos, se arma un tablero que se actualiza cuando cambian los datos.',
      },
      {
        q: '¿Puedo empezar por el curso gratis de Power Pivot?',
        a: 'Sí. El curso gratis presenta el modelo y DAX en poco más de una hora. Este curso cubre Excel de trabajo, Power Query y el tablero.',
      },
      {
        q: '¿Dónde me inscribo y quién certifica?',
        a: 'La inscripción se hace en Udemy. El certificado de finalización lo emite Udemy, y el precio vigente aparece en su ficha.',
      },
    ],
  },
];

export function getCourseBySlug(slug: string): UdemyCourse | undefined {
  return UDEMY_COURSES.find((course) => course.slug === slug);
}

export function coursePath(slug: string): string {
  return `/cursos/${slug}`;
}
