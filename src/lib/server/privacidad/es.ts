// Política de privacidad. Dice lo que de verdad hace el código: si cambia lo que se guarda, quién lo
// ve o qué cookies hay, se corrige aquí y en los otros cuatro idiomas, con su fecha.
// En `texto`, cada cadena es un párrafo y cada arreglo una lista. **así** va en negritas.

export type Politica = {
  titulo: string;
  descripcion: string;
  actualizada: string;
  secciones: { titulo: string; texto: (string | string[])[] }[];
  responsable: string;
  contacto: string;
};

export const es: Politica = {
  titulo: 'Política de privacidad',
  descripcion:
    'Qué guarda Intercambio, quién lo puede ver, qué cookies usa y cómo pedir que se borren tus datos.',
  actualizada: 'Última actualización: 16 de diciembre de 2026',
  secciones: [
    {
      titulo: 'En pocas palabras',
      texto: [
        [
          'Guardamos solo lo que hace falta para el intercambio: nombres y lo que cada quien escribe. No pedimos correo, teléfono ni contraseña.',
          'Los datos de tu grupo no se venden ni se usan para publicidad.',
          'Google solo está en las páginas públicas: el inicio, «Cómo funciona» y esta. En los links personales y en el panel del organizador, nunca.'
        ]
      ]
    },
    {
      titulo: 'Qué guardamos',
      texto: [
        [
          '**Del grupo:** su nombre, la fecha y el presupuesto del intercambio, las exclusiones, el idioma y cuándo se usó por última vez.',
          '**De cada participante:** su nombre, su lista de deseos y las preguntas y respuestas anónimas.',
          '**De cada sorteo:** a quién le regala cada quien y cuándo abrió su resultado.'
        ],
        'Con nombres de pila o apodos es suficiente. Agrega solo a quien quiera participar y no escribas datos delicados. Si participan menores, que una persona adulta se encargue de su link.'
      ]
    },
    {
      titulo: 'Quién lo puede ver',
      texto: [
        'No hay cuentas: quien tiene un link ve lo que ese link muestra. Por eso, manda cada link solo a la persona a la que le toca.',
        [
          '**El link personal** muestra a quién le regalas, su lista de deseos, las preguntas, la fecha, el presupuesto y los nombres de quienes participan.',
          '**El link de organizador** muestra a los participantes y el link de cada quien. No dice a quién le tocó cada quien.',
          '**Quien administra el sitio** puede abrir un grupo para darle mantenimiento o resolver un problema.'
        ],
        'Las preguntas llegan sin el nombre de quien las hace.'
      ]
    },
    {
      titulo: 'Para qué lo usamos',
      texto: [
        [
          '**Los datos del grupo:** para sortear, mostrarle a cada quien lo suyo y evitar que la próxima vez te toque la misma persona. Son necesarios para darte el servicio que pides.',
          '**Tu dirección IP:** para que el sitio funcione y esté protegido. Es nuestro interés legítimo.',
          '**Lo que mide Google:** para saber cómo se usa el sitio y si nuestros anuncios funcionan. Donde la ley lo exige, solo con tu permiso.'
        ]
      ]
    },
    {
      titulo: 'Google Analytics y Google Ads',
      texto: [
        'En las páginas públicas, Google recibe qué páginas abres, tu dirección IP, datos de tu aparato y tu navegador, si llegaste por un anuncio y si creaste un grupo. No recibe el nombre del grupo ni los de los participantes, y tampoco deseos, preguntas o links.',
        'En la Unión Europea, el Reino Unido y Suiza no se carga nada de Google hasta que lo permitas. En los demás países se carga al abrir la página. Distinguimos los países por la zona horaria de tu aparato.',
        'Desde cualquier país puedes cambiarlo en «Preferencias de cookies», al pie de las páginas públicas. Si quitas un permiso, también borramos las cookies de Google que le corresponden.',
        'Si permites solo una de las dos, analítica o publicidad, Google recibe de la otra avisos sin cookies: sabe que hubo una visita, pero no guarda nada en tu aparato para reconocerte la próxima vez.',
        'Si la publicidad está permitida, Google puede usar esos datos para personalizar anuncios. Aquí explica cómo los usa: business.safety.google/privacy'
      ]
    },
    {
      titulo: 'Cookies',
      texto: [
        [
          '**idioma**: recuerda el idioma que usas. Dura un año.',
          '**consentimiento**: recuerda lo que elegiste sobre las cookies. Dura 180 días.',
          '**_ga** y las que empiezan con **_ga_** (Google Analytics): distinguen a un visitante de otro. Duran hasta dos años.',
          'Las que empiezan con **_gcl_** (Google Ads): recuerdan si llegaste por un anuncio. Duran unos 90 días.'
        ],
        'Las dos primeras son nuestras y el sitio las necesita para funcionar. Las de Google solo se crean en las páginas públicas.'
      ]
    },
    {
      titulo: 'Con quién se comparten',
      texto: [
        [
          '**DigitalOcean**, donde están el sitio y su base de datos.',
          '**Google**, como se explica arriba.'
        ],
        'Las dos empresas pueden tratar datos fuera de tu país, por ejemplo en Estados Unidos. Si abres un link de una lista de deseos sales a otro sitio, que tiene sus propias reglas.'
      ]
    },
    {
      titulo: 'Tu dirección IP',
      texto: [
        'Como en cualquier sitio, el servidor anota cada visita (dirección IP, página, hora y navegador). Esos registros se borran a las dos semanas. Además, para frenar a quien intenta adivinar links, recordamos alrededor de una hora desde qué IP se abrieron links que no existen.'
      ]
    },
    {
      titulo: 'Cuánto tiempo se guarda',
      texto: [
        'Del grupo no se borra nada solo: su historial es lo que evita que el siguiente año te toque la misma persona. Los grupos que nunca sortearon y llevan más de 30 días sin usarse se pueden borrar.',
        'Puedes quitar tus deseos y tus preguntas desde tu link. El organizador puede quitar participantes y borrar sorteos desde su panel. Para borrar un grupo completo, escríbenos.',
        'Google Analytics conserva los datos ligados a tu aparato hasta 14 meses después de tu última visita. Los totales de sus informes, que no identifican a nadie, se quedan.'
      ]
    },
    {
      titulo: 'Tus derechos',
      texto: [
        'Puedes pedir una copia de tus datos, y que los corrijamos, los borremos o dejemos de usarlos. Escríbenos al correo de abajo. Como no hay cuentas, te pediremos algo que muestre que los datos son tuyos, por ejemplo tu link.',
        'También puedes presentar una queja ante la autoridad de protección de datos de tu país.'
      ]
    },
    {
      titulo: 'Cambios',
      texto: ['Si algo de esto cambia, actualizaremos esta página y su fecha.']
    }
  ],
  responsable: 'Responsable:',
  contacto: 'Contacto:'
};
