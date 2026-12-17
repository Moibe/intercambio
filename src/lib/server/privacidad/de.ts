import type { Politica } from './es';

export const de: Politica = {
  titulo: 'Datenschutzerklärung',
  descripcion:
    'Was Intercambio speichert, wer es sehen kann, welche Cookies es gibt und wie du deine Daten löschen lassen kannst.',
  actualizada: 'Zuletzt aktualisiert: 16. Dezember 2026',
  secciones: [
    {
      titulo: 'Kurz gesagt',
      texto: [
        [
          'Wir speichern nur, was fürs Wichteln nötig ist: Namen und das, was alle selbst schreiben. Wir fragen weder nach E-Mail-Adresse noch nach Telefonnummer oder Passwort.',
          'Die Daten deiner Gruppe werden weder verkauft noch für Werbung genutzt.',
          'Google gibt es nur auf den öffentlichen Seiten: auf der Startseite, unter „So funktioniert es“ und hier. Bei den persönlichen Links und beim Organisationslink nie.'
        ]
      ]
    },
    {
      titulo: 'Was wir speichern',
      texto: [
        [
          '**Zur Gruppe:** ihren Namen, Datum und Budget, die Ausschlüsse, die Sprache und wann sie zuletzt genutzt wurde.',
          '**Zu jeder Person:** ihren Namen, ihre Wunschliste sowie die anonymen Fragen und Antworten.',
          '**Zu jeder Auslosung:** wer wen beschenkt und wann das Ergebnis geöffnet wurde.'
        ],
        'Vornamen oder Spitznamen genügen. Füge nur Personen hinzu, die mitmachen wollen, und schreibe nichts Sensibles. Wenn Kinder mitmachen, sollte sich eine erwachsene Person um ihren Link kümmern.'
      ]
    },
    {
      titulo: 'Wer es sehen kann',
      texto: [
        'Es gibt keine Konten: Wer einen Link hat, sieht, was dieser Link zeigt. Schicke deshalb jeden Link nur an die Person, für die er gedacht ist.',
        [
          '**Der persönliche Link** zeigt, wen du beschenkst, die Wunschliste dieser Person, die Fragen, das Datum, das Budget und die Namen aller, die mitmachen.',
          '**Der Organisationslink** zeigt alle, die mitmachen, und ihre Links. Er verrät nicht, wer wen gezogen hat.',
          '**Wer die Website betreibt**, kann eine Gruppe öffnen, um sie zu pflegen oder ein Problem zu lösen.'
        ],
        'Fragen kommen ohne den Namen der Person an, die sie stellt.'
      ]
    },
    {
      titulo: 'Wofür wir es nutzen',
      texto: [
        [
          '**Die Daten der Gruppe:** um auszulosen, allen ihr eigenes Ergebnis zu zeigen und zu vermeiden, dass du beim nächsten Mal dieselbe Person ziehst. Ohne sie können wir dir den gewünschten Dienst nicht anbieten.',
          '**Deine IP-Adresse:** um die Website zu betreiben und zu schützen. Das ist unser berechtigtes Interesse.',
          '**Was Google misst:** um zu sehen, wie die Website genutzt wird und ob unsere Anzeigen funktionieren. Wo das Gesetz es verlangt, nur mit deiner Einwilligung.'
        ]
      ]
    },
    {
      titulo: 'Google Analytics und Google Ads',
      texto: [
        'Auf den öffentlichen Seiten erfährt Google, welche Seiten du öffnest, deine IP-Adresse, Daten zu deinem Gerät und Browser, ob du über eine Anzeige gekommen bist und ob du eine Gruppe erstellt hast. Google erhält weder den Namen der Gruppe noch die Namen der Teilnehmenden und auch keine Wünsche, Fragen oder Links.',
        'In der Europäischen Union, im Vereinigten Königreich und in der Schweiz wird nichts von Google geladen, bis du es erlaubst. In anderen Ländern wird es beim Öffnen der Seite geladen. Die Länder unterscheiden wir anhand der Zeitzone deines Geräts.',
        'Du kannst das in jedem Land unter „Cookie-Einstellungen“ ändern, ganz unten auf den öffentlichen Seiten. Wenn du eine Einwilligung zurückziehst, löschen wir auch die zugehörigen Cookies von Google.',
        'Wenn du nur eines von beiden erlaubst, Analyse oder Werbung, erhält Google für das andere Signale ohne Cookies: Google weiß dann, dass es einen Besuch gab, speichert aber nichts auf deinem Gerät, um dich beim nächsten Mal wiederzuerkennen.',
        'Wenn Werbung erlaubt ist, kann Google diese Daten nutzen, um Anzeigen zu personalisieren. Wie Google sie verwendet, steht hier: business.safety.google/privacy'
      ]
    },
    {
      titulo: 'Cookies',
      texto: [
        [
          '**idioma**: merkt sich deine Sprache. Gilt ein Jahr.',
          '**consentimiento**: merkt sich deine Auswahl zu den Cookies. Gilt 180 Tage.',
          '**_ga** und alle, die mit **_ga_** beginnen (Google Analytics): unterscheiden einzelne Besucherinnen und Besucher. Gelten bis zu zwei Jahre.',
          'Alle, die mit **_gcl_** beginnen (Google Ads): merken sich, ob du über eine Anzeige gekommen bist. Gelten etwa 90 Tage.'
        ],
        'Die ersten beiden sind unsere eigenen, und die Website braucht sie, um zu funktionieren. Die von Google entstehen nur auf den öffentlichen Seiten.'
      ]
    },
    {
      titulo: 'Mit wem wir Daten teilen',
      texto: [
        ['**DigitalOcean**, wo die Website und ihre Datenbank liegen.', '**Google**, wie oben erklärt.'],
        'Beide Unternehmen können Daten außerhalb deines Landes verarbeiten, zum Beispiel in den USA. Wenn du einen Link aus einer Wunschliste öffnest, landest du auf einer anderen Website mit eigenen Regeln.'
      ]
    },
    {
      titulo: 'Deine IP-Adresse',
      texto: [
        'Wie bei jeder Website protokolliert der Server jeden Besuch (IP-Adresse, Seite, Uhrzeit und Browser). Diese Protokolle werden nach zwei Wochen gelöscht. Damit niemand Links errät, merken wir uns außerdem etwa eine Stunde lang, von welchen IP-Adressen Links geöffnet wurden, die es nicht gibt.'
      ]
    },
    {
      titulo: 'Wie lange wir es speichern',
      texto: [
        'Von deiner Gruppe wird nichts von allein gelöscht: Dank des Verlaufs ziehst du im nächsten Jahr nicht wieder dieselbe Person. Gruppen, die nie ausgelost haben und seit mehr als 30 Tagen nicht genutzt wurden, können gelöscht werden.',
        'Deine Wünsche und Fragen kannst du über deinen Link entfernen. Wer organisiert, kann in der Übersicht Personen entfernen und Auslosungen löschen. Wenn eine ganze Gruppe gelöscht werden soll, schreib uns.',
        'Google Analytics speichert die mit deinem Gerät verknüpften Daten bis zu 14 Monate nach deinem letzten Besuch. Die Gesamtzahlen in den Berichten, die niemanden identifizieren, bleiben erhalten.'
      ]
    },
    {
      titulo: 'Deine Rechte',
      texto: [
        'Du kannst eine Kopie deiner Daten verlangen und dass wir sie berichtigen, löschen oder nicht mehr nutzen. Schreib uns an die E-Mail-Adresse unten. Da es keine Konten gibt, bitten wir dich um etwas, das zeigt, dass es deine Daten sind, zum Beispiel deinen Link.',
        'Du kannst dich auch bei der Datenschutzbehörde deines Landes beschweren.'
      ]
    },
    {
      titulo: 'Änderungen',
      texto: ['Wenn sich etwas davon ändert, aktualisieren wir diese Seite und das Datum.']
    }
  ],
  responsable: 'Verantwortlich:',
  contacto: 'Kontakt:'
};
