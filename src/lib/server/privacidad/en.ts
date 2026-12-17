import type { Politica } from './es';

export const en: Politica = {
  titulo: 'Privacy policy',
  descripcion:
    'What Intercambio stores, who can see it, which cookies it uses and how to have your data deleted.',
  actualizada: 'Last updated: December 16, 2026',
  secciones: [
    {
      titulo: 'In short',
      texto: [
        [
          'We only store what the gift exchange needs: names and whatever each person writes. We never ask for an email, a phone number or a password.',
          "Your group's data is not sold or used for advertising.",
          'Google is only on the public pages: the home page, “How it works” and this one. It is never on personal links or in the organizer panel.'
        ]
      ]
    },
    {
      titulo: 'What we store',
      texto: [
        [
          '**About the group:** its name, the date and budget of the exchange, the exclusions, the language and when it was last used.',
          '**About each participant:** their name, their wish list, and the anonymous questions and answers.',
          '**About each draw:** who gives to whom and when each person opened their result.'
        ],
        "First names or nicknames are enough. Only add people who want to take part, and don't write anything sensitive. If children take part, an adult should look after their link."
      ]
    },
    {
      titulo: 'Who can see it',
      texto: [
        'There are no accounts: whoever has a link sees what that link shows. So send each link only to the person it belongs to.',
        [
          '**A personal link** shows who you are giving to, their wish list, the questions, the date, the budget and the names of everyone taking part.',
          "**The organizer link** shows the participants and everyone's link. It does not say who drew whom.",
          '**Whoever runs the site** can open a group to maintain it or fix a problem.'
        ],
        'Questions arrive without the name of the person asking.'
      ]
    },
    {
      titulo: 'What we use it for',
      texto: [
        [
          '**Group data:** to draw names, show each person their own result and keep you from drawing the same person next time. We need it to provide the service you ask for.',
          '**Your IP address:** to run the site and keep it secure. This is our legitimate interest.',
          '**What Google measures:** to learn how the site is used and whether our ads work. Where the law requires it, only with your permission.'
        ]
      ]
    },
    {
      titulo: 'Google Analytics and Google Ads',
      texto: [
        "On the public pages, Google receives which pages you open, your IP address, data about your device and browser, whether you came from an ad and whether you created a group. It does not receive the name of the group or the participants' names, nor any wishes, questions or links.",
        "In the European Union, the United Kingdom and Switzerland, nothing from Google is loaded until you allow it. In other countries it is loaded when you open the page. We tell countries apart by your device's time zone.",
        'From any country, you can change this in “Cookie preferences”, at the bottom of the public pages. If you withdraw a permission, we also delete the Google cookies that go with it.',
        'If you allow only one of the two, analytics or advertising, Google still receives signals without cookies for the other: it knows there was a visit, but stores nothing on your device to recognize you next time.',
        'If advertising is allowed, Google may use that data to personalize ads. See how Google uses it: business.safety.google/privacy'
      ]
    },
    {
      titulo: 'Cookies',
      texto: [
        [
          '**idioma**: remembers the language you use. Lasts one year.',
          '**consentimiento**: remembers your choice about cookies. Lasts 180 days.',
          '**_ga** and those starting with **_ga_** (Google Analytics): tell one visitor from another. They last up to two years.',
          'Those starting with **_gcl_** (Google Ads): remember whether you came from an ad. They last about 90 days.'
        ],
        "The first two are ours and the site needs them to work. Google's are only created on the public pages."
      ]
    },
    {
      titulo: 'Who we share it with',
      texto: [
        ['**DigitalOcean**, which hosts the site and its database.', '**Google**, as explained above.'],
        'Both companies may process data outside your country, for example in the United States. If you open a link from a wish list, you go to another site, which has its own rules.'
      ]
    },
    {
      titulo: 'Your IP address',
      texto: [
        'Like any website, the server logs each visit (IP address, page, time and browser). Those logs are deleted after two weeks. In addition, to stop people from guessing links, we remember for about an hour which IP addresses opened links that do not exist.'
      ]
    },
    {
      titulo: 'How long we keep it',
      texto: [
        "Nothing in your group is deleted automatically: its history is what keeps you from drawing the same person the following year. Groups that never drew names and have not been used for more than 30 days may be deleted.",
        'You can remove your wishes and your questions from your link. The organizer can remove participants and delete draws from their panel. To delete a whole group, write to us.',
        'Google Analytics keeps the data tied to your device for up to 14 months after your last visit. The totals in its reports, which do not identify anyone, are kept.'
      ]
    },
    {
      titulo: 'Your rights',
      texto: [
        'You can ask for a copy of your data, and ask us to correct it, delete it or stop using it. Write to the email address below. Since there are no accounts, we will ask for something that shows the data is yours, such as your link.',
        "You can also complain to your country's data protection authority."
      ]
    },
    {
      titulo: 'Changes',
      texto: ['If any of this changes, we will update this page and its date.']
    }
  ],
  responsable: 'Data controller:',
  contacto: 'Contact:'
};
