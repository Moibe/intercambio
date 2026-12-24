import type { Textos } from './es';

// Espacio fino/duro antes de ? ! : y dentro de « »: es la regla en francés y evita que el signo
// quede solo en la línea siguiente. Aquí se usa el espacio duro ( ).
const N = ' ';

export const fr: Textos = {
  locale: 'fr-FR',
  ogLocale: 'fr_FR',
  marca: 'Intercambio',
  regalo: 'Cadeau',

  fechas: {
    dias: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
    diasCortos: ['di', 'lu', 'ma', 'me', 'je', 've', 'sa'],
    meses: [
      'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
      'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'
    ],
    semanaDesde: 1,
    larga: (dia, d, mes, a) => `${dia} ${d === 1 ? '1er' : d} ${mes} ${a}`,
    hoy: `c'est aujourd'hui${N}!`,
    manana: `c'est demain${N}!`,
    faltan: (n) => `plus que ${n} jours`
  },
  dinero: { miles: N, formato: (cifra, moneda) => `${cifra}${N}${moneda}` },

  nav: {
    inicio: 'Accueil',
    como: 'Comment ça marche',
    irInicio: 'Intercambio, accueil',
    idioma: 'Langue'
  },
  pie: 'Échange de cadeaux · pour la famille, le travail et les amis',

  seo: {
    inicioTitulo: 'Échange de cadeaux et Secret Santa · famille, travail et amis',
    inicioDescripcion:
      'Organise gratuitement ton échange de cadeaux ou Père Noël secret : tirage au sort en ligne, exclusions et un lien pour chacun. Avec liste de souhaits et sans créer de compte.',
    comoTitulo: 'Comment ça marche · Intercambio',
    comoDescripcion:
      'Crée le groupe, ajoute les participants, lance le tirage et envoie les liens. Un échange de cadeaux en quatre étapes, sans compte ni mot de passe.',
    personalDescripcion: 'Ouvre ton lien pour découvrir à qui tu offres un cadeau.',
    panelDescripcion: "Espace d'organisation de l'échange de cadeaux.",
    imagenAlt: 'Un cadeau avec un nœud jaune et le texte : Organise ton échange de cadeaux'
  },

  inicio: {
    titulo: `Organise ton échange de cadeaux${N}!`,
    lema: "En famille, au travail ou entre amis.",
    beneficios: [
      `Chacun reçoit son propre lien${N}: sans compte ni mot de passe.`,
      'Des exclusions pour ne pas tirer ton ou ta partenaire, ton coloc ou qui tu veux.',
      'Personne ne retombe sur la même personne que la dernière fois.',
      'Date, budget et liste de souhaits sous les yeux de chacun.',
      'Des questions anonymes à la personne que tu as tirée, pour viser juste.'
    ],
    crea: 'Crée ton groupe',
    nombreGrupo: 'Nom du groupe',
    tuNombre: 'Ton prénom',
    nota: "C'est toi qui organises, et tu participes aussi au tirage.",
    comenzar: 'Commencer',
    como: `Comment ça marche${N}?`,
    pasos: [
      [
        'Crée le groupe et ajoute tout le monde',
        "C'est toi qui organises, et tu reçois un lien pour revenir à ton espace."
      ],
      [
        'Définis les exclusions',
        `Couples, frères et sœurs, collègues du même service${N}: si quelqu'un ne doit pas offrir à une personne, il ne la tirera pas.`
      ],
      ['Lance le tirage et envoie les liens', 'Chacun ouvre son lien et découvre à qui il offre un cadeau.']
    ],
    detalles: 'Voir tous les détails',
    regreso: `Tu as déjà un groupe${N}? Ouvre ton lien d'organisation. Si tu participes, utilise le lien personnel que tu as reçu.`
  },

  como: {
    titulo: `Comment ça marche${N}?`,
    sub: 'Quatre étapes, sans compte ni mot de passe. Pour la famille, le bureau ou les amis.',
    pasos: [
      [
        "L'organisateur ou l'organisatrice crée le groupe",
        `Il suffit du nom du groupe et de son prénom. On reçoit alors un **lien d'organisation** à garder précieusement${N}: c'est le seul moyen de revenir à cet espace. On peut y indiquer la **date de l'échange et le budget**, que tout le monde verra dans son lien.`
      ],
      [
        'On ajoute les participants et les exclusions',
        'Chaque personne ajoutée obtient son **lien personnel**. Les exclusions définissent qui ne peut pas offrir à qui, dans un sens ou dans les deux.'
      ],
      [
        'On lance le tirage et on partage les liens',
        'Le tirage respecte les exclusions et, si le groupe a déjà fait un échange, **évite que tu retombes sur la même personne que la dernière fois**.'
      ],
      [
        'Chacun découvre son résultat',
        `En ouvrant son lien, chacun voit à qui il offre un cadeau et la **liste de souhaits** de cette personne. Chacun remplit la sienne pour aider, et peut poser des **questions anonymes** à la personne tirée («${N}quelle est ta taille${N}?${N}») sans révéler qui demande. La personne qui organise sait qui a ouvert son lien, mais pas qui a tiré qui.`
      ]
    ],
    crear: 'Créer un groupe'
  },

  error: {
    t404: 'Cette page est introuvable',
    t429: 'Un petit instant',
    otro: 'Une erreur est survenue',
    revisa: "Vérifie que l'adresse est bien écrite.",
    intenta: 'Réessaie dans quelques minutes.',
    inicio: "Aller à l'accueil",
    bloqueado:
      "Il y a eu trop de tentatives avec des liens inexistants depuis ta connexion. Attends une heure, puis ouvre à nouveau ton lien.",
    linkNoExiste:
      "Ce lien n'existe pas ou a été remplacé. Demandes-en un nouveau à la personne qui organise.",
    adminNoExiste: "Ce lien d'organisation n'existe pas."
  },

  comun: {
    quitar: 'Retirer',
    agregar: 'Ajouter',
    guardar: 'Enregistrer',
    guardado: `Enregistré${N}!`,
    copiado: `Copié${N}!`,
    cancelar: 'Annuler',
    seguro: `Tu confirmes${N}?`,
    continuar: 'Oui, continuer',
    porRegalo: 'par cadeau',
    fechaIntercambio: "Date de l'échange"
  },

  cookies: {
    titulo: 'Ta vie privée et les cookies',
    texto:
      "Avec ton accord, Google utilise des cookies et des données sur ta visite pour mesurer l'utilisation de cette page et l'efficacité de nos annonces. Si tu acceptes la publicité, il s'en sert aussi pour personnaliser les annonces. Tu peux changer d'avis à tout moment en bas de la page. **Il n'y a rien de tout cela dans les liens personnels ni dans l'espace d'organisation.**",
    google: 'Comment Google utilise tes données',
    politica: 'Politique de confidentialité',
    aceptar: 'Tout accepter',
    rechazar: 'Tout refuser',
    configurar: 'Paramétrer',
    guardar: 'Enregistrer mon choix',
    cerrar: 'Fermer',
    preferencias: 'Préférences de cookies',
    siempre: 'Toujours actifs',
    necesarias: ['Nécessaires', 'Ils retiennent ta langue et ce que tu choisis ici. Ils ne peuvent pas être désactivés.'],
    analitica: [
      "Mesure d'audience",
      `Google Analytics${N}: quelles pages sont ouvertes, depuis quel pays et quel appareil, et si un groupe a été créé (sans aucun nom).`
    ],
    publicidad: [
      'Publicité',
      `Google Ads${N}: si ta visite vient d'une annonce et si tu as ensuite créé un groupe. Google peut s'en servir pour personnaliser les annonces que tu vois.`
    ]
  },

  calendario: {
    elige: 'Choisis une date',
    elegir: 'Choisir une date',
    anterior: 'Mois précédent',
    siguiente: 'Mois suivant',
    hoy: "Aujourd'hui",
    quitar: 'Effacer la date'
  },

  servidor: {
    faltaGrupo: 'Donne un nom au groupe.',
    faltaTuNombre: 'Indique ton prénom.',
    muchosGrupos:
      'Beaucoup de groupes ont été créés depuis ta connexion en peu de temps. Patiente un moment et réessaie.',
    faltaNombre: 'Écris un prénom.',
    muchosParticipantes: (n) => `Le groupe compte déjà ${n} participants, c'est le maximum.`,
    dosDistintas: 'Choisis deux personnes différentes.',
    miembroInvalido: 'Participant non valide.',
    faltaSorteo: (a) => `Donne un nom au tirage (ex. Noël ${a}).`,
    faltaNombreSorteo: 'Écris le nom du tirage.',
    muchosSorteos: (n) =>
      `Le groupe compte déjà ${n} tirages enregistrés. Supprimes-en un de l'historique pour en faire un autre.`,
    nadaQueRehacer: "Il n'y a pas encore de tirage à refaire.",
    pocos: 'Il faut au moins 2 participants.',
    imposible: 'Les exclusions rendent le tirage impossible. Retires-en une ou ajoute des participants.',
    fechaInvalida: "Cette date n'est pas valide.",
    presupuestoNumeros: 'Écris le budget uniquement en chiffres, par exemple 50.',
    presupuestoRaro: 'Ce budget ne semble pas correct.',
    faltaDeseo: 'Écris ce qui te ferait plaisir.',
    linkInvalido: 'Ce lien ne semble pas valide. Vérifie-le ou laisse le champ vide.',
    muchosDeseos: (n) => `Ta liste contient déjà ${n} souhaits. Retires-en un pour en ajouter un autre.`,
    primeroDestapa: "Découvre d'abord à qui tu offres un cadeau.",
    faltaPregunta: 'Écris ta question.',
    muchasPreguntas: (n) => `Tu as déjà posé ${n} questions. Retires-en une pour en poser une autre.`,
    preguntaNoExiste: "Cette question n'existe plus.",
    preguntaNoExisteSorteo: "Cette question n'existe plus (le tirage a peut-être été refait)."
  },

  panel: {
    tituloPestana: (grupo) => `${grupo} · organisation`,
    etiqueta: "Espace d'organisation",
    cambiarNombre: 'Modifier le nom du groupe',
    cambiarNombreDe: (nombre) => `Renommer ${nombre}`,
    tuLink: "Ton lien d'organisation",
    guardalo: `Garde-le bien${N}: c'est ton seul moyen de revenir ici.`,
    copiarAdmin: "Copier le lien d'organisation",

    incompleto: (sorteo) => `Le tirage «${N}${sorteo}${N}» est incomplet.`,
    sinAQuien: (nombres, n) =>
      `${nombres} ${n === 1 ? "n'a" : "n'ont"} personne à qui offrir un cadeau, car la liste des participants a changé après le tirage. Refais le tirage pour que chacun ait quelqu'un.`,
    sorteoHecho: (sorteo, fecha, reciente) =>
      `${reciente ? `Tirage terminé${N}!` : `Tirage effectué${N}:`} «${N}${sorteo}${N}», le ${fecha}.`,
    todosVieron: 'Tout le monde a vu à qui offrir son cadeau.',
    algunosVieron: (n, total) =>
      `${n} sur ${total} ${n > 1 ? 'ont' : 'a'} déjà vu ${n > 1 ? 'leur' : 'son'} résultat. Envoie son lien à chacun.`,
    conRepeticion:
      "Avec ces exclusions, il n'a pas été possible d'éviter que quelqu'un retombe sur la même personne que la dernière fois.",

    detalles: 'Date et budget',
    asiLoVen: `Voici ce que tout le monde voit dans son lien${N}:`,
    opcionales: 'Facultatif. Tout le monde les verra dans son lien, et tu peux les modifier à tout moment.',
    presupuesto: 'Budget par cadeau',
    moneda: 'Devise',
    ejemploPresupuesto: '50',

    participantes: 'Participants',
    nombreParticipante: 'Prénom de la personne',
    nombre: 'Prénom',
    nadie: "Il n'y a encore personne.",
    paraQueLinks: `Chaque participant a son propre lien${N}: envoie-le uniquement à cette personne. C'est là qu'elle verra à qui elle offre un cadeau.`,
    luegoSorteo:
      "Dès qu'il y aura au moins 2 participants, les exclusions et le tirage apparaîtront ci-dessous.",
    yaVio: 'a vu son résultat',
    noAbre: 'pas encore ouvert',
    deseos: (n) => `${n} ${n > 1 ? 'souhaits' : 'souhait'}`,
    copiarLink: 'Copier le lien',
    nuevoLink: 'Nouveau lien',

    exclusiones: 'Exclusions',
    exclusionesQue: `Qui ne peut PAS offrir à qui${N}: couples, frères et sœurs, collègues du même service, etc.`,
    quien: 'Qui',
    quienOpcion: 'Qui…',
    aQuien: 'À qui',
    aQuienOpcion: '…à qui',
    noRegala: "n'offre pas à",
    ambos: 'Dans les deux sens',
    agregarExclusion: 'Ajouter une exclusion',
    yaSorteaste: `Le tirage est déjà fait${N}: si tu modifies les exclusions, refais-le (dans «${N}Tirage${N}», plus bas) pour qu'elles s'appliquent.`,
    sinExclusiones: `Aucune exclusion${N}: tout le monde peut tirer tout le monde.`,

    sorteo: 'Tirage',
    nombreSorteo: 'Nom du tirage',
    cambiarNombreSorteo: 'Modifier le nom du tirage',
    faltaNombreArriba: `Il manque le nom du tirage${N}: ajoute-le en haut, sous le nom du groupe.`,
    ejemploSorteo: (a) => `Noël ${a}`,
    sortear: 'Tirer au sort',
    faltanPersonas: 'Ajoute au moins 2 personnes pour lancer le tirage.',
    cuandoEsten:
      'Quand tout le monde et les exclusions sont là, lance le tirage. Ensuite, envoie son lien à chacun.',
    vigenteDel: (sorteo, fecha) => `En cours${N}: **${sorteo}**, du ${fecha}.`,
    tuParticipas:
      "Tu participes aussi, donc on n'affiche pas ici qui a tiré qui. Ouvre ton propre lien personnel, comme tout le monde.",
    volverASortearEste: (sorteo) => `Refaire le tirage «${N}${sorteo}${N}»`,
    volverASortear: 'Refaire le tirage',
    volverQue: `Si les exclusions ont changé ou si quelque chose s'est mal passé. Ce tirage est remplacé${N}: chacun peut tomber sur une autre personne, même après avoir vu son résultat.`,
    empezarOtro: 'Commencer un autre échange',
    volverOEmpezar: 'Refaire le tirage ou commencer un autre échange',
    empezarQue: (sorteo) =>
      `Pour le prochain, par exemple celui de l'an prochain. «${N}${sorteo}${N}» reste dans l'historique et personne ne retombera sur la même personne. Pense à mettre à jour la date et le budget.`,
    ocultar: 'Masquer',

    historial: 'Historique',
    vigente: 'en cours',
    repeticiones: 'avec répétitions',
    borrar: 'Supprimer',

    quitarTitulo: (nombre) => `Retirer ${nombre}${N}?`,
    quitarConSorteo: `Son lien ne fonctionnera plus et le tirage actuel sera incomplet${N}: il faudra le refaire.`,
    quitarSinSorteo: 'Son lien ne fonctionnera plus.',
    quitarSi: 'Oui, retirer',
    regenerarTitulo: (nombre) => `Nouveau lien pour ${nombre}${N}?`,
    regenerarQue: "L'ancien lien ne fonctionnera plus. Il faudra lui envoyer le nouveau.",
    regenerarSi: 'Oui, en créer un autre',
    rehacerTitulo: (sorteo) => `Refaire le tirage «${N}${sorteo}${N}»${N}?`,
    rehacerQue: 'Le tirage actuel est remplacé et chacun peut tomber sur une autre personne.',
    rehacerVieron: (n) =>
      n === 1
        ? 'La personne qui a déjà vu son résultat devra rouvrir son lien.'
        : `Les ${n} personnes qui ont déjà vu leur résultat devront rouvrir leur lien.`,
    rehacerEvita: (sorteo) => `On évite toujours de répéter les résultats de «${N}${sorteo}${N}».`,
    rehacerSi: 'Oui, refaire le tirage',
    borrarTitulo: (sorteo) => `Supprimer «${N}${sorteo}${N}»${N}?`,
    borrarQue:
      "Les résultats seront perdus. Si c'était le plus récent, le prochain tirage évitera les répétitions par rapport à celui d'avant.",
    borrarSi: 'Oui, supprimer'
  },

  personal: {
    hola: (nombre) => `Bonjour ${nombre}`,
    sub: "Voici ton lien personnel pour l'échange. Ne le partage pas.",
    presupuesto: 'Budget',
    sinSorteo: "Le tirage n'a pas encore eu lieu",
    sinSorteoQue: `La personne qui organise n'a pas encore lancé le tirage. Garde ce lien${N}: tu verras ici à qui tu offres un cadeau.`,
    llegoTarde:
      "On t'a ajouté au groupe après le tirage, donc tu n'as encore personne. Demande à la personne qui organise de refaire le tirage.",
    teToca: 'Tu offres un cadeau à',
    secreto: "Chut… c'est un secret. 🤫",
    listo: 'Ton cadeau est prêt. Ouvre-le quand personne ne regarde ton écran.',
    ver: "Voir à qui j'offre un cadeau",

    verLink: 'Voir le lien',
    notaAmazon: `Amazon t'a demandé de te connecter et t'a laissé sur sa page d'accueil${N}? Clique à nouveau sur «${N}Voir le lien${N}» et le produit s'ouvrira.`,

    preguntasParaMi: "Questions de la personne qui t'offre un cadeau",
    sinResponder: (n) => `${n} sans réponse`,
    preguntasQue:
      "Cette personne veut viser juste. Tu ne sauras pas qui c'est, et elle seule verra tes réponses.",
    tuRespuesta: 'Ta réponse',
    respuestaA: (pregunta) => `Réponse à${N}: ${pregunta}`,
    responder: 'Répondre',
    cambiar: 'Modifier',
    listoCorto: `C'est fait${N}!`,

    leGustaria: (nombre) => `Ce qui ferait plaisir à ${nombre}`,
    sinDeseos: "Sa liste de souhaits est encore vide. Reviens un peu plus tard.",

    preguntale: (nombre) => `Pose une question à ${nombre}`,
    preguntaleQue: (nombre) =>
      `Tu hésites pour son cadeau${N}? Demande ici${N}: ${nombre} ne saura pas que c'est toi.`,
    sugerencias: [
      `Quelle taille de vêtements fais-tu${N}?`,
      `Quelles couleurs aimes-tu${N}?`,
      `Qu'aimes-tu faire pendant ton temps libre${N}?`,
      `Y a-t-il quelque chose que tu ne veux surtout pas${N}?`
    ],
    escribePregunta: 'Écris ta question…',
    pregunta: 'Question',
    preguntar: 'Demander',
    noResponde: 'Pas encore de réponse',

    miLista: 'Ma liste de souhaits',
    miListaQue: `Aide la personne qui t'offre un cadeau${N}: note ce qui te ferait plaisir. Seule la personne qui t'a tiré au sort peut voir ta liste.`,
    ejemploDeseo: 'Un livre, des chaussettes rigolotes…',
    deseo: 'Souhait',
    link: 'Lien (facultatif)',
    participan: 'Qui participe'
  }
};
