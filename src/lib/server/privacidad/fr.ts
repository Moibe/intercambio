import type { Politica } from './es';

// Espacio duro antes de : y dentro de « », como en $lib/i18n/fr.ts.
const N = ' ';

export const fr: Politica = {
  titulo: 'Politique de confidentialité',
  descripcion:
    "Ce qu'Intercambio enregistre, qui peut le voir, quels cookies sont utilisés et comment faire supprimer tes données.",
  actualizada: `Dernière mise à jour${N}: 16 décembre 2026`,
  secciones: [
    {
      titulo: 'En bref',
      texto: [
        [
          `Nous enregistrons seulement ce qu'il faut pour l'échange${N}: des noms et ce que chacun écrit. Nous ne demandons ni e-mail, ni téléphone, ni mot de passe.`,
          'Les données de ton groupe ne sont ni vendues ni utilisées pour la publicité.',
          `Google n'est présent que sur les pages publiques${N}: l'accueil, «${N}Comment ça marche${N}» et celle-ci. Jamais dans les liens personnels ni dans l'espace d'organisation.`
        ]
      ]
    },
    {
      titulo: 'Ce que nous enregistrons',
      texto: [
        [
          `**Sur le groupe${N}:** son nom, la date et le budget de l'échange, les exclusions, la langue et la dernière fois qu'il a été utilisé.`,
          `**Sur chaque participant${N}:** son nom, sa liste de souhaits, ainsi que les questions et réponses anonymes.`,
          `**Sur chaque tirage${N}:** qui offre à qui et quand chacun a ouvert son résultat.`
        ],
        "Un prénom ou un surnom suffit. Ajoute seulement des personnes qui veulent participer et n'écris rien de sensible. Si des enfants participent, une personne adulte doit s'occuper de leur lien."
      ]
    },
    {
      titulo: 'Qui peut le voir',
      texto: [
        `Il n'y a pas de compte${N}: toute personne qui a un lien voit ce que ce lien affiche. Envoie donc chaque lien uniquement à la personne concernée.`,
        [
          '**Le lien personnel** montre à qui tu offres un cadeau, sa liste de souhaits, les questions, la date, le budget et les noms des participants.',
          "**Le lien d'organisation** montre les participants et le lien de chacun. Il ne dit pas qui a tiré qui.",
          "**La personne qui gère le site** peut ouvrir un groupe pour en assurer la maintenance ou régler un problème."
        ],
        'Les questions arrivent sans le nom de la personne qui les pose.'
      ]
    },
    {
      titulo: 'À quoi cela sert',
      texto: [
        [
          `**Les données du groupe${N}:** à faire le tirage, à montrer à chacun ce qui le concerne et à éviter que tu retombes sur la même personne la prochaine fois. Elles sont nécessaires au service que tu demandes.`,
          `**Ton adresse IP${N}:** à faire fonctionner le site et à le protéger. C'est notre intérêt légitime.`,
          `**Ce que mesure Google${N}:** à savoir comment le site est utilisé et si nos annonces fonctionnent. Là où la loi l'exige, seulement avec ton accord.`
        ]
      ]
    },
    {
      titulo: 'Google Analytics et Google Ads',
      texto: [
        "Sur les pages publiques, Google reçoit la liste des pages que tu ouvres, ton adresse IP et des données sur ton appareil et ton navigateur. Il sait aussi si ta visite vient d'une annonce et si tu as créé un groupe. Il ne reçoit ni le nom du groupe, ni ceux des participants, ni les souhaits, les questions ou les liens.",
        "Dans l'Union européenne, au Royaume-Uni et en Suisse, rien de Google n'est chargé tant que tu ne l'autorises pas. Dans les autres pays, c'est chargé à l'ouverture de la page. Nous distinguons les pays grâce au fuseau horaire de ton appareil.",
        `Depuis n'importe quel pays, tu peux changer cela dans «${N}Préférences de cookies${N}», en bas des pages publiques. Si tu retires une autorisation, nous supprimons aussi les cookies de Google correspondants.`,
        `Si tu n'autorises que l'une des deux, mesure d'audience ou publicité, Google reçoit pour l'autre des signaux sans cookies${N}: il sait qu'il y a eu une visite, mais n'enregistre rien sur ton appareil pour te reconnaître la prochaine fois.`,
        `Si la publicité est autorisée, Google peut utiliser ces données pour personnaliser les annonces. Il explique ici comment il les utilise${N}: business.safety.google/privacy`
      ]
    },
    {
      titulo: 'Cookies',
      texto: [
        [
          `**idioma**${N}: retient la langue que tu utilises. Dure un an.`,
          `**consentimiento**${N}: retient ton choix concernant les cookies. Dure 180 jours.`,
          `**_ga** et ceux qui commencent par **_ga_** (Google Analytics)${N}: distinguent un visiteur d'un autre. Durent jusqu'à deux ans.`,
          `Ceux qui commencent par **_gcl_** (Google Ads)${N}: retiennent si ta visite vient d'une annonce. Durent environ 90 jours.`
        ],
        'Les deux premiers sont les nôtres et le site en a besoin pour fonctionner. Ceux de Google ne sont créés que sur les pages publiques.'
      ]
    },
    {
      titulo: 'Avec qui nous les partageons',
      texto: [
        ['**DigitalOcean**, qui héberge le site et sa base de données.', '**Google**, comme expliqué ci-dessus.'],
        "Ces deux entreprises peuvent traiter des données hors de ton pays, par exemple aux États-Unis. Si tu ouvres un lien d'une liste de souhaits, tu arrives sur un autre site, qui a ses propres règles."
      ]
    },
    {
      titulo: 'Ton adresse IP',
      texto: [
        "Comme sur tout site, le serveur note chaque visite (adresse IP, page, heure et navigateur). Ces journaux sont supprimés au bout de deux semaines. De plus, pour empêcher quelqu'un de deviner des liens, nous retenons pendant environ une heure les adresses IP qui ont ouvert des liens inexistants."
      ]
    },
    {
      titulo: 'Combien de temps nous les gardons',
      texto: [
        `Rien de ton groupe n'est supprimé automatiquement${N}: c'est son historique qui évite que tu retombes sur la même personne l'année suivante. Les groupes qui n'ont jamais fait de tirage et qui sont inutilisés depuis plus de 30 jours peuvent être supprimés.`,
        'Tu peux retirer tes souhaits et tes questions depuis ton lien. La personne qui organise peut retirer des participants et supprimer des tirages depuis son espace. Pour supprimer un groupe entier, écris-nous.',
        "Google Analytics conserve les données liées à ton appareil jusqu'à 14 mois après ta dernière visite. Les totaux de ses rapports, qui n'identifient personne, sont gardés."
      ]
    },
    {
      titulo: 'Tes droits',
      texto: [
        "Tu peux demander une copie de tes données, et aussi que nous les corrigions, les supprimions ou cessions de les utiliser. Écris-nous à l'adresse e-mail ci-dessous. Comme il n'y a pas de compte, nous te demanderons de quoi montrer que ces données sont les tiennes, par exemple ton lien.",
        "Tu peux aussi adresser une réclamation à l'autorité de protection des données de ton pays."
      ]
    },
    {
      titulo: 'Modifications',
      texto: ['Si quelque chose change, nous mettrons à jour cette page et sa date.']
    }
  ],
  responsable: `Responsable${N}:`,
  contacto: `Contact${N}:`
};
