// Textos en español. Este archivo define la forma de los demás (tipo Textos): si a otro idioma le
// falta una clave o le sobra un parámetro, `npm run check` marca error.
// **así** va en negritas (lo pinta <Rico>).

export const es = {
  locale: 'es-MX',
  ogLocale: 'es_MX',
  marca: 'Intercambio',
  regalo: 'Regalo',

  fechas: {
    dias: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
    diasCortos: ['do', 'lu', 'ma', 'mi', 'ju', 'vi', 'sá'],
    meses: [
      'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
      'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
    ],
    // 0 = la semana empieza en domingo, 1 = en lunes
    semanaDesde: 1,
    larga: (dia: string, d: number, mes: string, a: number) => `${dia} ${d} de ${mes} de ${a}`,
    hoy: '¡es hoy!',
    manana: '¡es mañana!',
    faltan: (n: number) => `faltan ${n} días`
  },
  dinero: { miles: ',', formato: (cifra: string, moneda: string) => (moneda.length > 1 ? `${moneda} ${cifra}` : moneda + cifra) },

  nav: { inicio: 'Inicio', como: 'Cómo funciona', irInicio: 'Intercambio, inicio', idioma: 'Idioma' },
  pie: 'Intercambio de regalos · para la familia, el trabajo y los amigos',

  seo: {
    inicioTitulo: 'Intercambio de regalos · familia, trabajo y amigos',
    inicioDescripcion:
      'Organiza gratis tu intercambio de regalos o amigo secreto: sortea en línea, pon exclusiones y manda a cada quien su link. Con lista de deseos y sin crear cuentas.',
    comoTitulo: 'Cómo funciona · Intercambio',
    comoDescripcion:
      'Crea el grupo, agrega a los participantes, sortea y manda los links. Así se organiza un intercambio de regalos en cuatro pasos, sin cuentas ni contraseñas.',
    personalDescripcion: 'Abre tu link para ver a quién le regalas en el intercambio.',
    panelDescripcion: 'Panel del organizador del intercambio de regalos.',
    imagenAlt: 'Un regalo con moño amarillo y el texto: Organiza tu intercambio de regalos'
  },

  inicio: {
    titulo: '¡Organiza tu intercambio de regalos!',
    lema: 'Con la familia, en el trabajo o con tu grupo de amigos.',
    beneficios: [
      'Cada quien recibe su propio link: sin cuentas ni contraseñas.',
      'Exclusiones para que no te toque tu pareja, tu roomie o quien tú decidas.',
      'Nadie repite a quien le tocó la vez pasada.',
      'Fecha, presupuesto y lista de deseos a la vista de cada quien.',
      'Preguntas anónimas a quien te tocó, para atinarle al regalo.'
    ],
    crea: 'Crea tu grupo',
    nombreGrupo: 'Nombre del grupo',
    tuNombre: 'Tu nombre',
    nota: 'Serás el organizador y también participas en el sorteo.',
    comenzar: 'Comenzar',
    como: '¿Cómo funciona?',
    pasos: [
      ['Crea el grupo y agrega a todos', 'Tú eres el organizador y recibes un link para volver a tu panel.'],
      [
        'Define las exclusiones',
        'Parejas, hermanos, compañeros de la misma área: quien no deba regalarle a alguien, no le toca.'
      ],
      ['Sortea y manda los links', 'Cada quien abre su link y destapa a quién le regala.']
    ],
    detalles: 'Ver todos los detalles',
    regreso:
      '¿Ya tienes un grupo? Entra con tu link de organizador. Si eres participante, usa el link personal que te mandaron.'
  },

  como: {
    titulo: '¿Cómo funciona?',
    sub: 'Cuatro pasos, sin cuentas ni contraseñas. Igual para la familia, la oficina o los amigos.',
    pasos: [
      [
        'El organizador crea el grupo',
        'Pone el nombre del grupo y el suyo. Recibe un **link de organizador** que debe guardar: es la única forma de volver al panel. Ahí puede poner la **fecha del intercambio y el presupuesto**, que todos verán en su link.'
      ],
      [
        'Agrega a los participantes y las exclusiones',
        'Cada persona agregada obtiene su **link personal**. Las exclusiones definen quién no puede regalarle a quién, en un sentido o en ambos.'
      ],
      [
        'Sortea y reparte los links',
        'El sorteo respeta las exclusiones y, si el grupo ya tuvo un intercambio antes, **evita que te toque la misma persona que la vez pasada**.'
      ],
      [
        'Cada quien destapa su regalo',
        'Al abrir su link, cada quien ve a quién le regala y su **lista de deseos**. Cada quien anota la suya para ayudar a quien le regala, y le puede hacer **preguntas anónimas** a quien le tocó ("¿qué talla eres?") sin que sepa quién pregunta. El organizador sabe quién ya lo abrió, pero no a quién le tocó a nadie.'
      ]
    ],
    crear: 'Crear un grupo'
  },

  error: {
    t404: 'No encontramos esa página',
    t429: 'Espera un momento',
    otro: 'Algo salió mal',
    revisa: 'Revisa que la dirección esté bien escrita.',
    intenta: 'Intenta de nuevo en unos minutos.',
    inicio: 'Ir al inicio',
    bloqueado:
      'Hubo demasiados intentos con links que no existen desde tu conexión. Espera una hora y vuelve a abrir tu link.',
    linkNoExiste: 'Ese link no existe o ya fue reemplazado. Pídele uno nuevo al organizador.',
    adminNoExiste: 'Ese link de organizador no existe.'
  },

  comun: {
    quitar: 'Quitar',
    agregar: 'Agregar',
    guardar: 'Guardar',
    guardado: '¡Guardado!',
    copiado: '¡Copiado!',
    cancelar: 'Cancelar',
    seguro: '¿Seguro?',
    continuar: 'Sí, continuar',
    porRegalo: 'por regalo',
    fechaIntercambio: 'Fecha del intercambio'
  },

  // Aviso de cookies (Cookies.svelte) y links del pie. Cada tipo: [nombre, qué hace].
  cookies: {
    titulo: 'Tu privacidad y las cookies',
    texto:
      'Con tu permiso, Google usa cookies y datos de tu visita para medir cómo se usa esta página y si nuestros anuncios funcionan. Si aceptas la publicidad, también para personalizar anuncios. Puedes cambiarlo cuando quieras al pie de la página. **En los links personales y en el panel del organizador no hay nada de esto.**',
    google: 'Cómo usa Google tus datos',
    politica: 'Política de privacidad',
    aceptar: 'Aceptar todo',
    rechazar: 'Rechazar todo',
    configurar: 'Configurar',
    guardar: 'Guardar mi elección',
    cerrar: 'Cerrar',
    preferencias: 'Preferencias de cookies',
    siempre: 'Siempre activas',
    necesarias: ['Necesarias', 'Recuerdan tu idioma y lo que elijas aquí. No se pueden desactivar.'],
    analitica: [
      'Analítica',
      'Google Analytics: qué páginas se abren, desde qué país y con qué aparato, y si se creó un grupo (sin nombres).'
    ],
    publicidad: [
      'Publicidad',
      'Google Ads: si llegaste por un anuncio y si después creaste un grupo. Google puede usarlo para personalizar los anuncios que ves.'
    ]
  },

  calendario: {
    elige: 'Elige una fecha',
    elegir: 'Elegir fecha',
    anterior: 'Mes anterior',
    siguiente: 'Mes siguiente',
    hoy: 'Hoy',
    quitar: 'Quitar fecha'
  },

  // Respuestas del servidor a los formularios
  servidor: {
    faltaGrupo: 'Ponle nombre al grupo.',
    faltaTuNombre: 'Dinos tu nombre.',
    muchosGrupos:
      'Desde tu conexión se crearon muchos grupos en poco tiempo. Espera un rato y vuelve a intentarlo.',
    faltaNombre: 'Escribe un nombre.',
    muchosParticipantes: (n: number) => `El grupo ya tiene ${n} participantes, que es el máximo.`,
    dosDistintas: 'Elige dos personas distintas.',
    miembroInvalido: 'Miembro inválido.',
    faltaSorteo: (a: number) => `Ponle nombre al sorteo (ej. Navidad ${a}).`,
    faltaNombreSorteo: 'Escribe el nombre del sorteo.',
    muchosSorteos: (n: number) =>
      `El grupo ya tiene ${n} sorteos guardados. Borra alguno del historial para hacer otro.`,
    nadaQueRehacer: 'Todavía no hay un sorteo que rehacer.',
    pocos: 'Se necesitan al menos 2 participantes.',
    imposible: 'Las exclusiones hacen imposible el sorteo. Quita alguna o agrega participantes.',
    fechaInvalida: 'Esa fecha no es válida.',
    presupuestoNumeros: 'Escribe el presupuesto solo con números, por ejemplo 500.',
    presupuestoRaro: 'Ese presupuesto no parece correcto.',
    faltaDeseo: 'Escribe qué te gustaría.',
    linkInvalido: 'Ese link no parece válido. Revísalo o déjalo vacío.',
    muchosDeseos: (n: number) => `Tu lista ya tiene ${n} deseos. Quita alguno para agregar otro.`,
    primeroDestapa: 'Primero destapa a quién le regalas.',
    faltaPregunta: 'Escribe tu pregunta.',
    muchasPreguntas: (n: number) => `Ya hiciste ${n} preguntas. Quita alguna para hacer otra.`,
    preguntaNoExiste: 'Esa pregunta ya no existe.',
    preguntaNoExisteSorteo: 'Esa pregunta ya no existe (quizá se volvió a sortear).'
  },

  panel: {
    tituloPestana: (grupo: string) => `${grupo} · organizador`,
    etiqueta: 'Panel del organizador',
    cambiarNombre: 'Cambiar el nombre del grupo',
    cambiarNombreDe: (nombre: string) => `Cambiar el nombre de ${nombre}`,
    tuLink: 'Tu link de organizador',
    guardalo: 'Guárdalo bien: es tu única forma de volver a este panel.',
    copiarAdmin: 'Copiar link de organizador',

    incompleto: (sorteo: string) => `El sorteo "${sorteo}" quedó incompleto.`,
    sinAQuien: (nombres: string, n: number) =>
      `${nombres} ${n === 1 ? 'no tiene' : 'no tienen'} a quién regalarle porque cambió la lista de participantes después de sortear. Vuelve a sortear para que a todos les toque alguien.`,
    sorteoHecho: (sorteo: string, fecha: string, reciente: boolean) =>
      `${reciente ? '¡Sorteo hecho!' : 'Sorteo realizado:'} "${sorteo}", el ${fecha}.`,
    todosVieron: 'Todos ya vieron a quién le regalan.',
    algunosVieron: (n: number, total: number) =>
      `${n} de ${total} ya ${n === 1 ? 'vio a quién le regala' : 'vieron a quién le regalan'}. Manda a cada quien su link.`,
    conRepeticion:
      'Con estas exclusiones no fue posible evitar que alguien repita a quien le tocó la vez pasada.',

    detalles: 'Fecha y presupuesto',
    asiLoVen: 'Así los ven todos en su link:',
    opcionales: 'Opcionales. Todos los verán en su link y puedes cambiarlos cuando quieras.',
    presupuesto: 'Presupuesto por regalo',
    moneda: 'Moneda',
    ejemploPresupuesto: '500',

    participantes: 'Participantes',
    nombreParticipante: 'Nombre de quien participa',
    nombre: 'Nombre',
    nadie: 'Aún no hay nadie.',
    paraQueLinks: 'Cada participante tiene su propio link: mándaselo solo a esa persona. Ahí verá a quién le regala.',
    luegoSorteo:
      'Cuando haya al menos 2 participantes, aquí abajo aparecerán las exclusiones y el sorteo.',
    yaVio: 'ya vio su resultado',
    noAbre: 'aún no lo abre',
    deseos: (n: number) => `${n} ${n === 1 ? 'deseo' : 'deseos'}`,
    copiarLink: 'Copiar link',
    nuevoLink: 'Nuevo link',

    exclusiones: 'Exclusiones',
    exclusionesQue:
      'Quién NO puede regalarle a quién: parejas, hermanos, compañeros de la misma área, etc.',
    quien: 'Quién',
    quienOpcion: 'Quién…',
    aQuien: 'A quién',
    aQuienOpcion: '…a quién',
    noRegala: 'no le regala a',
    ambos: 'En ambos sentidos',
    agregarExclusion: 'Agregar exclusión',
    yaSorteaste:
      'Ya sorteaste: si cambias las exclusiones, vuelve a sortear (en "Sorteo", abajo) para que se apliquen.',
    sinExclusiones: 'Sin exclusiones: cualquiera le puede tocar a cualquiera.',

    sorteo: 'Sorteo',
    nombreSorteo: 'Nombre del sorteo',
    cambiarNombreSorteo: 'Cambiar el nombre del sorteo',
    faltaNombreArriba: 'Falta el nombre del sorteo: ponlo arriba, bajo el nombre del grupo.',
    ejemploSorteo: (a: number) => `Navidad ${a}`,
    sortear: 'Sortear',
    faltanPersonas: 'Agrega al menos 2 personas para poder sortear.',
    cuandoEsten: 'Cuando estén todos y las exclusiones, sortea. Después manda a cada quien su link.',
    vigenteDel: (sorteo: string, fecha: string) => `Vigente: **${sorteo}**, del ${fecha}.`,
    tuParticipas:
      'Tú también participas, así que aquí no se muestra a quién le toca a cada quien. Ábrelo desde tu propio link personal, como todos.',
    volverASortearEste: (sorteo: string) => `Volver a sortear "${sorteo}"`,
    volverASortear: 'Volver a sortear',
    volverQue:
      'Si cambiaron las exclusiones o algo salió mal. Reemplaza este sorteo: a cada quien le puede tocar alguien distinto, aunque ya haya visto su resultado.',
    empezarOtro: 'Empezar otro intercambio',
    volverOEmpezar: 'Volver a sortear o empezar otro intercambio',
    empezarQue: (sorteo: string) =>
      `Para el siguiente, por ejemplo el del próximo año. "${sorteo}" queda en el historial y nadie repetirá a quien le tocó ahí. Recuerda actualizar la fecha y el presupuesto.`,
    ocultar: 'Ocultar',

    historial: 'Historial',
    vigente: 'vigente',
    repeticiones: 'con repeticiones',
    borrar: 'Borrar',

    // Modales de confirmación
    quitarTitulo: (nombre: string) => `¿Quitar a ${nombre}?`,
    quitarConSorteo:
      'Su link dejará de funcionar y el sorteo actual quedará incompleto: tendrás que volver a sortear.',
    quitarSinSorteo: 'Su link dejará de funcionar.',
    quitarSi: 'Sí, quitar',
    regenerarTitulo: (nombre: string) => `¿Nuevo link para ${nombre}?`,
    regenerarQue: 'El link anterior dejará de funcionar. Tendrás que mandarle el nuevo.',
    regenerarSi: 'Sí, generar otro',
    rehacerTitulo: (sorteo: string) => `¿Volver a sortear "${sorteo}"?`,
    rehacerQue: 'Se reemplaza el sorteo actual y a cada quien le puede tocar alguien distinto.',
    rehacerVieron: (n: number) =>
      n === 1
        ? 'La persona que ya vio su resultado tendrá que volver a abrir su link.'
        : `Las ${n} personas que ya vieron su resultado tendrán que volver a abrir su link.`,
    rehacerEvita: (sorteo: string) => `Se sigue evitando repetir a quien le tocó en "${sorteo}".`,
    rehacerSi: 'Sí, volver a sortear',
    borrarTitulo: (sorteo: string) => `¿Borrar "${sorteo}"?`,
    borrarQue:
      'Se pierden las asignaciones. Si era el más reciente, el siguiente sorteo evitará repetir contra el anterior a este.',
    borrarSi: 'Sí, borrar'
  },

  personal: {
    hola: (nombre: string) => `Hola, ${nombre}`,
    sub: 'Este es tu link personal para el intercambio. No lo compartas.',
    presupuesto: 'Presupuesto',
    sinSorteo: 'Todavía no hay sorteo',
    sinSorteoQue:
      'El organizador aún no sortea. Guarda este link: cuando esté listo, aquí verás a quién le regalas.',
    llegoTarde:
      'Te agregaron después del sorteo, así que todavía no tienes a nadie asignado. Pídele al organizador que vuelva a sortear.',
    teToca: 'Te toca regalarle a',
    secreto: 'Shhh… es secreto. 🤫',
    listo: 'Tu regalo está listo. Ábrelo cuando nadie esté viendo tu pantalla.',
    ver: 'Ver a quién le regalo',

    verLink: 'Ver link',
    notaAmazon:
      '¿Amazon te pidió iniciar sesión y te dejó en la página principal? Vuelve a dar clic en "Ver link" y ahora sí abrirá el producto.',

    preguntasParaMi: 'Preguntas de quien te regala',
    sinResponder: (n: number) => `${n} sin responder`,
    preguntasQue:
      'Quien te regala quiere atinarle. No sabrás quién es, y tus respuestas solo las verá esa persona.',
    tuRespuesta: 'Tu respuesta',
    respuestaA: (pregunta: string) => `Respuesta a: ${pregunta}`,
    responder: 'Responder',
    cambiar: 'Cambiar',
    listoCorto: '¡Listo!',

    leGustaria: (nombre: string) => `Lo que le gustaría a ${nombre}`,
    sinDeseos: 'Todavía no anota nada en su lista de deseos. Vuelve a abrir tu link más adelante.',

    preguntale: (nombre: string) => `Pregúntale a ${nombre}`,
    preguntaleQue: (nombre: string) =>
      `¿Tienes dudas para su regalo? Pregúntale aquí: ${nombre} no sabrá que eres tú.`,
    sugerencias: [
      '¿Qué talla de ropa eres?',
      '¿Qué colores te gustan?',
      '¿Qué te gusta hacer en tu tiempo libre?',
      '¿Hay algo que definitivamente no quieras?'
    ],
    escribePregunta: 'Escribe tu pregunta…',
    pregunta: 'Pregunta',
    preguntar: 'Preguntar',
    noResponde: 'Aún no responde',

    miLista: 'Mi lista de deseos',
    miListaQue:
      'Ayuda a quien te regala: anota ideas de lo que te gustaría. Solo las ve la persona a la que le tocaste.',
    ejemploDeseo: 'Un libro, calcetines divertidos…',
    deseo: 'Deseo',
    link: 'Link (opcional)',
    participan: 'Participan'
  }
};

export type Textos = typeof es;
