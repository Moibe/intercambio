import type { Textos } from './es';

export const en: Textos = {
  locale: 'en-US',
  ogLocale: 'en_US',
  marca: 'Intercambio',
  regalo: 'Gift',

  fechas: {
    dias: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    diasCortos: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
    meses: [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ],
    semanaDesde: 0,
    larga: (dia, d, mes, a) => `${dia}, ${mes} ${d}, ${a}`,
    hoy: "it's today!",
    manana: "it's tomorrow!",
    faltan: (n) => `${n} days to go`
  },
  dinero: { miles: ',', formato: (cifra, moneda) => (moneda.length > 1 ? `${moneda} ${cifra}` : moneda + cifra) },

  nav: { inicio: 'Home', como: 'How it works', irInicio: 'Intercambio, home', idioma: 'Language' },
  pie: 'Gift exchange · for family, work and friends',

  seo: {
    inicioTitulo: 'Secret Santa & gift exchange · family, work and friends',
    inicioDescripcion:
      'Organize your Secret Santa or gift exchange for free: draw names online, set exclusions and send everyone their own link. Wish lists included, no accounts needed.',
    comoTitulo: 'How it works · Intercambio',
    comoDescripcion:
      'Create the group, add everyone, draw names and send the links. A Secret Santa or gift exchange in four steps, with no accounts or passwords.',
    personalDescripcion: 'Open your link to see who you are giving a gift to.',
    panelDescripcion: 'Organizer panel for the gift exchange.',
    imagenAlt: 'A gift with a yellow bow and the text: Organize your gift exchange'
  },

  inicio: {
    titulo: 'Organize your gift exchange!',
    lema: 'With family, at work or with your group of friends.',
    beneficios: [
      'Everyone gets their own link: no accounts, no passwords.',
      "Exclusions, so you don't draw your partner, your roommate or anyone you choose.",
      'Nobody draws the same person as last time.',
      'Date, budget and wish list right where everyone can see them.',
      'Anonymous questions to the person you drew, so you get the gift right.'
    ],
    crea: 'Create your group',
    nombreGrupo: 'Group name',
    tuNombre: 'Your name',
    nota: "You'll be the organizer, and you're in the draw too.",
    comenzar: 'Get started',
    como: 'How does it work?',
    pasos: [
      ['Create the group and add everyone', "You're the organizer and you get a link to come back to your panel."],
      [
        'Set the exclusions',
        "Couples, siblings, people on the same team: anyone who shouldn't give to someone won't draw them."
      ],
      ['Draw names and send the links', 'Everyone opens their link and unwraps who they are giving to.']
    ],
    detalles: 'See all the details',
    regreso:
      'Already have a group? Open your organizer link. If you are a participant, use the personal link you were sent.'
  },

  como: {
    titulo: 'How does it work?',
    sub: 'Four steps, no accounts or passwords. Great for family, the office or friends.',
    pasos: [
      [
        'The organizer creates the group',
        'They enter the group name and their own. They get an **organizer link** they must keep: it is the only way back to the panel. There they can set the **date and the budget**, which everyone will see in their link.'
      ],
      [
        'Add the participants and the exclusions',
        "Every person you add gets their own **personal link**. Exclusions say who can't give to whom, one way or both ways."
      ],
      [
        'Draw names and share the links',
        'The draw respects the exclusions and, if the group has already had an exchange, **makes sure you don’t draw the same person as last time** whenever possible.'
      ],
      [
        'Everyone unwraps their result',
        'When they open their link, everyone sees who they are giving to and that person’s **wish list**. Everyone fills in their own to help whoever is giving to them, and can send **anonymous questions** to the person they drew (“what size are you?”) without revealing who is asking. The organizer can see who has opened it, but not who anyone drew.'
      ]
    ],
    crear: 'Create a group'
  },

  error: {
    t404: "We couldn't find that page",
    t429: 'Hold on a moment',
    otro: 'Something went wrong',
    revisa: 'Check that the address is spelled correctly.',
    intenta: 'Please try again in a few minutes.',
    inicio: 'Go to home',
    bloqueado:
      "There were too many attempts with links that don't exist from your connection. Wait an hour and open your link again.",
    linkNoExiste: "That link doesn't exist or has been replaced. Ask the organizer for a new one.",
    adminNoExiste: "That organizer link doesn't exist."
  },

  comun: {
    quitar: 'Remove',
    agregar: 'Add',
    guardar: 'Save',
    guardado: 'Saved!',
    copiado: 'Copied!',
    cancelar: 'Cancel',
    seguro: 'Are you sure?',
    continuar: 'Yes, continue',
    porRegalo: 'per gift',
    fechaIntercambio: 'Exchange date'
  },

  cookies: {
    titulo: 'Your privacy and cookies',
    texto:
      'With your permission, Google uses cookies and data about your visit to measure how this page is used and whether our ads work. If you accept advertising, they are also used to personalize ads. You can change this at any time at the bottom of the page. **None of this is used on personal links or in the organizer panel.**',
    google: 'How Google uses your data',
    politica: 'Privacy policy',
    aceptar: 'Accept all',
    rechazar: 'Reject all',
    configurar: 'Customize',
    guardar: 'Save my choices',
    cerrar: 'Close',
    preferencias: 'Cookie preferences',
    siempre: 'Always on',
    necesarias: ['Necessary', 'They remember your language and what you choose here. They cannot be turned off.'],
    analitica: [
      'Analytics',
      'Google Analytics: which pages are opened, from which country and device, and whether a group was created (no names).'
    ],
    publicidad: [
      'Advertising',
      'Google Ads: whether you came from an ad and then created a group. Google may use this to personalize the ads you see.'
    ]
  },

  calendario: {
    elige: 'Pick a date',
    elegir: 'Choose a date',
    anterior: 'Previous month',
    siguiente: 'Next month',
    hoy: 'Today',
    quitar: 'Clear date'
  },

  servidor: {
    faltaGrupo: 'Give the group a name.',
    faltaTuNombre: 'Tell us your name.',
    muchosGrupos:
      'A lot of groups have been created from your connection in a short time. Wait a while and try again.',
    faltaNombre: 'Enter a name.',
    muchosParticipantes: (n) => `The group already has ${n} participants, which is the maximum.`,
    dosDistintas: 'Choose two different people.',
    miembroInvalido: 'Invalid participant.',
    faltaSorteo: (a) => `Give the draw a name (e.g. Christmas ${a}).`,
    faltaNombreSorteo: 'Enter the name of the draw.',
    muchosSorteos: (n) => `The group already has ${n} saved draws. Delete one from the history to make another.`,
    nadaQueRehacer: 'There is no draw to redo yet.',
    pocos: 'At least 2 participants are needed.',
    imposible: 'The exclusions make the draw impossible. Remove one or add participants.',
    fechaInvalida: "That date isn't valid.",
    presupuestoNumeros: 'Enter the budget using numbers only, for example 50.',
    presupuestoRaro: "That budget doesn't look right.",
    faltaDeseo: 'Write what you would like.',
    linkInvalido: "That link doesn't look valid. Check it or leave it empty.",
    muchosDeseos: (n) => `Your list already has ${n} wishes. Remove one to add another.`,
    primeroDestapa: 'First unwrap who you are giving to.',
    faltaPregunta: 'Write your question.',
    muchasPreguntas: (n) => `You have already asked ${n} questions. Remove one to ask another.`,
    preguntaNoExiste: 'That question no longer exists.',
    preguntaNoExisteSorteo: 'That question no longer exists (maybe names were drawn again).'
  },

  panel: {
    tituloPestana: (grupo) => `${grupo} · organizer`,
    etiqueta: 'Organizer panel',
    cambiarNombre: 'Change the group name',
    cambiarNombreDe: (nombre) => `Change ${nombre}'s name`,
    tuLink: 'Your organizer link',
    guardalo: 'Keep it safe: it is your only way back to this panel.',
    copiarAdmin: 'Copy organizer link',

    incompleto: (sorteo) => `The draw “${sorteo}” is incomplete.`,
    sinAQuien: (nombres, n) =>
      `${nombres} ${n === 1 ? 'has' : 'have'} nobody to give to because the list of participants changed after the draw. Draw again so everyone gets someone.`,
    sorteoHecho: (sorteo, fecha, reciente) =>
      `${reciente ? 'Names drawn!' : 'Names drawn:'} “${sorteo}”, on ${fecha}.`,
    todosVieron: 'Everyone has seen who they are giving to.',
    algunosVieron: (n, total) =>
      `${n} of ${total} ${n === 1 ? 'has seen who they are' : 'have seen who they are'} giving to. Send everyone their link.`,
    conRepeticion:
      'With these exclusions it was not possible to keep someone from drawing the same person as last time.',

    detalles: 'Date and budget',
    asiLoVen: 'This is how everyone sees them in their link:',
    opcionales: 'Optional. Everyone will see them in their link, and you can change them anytime.',
    presupuesto: 'Budget per gift',
    moneda: 'Currency',
    ejemploPresupuesto: '50',

    participantes: 'Participants',
    nombreParticipante: "Participant's name",
    nombre: 'Name',
    nadie: 'Nobody here yet.',
    luegoSorteo: 'Once there are at least 2 participants, the exclusions and the draw will appear below.',
    paraQueLinks: 'Each participant has their own link: send it only to that person. That is where they see who they are giving to.',
    yaVio: 'has seen their result',
    noAbre: 'not opened yet',
    deseos: (n) => `${n} ${n === 1 ? 'wish' : 'wishes'}`,
    copiarLink: 'Copy link',
    nuevoLink: 'New link',

    exclusiones: 'Exclusions',
    exclusionesQue: 'Who can NOT give to whom: couples, siblings, people on the same team, etc.',
    quien: 'Who',
    quienOpcion: 'Who…',
    aQuien: 'To whom',
    aQuienOpcion: '…to whom',
    noRegala: "doesn't give to",
    ambos: 'Both ways',
    agregarExclusion: 'Add exclusion',
    yaSorteaste:
      'You have already drawn names: if you change the exclusions, draw again (in “Draw”, below) to apply them.',
    sinExclusiones: 'No exclusions: anyone can draw anyone.',

    sorteo: 'Draw',
    nombreSorteo: 'Name of the draw',
    cambiarNombreSorteo: 'Change the name of the draw',
    faltaNombreArriba: 'The draw still needs a name: add it at the top, under the group name.',
    ejemploSorteo: (a) => `Christmas ${a}`,
    sortear: 'Draw names',
    faltanPersonas: 'Add at least 2 people to draw names.',
    cuandoEsten: 'Once everyone and the exclusions are in, draw names. Then send everyone their link.',
    vigenteDel: (sorteo, fecha) => `Current: **${sorteo}**, from ${fecha}.`,
    tuParticipas:
      "You're taking part too, so we don't show here who drew whom. Open your own personal link, like everyone else.",
    volverASortearEste: (sorteo) => `Draw “${sorteo}” again`,
    volverASortear: 'Draw again',
    volverQue:
      'If the exclusions changed or something went wrong. It replaces this draw: anyone may get someone different, even if they have already seen their result.',
    empezarOtro: 'Start another exchange',
    volverOEmpezar: 'Draw again or start another exchange',
    empezarQue: (sorteo) =>
      `For the next one, such as next year's. “${sorteo}” stays in the history and nobody will draw the same person again. Remember to update the date and the budget.`,
    ocultar: 'Hide',

    historial: 'History',
    vigente: 'current',
    repeticiones: 'with repeats',
    borrar: 'Delete',

    quitarTitulo: (nombre) => `Remove ${nombre}?`,
    quitarConSorteo:
      'Their link will stop working and the current draw will be incomplete: you will have to draw again.',
    quitarSinSorteo: 'Their link will stop working.',
    quitarSi: 'Yes, remove',
    regenerarTitulo: (nombre) => `New link for ${nombre}?`,
    regenerarQue: 'The previous link will stop working. You will have to send them the new one.',
    regenerarSi: 'Yes, create a new one',
    rehacerTitulo: (sorteo) => `Draw “${sorteo}” again?`,
    rehacerQue: 'It replaces the current draw and anyone may get someone different.',
    rehacerVieron: (n) =>
      n === 1
        ? 'The person who has already seen their result will have to open their link again.'
        : `The ${n} people who have already seen their result will have to open their link again.`,
    rehacerEvita: (sorteo) => `We'll still avoid repeating who they drew in “${sorteo}”.`,
    rehacerSi: 'Yes, draw again',
    borrarTitulo: (sorteo) => `Delete “${sorteo}”?`,
    borrarQue:
      'Its results will be lost. If it was the most recent one, the next draw will avoid repeats from the one before it.',
    borrarSi: 'Yes, delete'
  },

  personal: {
    hola: (nombre) => `Hi, ${nombre}`,
    sub: "This is your personal link for the exchange. Don't share it.",
    presupuesto: 'Budget',
    sinSorteo: "Names haven't been drawn yet",
    sinSorteoQue:
      "The organizer hasn't drawn names yet. Keep this link: once it's ready, you'll see here who you are giving to.",
    llegoTarde:
      "You were added after the draw, so you don't have anyone assigned yet. Ask the organizer to draw again.",
    teToca: 'You are giving a gift to',
    secreto: "Shhh… it's a secret. 🤫",
    listo: 'Your gift is ready. Open it when nobody is looking at your screen.',
    ver: "See who I'm giving to",

    verLink: 'View link',
    notaAmazon:
      'Did Amazon ask you to sign in and leave you on its home page? Click “View link” again and this time it will open the product.',

    preguntasParaMi: 'Questions from your gift giver',
    sinResponder: (n) => `${n} unanswered`,
    preguntasQue:
      "The person giving to you wants to get it right. You won't know who it is, and only they will see your answers.",
    tuRespuesta: 'Your answer',
    respuestaA: (pregunta) => `Answer to: ${pregunta}`,
    responder: 'Answer',
    cambiar: 'Change',
    listoCorto: 'Done!',

    leGustaria: (nombre) => `What ${nombre} would like`,
    sinDeseos: 'Nothing on their wish list yet. Open your link again later.',

    preguntale: (nombre) => `Ask ${nombre}`,
    preguntaleQue: (nombre) =>
      `Not sure what to give? Ask here: ${nombre} won't know it's you.`,
    sugerencias: [
      'What clothing size do you wear?',
      'What colors do you like?',
      'What do you like to do in your free time?',
      "Is there anything you definitely don't want?"
    ],
    escribePregunta: 'Write your question…',
    pregunta: 'Question',
    preguntar: 'Ask',
    noResponde: 'No answer yet',

    miLista: 'My wish list',
    miListaQue:
      'Help whoever is giving to you: write down ideas of what you would like. Only the person who drew you can see them.',
    ejemploDeseo: 'A book, funny socks…',
    deseo: 'Wish',
    link: 'Link (optional)',
    participan: 'Taking part'
  }
};
