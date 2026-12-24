import type { Textos } from './es';

// "Wichteln" es como se llama en Alemania un intercambio de regalos por sorteo.
export const de: Textos = {
  locale: 'de-DE',
  ogLocale: 'de_DE',
  marca: 'Intercambio',
  regalo: 'Geschenk',

  fechas: {
    dias: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
    diasCortos: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
    meses: [
      'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
      'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'
    ],
    semanaDesde: 1,
    larga: (dia, d, mes, a) => `${dia}, ${d}. ${mes} ${a}`,
    hoy: 'heute ist es so weit!',
    manana: 'morgen ist es so weit!',
    faltan: (n) => `noch ${n} Tage`
  },
  dinero: { miles: '.', formato: (cifra, moneda) => `${cifra} ${moneda}` },

  nav: { inicio: 'Start', como: 'So geht’s', irInicio: 'Intercambio, Startseite', idioma: 'Sprache' },
  pie: 'Wichteln · für Familie, Arbeit und Freunde',

  seo: {
    inicioTitulo: 'Wichteln online auslosen · Familie, Arbeit und Freunde',
    inicioDescripcion:
      'Wichteln kostenlos organisieren: online auslosen, Ausschlüsse festlegen und allen ihren eigenen Link schicken. Mit Wunschliste und ganz ohne Anmeldung.',
    comoTitulo: 'So funktioniert es · Intercambio',
    comoDescripcion:
      'Gruppe erstellen, alle hinzufügen, auslosen und Links verschicken. Wichteln in vier Schritten, ohne Konto und ohne Passwort.',
    personalDescripcion: 'Öffne deinen Link und sieh nach, wen du beschenkst.',
    panelDescripcion: 'Verwaltung der Wichtelgruppe.',
    imagenAlt: 'Ein Geschenk mit gelber Schleife und dem Text: Organisiere dein Wichteln'
  },

  inicio: {
    titulo: 'Organisiere dein Wichteln!',
    lema: 'Mit der Familie, bei der Arbeit oder im Freundeskreis.',
    beneficios: [
      'Alle bekommen ihren eigenen Link: ohne Konto, ohne Passwort.',
      'Ausschlüsse, damit du nicht deinen Schatz, deine WG oder sonst jemanden ziehst.',
      'Niemand zieht dieselbe Person wie beim letzten Mal.',
      'Datum, Budget und Wunschliste für alle im Blick.',
      'Anonyme Fragen an die gezogene Person, damit das Geschenk passt.'
    ],
    crea: 'Erstelle deine Gruppe',
    nombreGrupo: 'Name der Gruppe',
    tuNombre: 'Dein Name',
    nota: 'Du organisierst und nimmst auch selbst an der Auslosung teil.',
    comenzar: 'Los geht’s',
    como: 'Wie funktioniert es?',
    pasos: [
      [
        'Erstelle die Gruppe und füge alle hinzu',
        'Du organisierst und bekommst einen Link, mit dem du zu deiner Übersicht zurückkommst.'
      ],
      [
        'Lege Ausschlüsse fest',
        'Paare, Geschwister, Leute aus demselben Team: Wer jemanden nicht beschenken soll, zieht diese Person auch nicht.'
      ],
      ['Lose aus und verschicke die Links', 'Alle öffnen ihren Link und packen aus, wen sie beschenken.']
    ],
    detalles: 'Alle Details ansehen',
    regreso:
      'Du hast schon eine Gruppe? Öffne deinen Organisationslink. Wenn du teilnimmst, nutze den persönlichen Link, den du bekommen hast.'
  },

  como: {
    titulo: 'Wie funktioniert es?',
    sub: 'Vier Schritte, ohne Konto und ohne Passwort. Für die Familie, das Büro oder den Freundeskreis.',
    pasos: [
      [
        'Jemand erstellt die Gruppe',
        'Dazu braucht es nur den Namen der Gruppe und den eigenen. Danach gibt es einen **Organisationslink**, den du gut aufbewahren solltest: Nur damit kommst du zurück zur Übersicht. Dort kannst du auch **Datum und Budget** festlegen, die alle in ihrem Link sehen.'
      ],
      [
        'Füge alle Personen und die Ausschlüsse hinzu',
        'Jede Person bekommt ihren **persönlichen Link**. Ausschlüsse legen fest, wer wen nicht beschenken darf, in eine Richtung oder in beide.'
      ],
      [
        'Lose aus und verteile die Links',
        'Die Auslosung beachtet die Ausschlüsse. Hat die Gruppe schon einmal gewichtelt, **vermeidet sie, dass du wieder dieselbe Person ziehst**.'
      ],
      [
        'Alle packen ihr Ergebnis aus',
        'Im eigenen Link sehen alle, wen sie beschenken, samt **Wunschliste**. Alle füllen ihre eigene aus, um zu helfen, und können der gezogenen Person **anonyme Fragen** stellen („Welche Größe trägst du?“), ohne sich zu verraten. Wer organisiert, sieht, wer schon nachgeschaut hat, aber nicht, wer wen gezogen hat.'
      ]
    ],
    crear: 'Gruppe erstellen'
  },

  error: {
    t404: 'Diese Seite gibt es nicht',
    t429: 'Einen Moment bitte',
    otro: 'Etwas ist schiefgelaufen',
    revisa: 'Prüfe, ob die Adresse richtig geschrieben ist.',
    intenta: 'Versuche es in ein paar Minuten noch einmal.',
    inicio: 'Zur Startseite',
    bloqueado:
      'Über deine Verbindung gab es zu viele Versuche mit Links, die es nicht gibt. Warte eine Stunde und öffne deinen Link dann noch einmal.',
    linkNoExiste:
      'Diesen Link gibt es nicht oder er wurde ersetzt. Bitte die Person, die organisiert, um einen neuen.',
    adminNoExiste: 'Diesen Organisationslink gibt es nicht.'
  },

  comun: {
    quitar: 'Entfernen',
    agregar: 'Hinzufügen',
    guardar: 'Speichern',
    guardado: 'Gespeichert!',
    copiado: 'Kopiert!',
    cancelar: 'Abbrechen',
    seguro: 'Bist du sicher?',
    continuar: 'Ja, weiter',
    porRegalo: 'pro Geschenk',
    fechaIntercambio: 'Datum der Bescherung'
  },

  cookies: {
    titulo: 'Deine Privatsphäre und Cookies',
    texto:
      'Mit deiner Einwilligung nutzt Google Cookies und Daten zu deinem Besuch, um zu messen, wie diese Seite genutzt wird und ob unsere Anzeigen funktionieren. Wenn du Werbung erlaubst, werden damit auch Anzeigen personalisiert. Du kannst das jederzeit unten auf der Seite ändern. **Bei den persönlichen Links und beim Organisationslink gibt es nichts davon.**',
    google: 'Wie Google deine Daten verwendet',
    politica: 'Datenschutzerklärung',
    aceptar: 'Alle akzeptieren',
    rechazar: 'Alle ablehnen',
    configurar: 'Anpassen',
    guardar: 'Auswahl speichern',
    cerrar: 'Schließen',
    preferencias: 'Cookie-Einstellungen',
    siempre: 'Immer aktiv',
    necesarias: ['Notwendig', 'Sie merken sich deine Sprache und deine Auswahl hier. Sie lassen sich nicht abschalten.'],
    analitica: [
      'Analyse',
      'Google Analytics: welche Seiten geöffnet werden, aus welchem Land und mit welchem Gerät, und ob eine Gruppe erstellt wurde (ohne Namen).'
    ],
    publicidad: [
      'Werbung',
      'Google Ads: ob du über eine Anzeige gekommen bist und danach eine Gruppe erstellt hast. Google kann das nutzen, um die Anzeigen zu personalisieren, die du siehst.'
    ]
  },

  calendario: {
    elige: 'Datum wählen',
    elegir: 'Datum wählen',
    anterior: 'Vorheriger Monat',
    siguiente: 'Nächster Monat',
    hoy: 'Heute',
    quitar: 'Datum löschen'
  },

  servidor: {
    faltaGrupo: 'Gib der Gruppe einen Namen.',
    faltaTuNombre: 'Sag uns, wie du heißt.',
    muchosGrupos:
      'Über deine Verbindung wurden in kurzer Zeit sehr viele Gruppen erstellt. Warte ein wenig und versuch es noch einmal.',
    faltaNombre: 'Gib einen Namen ein.',
    muchosParticipantes: (n) => `In der Gruppe sind schon ${n} Personen, mehr geht nicht.`,
    dosDistintas: 'Wähle zwei verschiedene Personen.',
    miembroInvalido: 'Ungültige Person.',
    faltaSorteo: (a) => `Gib der Auslosung einen Namen (z. B. Weihnachten ${a}).`,
    faltaNombreSorteo: 'Gib den Namen der Auslosung ein.',
    muchosSorteos: (n) =>
      `Die Gruppe hat schon ${n} gespeicherte Auslosungen. Lösche eine aus dem Verlauf, um eine neue zu machen.`,
    nadaQueRehacer: 'Es gibt noch keine Auslosung, die man wiederholen könnte.',
    pocos: 'Es müssen mindestens 2 Personen teilnehmen.',
    imposible:
      'Mit diesen Ausschlüssen ist keine Auslosung möglich. Entferne einen oder füge Personen hinzu.',
    fechaInvalida: 'Dieses Datum ist ungültig.',
    presupuestoNumeros: 'Gib das Budget nur mit Ziffern ein, zum Beispiel 50.',
    presupuestoRaro: 'Dieses Budget scheint nicht zu stimmen.',
    faltaDeseo: 'Schreib, was du dir wünschst.',
    linkInvalido: 'Dieser Link scheint ungültig zu sein. Prüfe ihn oder lass das Feld leer.',
    muchosDeseos: (n) =>
      `Auf deiner Liste stehen schon ${n} Wünsche. Entferne einen, um einen neuen hinzuzufügen.`,
    primeroDestapa: 'Pack zuerst aus, wen du beschenkst.',
    faltaPregunta: 'Schreib deine Frage.',
    muchasPreguntas: (n) =>
      `Du hast schon ${n} Fragen gestellt. Entferne eine, um eine neue zu stellen.`,
    preguntaNoExiste: 'Diese Frage gibt es nicht mehr.',
    preguntaNoExisteSorteo: 'Diese Frage gibt es nicht mehr (vielleicht wurde neu ausgelost).'
  },

  panel: {
    tituloPestana: (grupo) => `${grupo} · Organisation`,
    etiqueta: 'Organisation',
    cambiarNombre: 'Namen der Gruppe ändern',
    cambiarNombreDe: (nombre) => `Namen von ${nombre} ändern`,
    tuLink: 'Dein Organisationslink',
    guardalo: 'Bewahre ihn gut auf: Nur damit kommst du hierher zurück.',
    copiarAdmin: 'Organisationslink kopieren',

    incompleto: (sorteo) => `Die Auslosung „${sorteo}“ ist unvollständig.`,
    sinAQuien: (nombres, n) =>
      `${nombres} ${n === 1 ? 'hat' : 'haben'} niemanden zum Beschenken, weil sich die Liste nach der Auslosung geändert hat. Lose neu aus, damit alle jemanden haben.`,
    sorteoHecho: (sorteo, fecha, reciente) =>
      `${reciente ? 'Ausgelost!' : 'Auslosung erledigt:'} „${sorteo}“, am ${fecha}.`,
    todosVieron: 'Alle haben schon gesehen, wen sie beschenken.',
    algunosVieron: (n, total) =>
      `${n} von ${total} ${n === 1 ? 'hat' : 'haben'} das Ergebnis schon gesehen. Schick allen ihren Link.`,
    conRepeticion:
      'Mit diesen Ausschlüssen ließ sich nicht vermeiden, dass jemand dieselbe Person wie beim letzten Mal zieht.',

    detalles: 'Datum und Budget',
    asiLoVen: 'So sehen es alle in ihrem Link:',
    opcionales: 'Freiwillig. Alle sehen es in ihrem Link, und du kannst es jederzeit ändern.',
    presupuesto: 'Budget pro Geschenk',
    moneda: 'Währung',
    ejemploPresupuesto: '50',

    participantes: 'Wer macht mit',
    nombreParticipante: 'Name der Person',
    nombre: 'Name',
    nadie: 'Noch niemand dabei.',
    paraQueLinks: 'Jede Person hat ihren eigenen Link: Schick ihn nur dieser Person. Dort sieht sie, wen sie beschenkt.',
    luegoSorteo:
      'Sobald mindestens 2 Personen mitmachen, erscheinen hier unten die Ausschlüsse und die Auslosung.',
    yaVio: 'hat das Ergebnis gesehen',
    noAbre: 'noch nicht geöffnet',
    deseos: (n) => `${n} ${n === 1 ? 'Wunsch' : 'Wünsche'}`,
    copiarLink: 'Link kopieren',
    nuevoLink: 'Neuer Link',

    exclusiones: 'Ausschlüsse',
    exclusionesQue: 'Wer wen NICHT beschenken darf: Paare, Geschwister, Leute aus demselben Team usw.',
    quien: 'Wer',
    quienOpcion: 'Wer…',
    aQuien: 'Wen',
    aQuienOpcion: '…wen',
    noRegala: 'beschenkt nicht',
    ambos: 'In beide Richtungen',
    agregarExclusion: 'Ausschluss hinzufügen',
    yaSorteaste:
      'Du hast schon ausgelost: Wenn du die Ausschlüsse änderst, lose neu aus (unten bei „Auslosung“), damit sie gelten.',
    sinExclusiones: 'Keine Ausschlüsse: Alle können alle ziehen.',

    sorteo: 'Auslosung',
    nombreSorteo: 'Name der Auslosung',
    cambiarNombreSorteo: 'Namen der Auslosung ändern',
    faltaNombreArriba: 'Der Name der Auslosung fehlt noch: Trag ihn oben ein, unter dem Namen der Gruppe.',
    ejemploSorteo: (a) => `Weihnachten ${a}`,
    sortear: 'Auslosen',
    faltanPersonas: 'Füge mindestens 2 Personen hinzu, um auslosen zu können.',
    cuandoEsten:
      'Wenn alle Personen und Ausschlüsse eingetragen sind, lose aus. Schick danach allen ihren Link.',
    vigenteDel: (sorteo, fecha) => `Aktuell: **${sorteo}**, vom ${fecha}.`,
    tuParticipas:
      'Du machst auch mit, deshalb zeigen wir hier nicht, wer wen gezogen hat. Öffne wie alle anderen deinen eigenen persönlichen Link.',
    volverASortearEste: (sorteo) => `„${sorteo}“ neu auslosen`,
    volverASortear: 'Neu auslosen',
    volverQue:
      'Falls sich die Ausschlüsse geändert haben oder etwas schiefging. Diese Auslosung wird ersetzt: Alle können jemand anderen ziehen, auch wenn sie ihr Ergebnis schon gesehen haben.',
    empezarOtro: 'Neue Runde starten',
    volverOEmpezar: 'Neu auslosen oder neue Runde starten',
    empezarQue: (sorteo) =>
      `Für das nächste Mal, zum Beispiel nächstes Jahr. „${sorteo}“ bleibt im Verlauf, und niemand zieht noch einmal dieselbe Person. Denk daran, Datum und Budget anzupassen.`,
    ocultar: 'Ausblenden',

    historial: 'Verlauf',
    vigente: 'aktuell',
    repeticiones: 'mit Wiederholungen',
    borrar: 'Löschen',

    quitarTitulo: (nombre) => `${nombre} entfernen?`,
    quitarConSorteo:
      'Der Link dieser Person funktioniert dann nicht mehr und die aktuelle Auslosung wird unvollständig: Du musst neu auslosen.',
    quitarSinSorteo: 'Der Link dieser Person funktioniert dann nicht mehr.',
    quitarSi: 'Ja, entfernen',
    regenerarTitulo: (nombre) => `Neuer Link für ${nombre}?`,
    regenerarQue: 'Der bisherige Link funktioniert dann nicht mehr. Du musst den neuen verschicken.',
    regenerarSi: 'Ja, neuen Link erstellen',
    rehacerTitulo: (sorteo) => `„${sorteo}“ neu auslosen?`,
    rehacerQue: 'Die aktuelle Auslosung wird ersetzt und alle können jemand anderen ziehen.',
    rehacerVieron: (n) =>
      n === 1
        ? 'Die Person, die ihr Ergebnis schon gesehen hat, muss ihren Link noch einmal öffnen.'
        : `Die ${n} Personen, die ihr Ergebnis schon gesehen haben, müssen ihren Link noch einmal öffnen.`,
    rehacerEvita: (sorteo) => `Wiederholungen aus „${sorteo}“ werden weiterhin vermieden.`,
    rehacerSi: 'Ja, neu auslosen',
    borrarTitulo: (sorteo) => `„${sorteo}“ löschen?`,
    borrarQue:
      'Die Ergebnisse gehen verloren. War es die neueste, vermeidet die nächste Auslosung Wiederholungen aus der davor.',
    borrarSi: 'Ja, löschen'
  },

  personal: {
    hola: (nombre) => `Hallo ${nombre}`,
    sub: 'Das ist dein persönlicher Link zum Wichteln. Teile ihn nicht.',
    presupuesto: 'Budget',
    sinSorteo: 'Es wurde noch nicht ausgelost',
    sinSorteoQue:
      'Die Auslosung steht noch aus. Bewahre diesen Link auf: Sobald es so weit ist, siehst du hier, wen du beschenkst.',
    llegoTarde:
      'Du bist erst nach der Auslosung dazugekommen und hast deshalb noch niemanden. Bitte die Person, die organisiert, neu auszulosen.',
    teToca: 'Du beschenkst',
    secreto: 'Pssst… das bleibt geheim. 🤫',
    listo: 'Dein Geschenk ist bereit. Öffne es, wenn niemand auf deinen Bildschirm schaut.',
    ver: 'Wen beschenke ich?',

    verLink: 'Link öffnen',
    notaAmazon:
      'Wollte Amazon, dass du dich anmeldest, und bist du danach auf der Startseite gelandet? Klick noch einmal auf „Link öffnen“, dann erscheint das Produkt.',

    preguntasParaMi: 'Fragen von der Person, die dich beschenkt',
    sinResponder: (n) => `${n} offen`,
    preguntasQue:
      'Sie möchte das Richtige finden. Du erfährst nicht, wer es ist, und nur diese Person sieht deine Antworten.',
    tuRespuesta: 'Deine Antwort',
    respuestaA: (pregunta) => `Antwort auf: ${pregunta}`,
    responder: 'Antworten',
    cambiar: 'Ändern',
    listoCorto: 'Fertig!',

    leGustaria: (nombre) => `Das wünscht sich ${nombre}`,
    sinDeseos: 'Auf der Wunschliste steht noch nichts. Öffne deinen Link später noch einmal.',

    preguntale: (nombre) => `Frag ${nombre}`,
    preguntaleQue: (nombre) =>
      `Unsicher beim Geschenk? Frag hier nach: ${nombre} erfährt nicht, dass du es bist.`,
    sugerencias: [
      'Welche Kleidergröße trägst du?',
      'Welche Farben magst du?',
      'Was machst du gern in deiner Freizeit?',
      'Gibt es etwas, das du auf keinen Fall möchtest?'
    ],
    escribePregunta: 'Schreib deine Frage…',
    pregunta: 'Frage',
    preguntar: 'Fragen',
    noResponde: 'Noch keine Antwort',

    miLista: 'Meine Wunschliste',
    miListaQue:
      'Hilf der Person, die dich beschenkt: Schreib auf, worüber du dich freuen würdest. Nur sie kann deine Liste sehen.',
    ejemploDeseo: 'Ein Buch, lustige Socken…',
    deseo: 'Wunsch',
    link: 'Link (optional)',
    participan: 'Wer macht mit'
  }
};
