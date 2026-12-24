import type { Textos } from './es';

// Portugués de Brasil ("você", "amigo secreto"), que también se entiende en Portugal.
export const pt: Textos = {
  locale: 'pt-BR',
  ogLocale: 'pt_BR',
  marca: 'Intercambio',
  regalo: 'Presente',

  fechas: {
    dias: [
      'domingo', 'segunda-feira', 'terça-feira', 'quarta-feira',
      'quinta-feira', 'sexta-feira', 'sábado'
    ],
    diasCortos: ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'],
    meses: [
      'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
      'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
    ],
    semanaDesde: 0,
    larga: (dia, d, mes, a) => `${dia}, ${d} de ${mes} de ${a}`,
    hoy: 'é hoje!',
    manana: 'é amanhã!',
    faltan: (n) => `faltam ${n} dias`
  },
  dinero: { miles: '.', formato: (cifra, moneda) => `${moneda} ${cifra}` },

  nav: { inicio: 'Início', como: 'Como funciona', irInicio: 'Intercambio, início', idioma: 'Idioma' },
  pie: 'Troca de presentes · para a família, o trabalho e os amigos',

  seo: {
    inicioTitulo: 'Amigo secreto online · família, trabalho e amigos',
    inicioDescripcion:
      'Organize grátis seu amigo secreto ou troca de presentes: sorteio online, restrições e um link para cada pessoa. Com lista de desejos e sem criar conta.',
    comoTitulo: 'Como funciona · Intercambio',
    comoDescripcion:
      'Crie o grupo, adicione os participantes, sorteie e envie os links. Um amigo secreto em quatro passos, sem contas nem senhas.',
    personalDescripcion: 'Abra seu link para ver quem você tirou no amigo secreto.',
    panelDescripcion: 'Painel de organização do amigo secreto.',
    imagenAlt: 'Um presente com laço amarelo e o texto: Organize seu amigo secreto'
  },

  inicio: {
    titulo: 'Organize seu amigo secreto!',
    lema: 'Com a família, no trabalho ou com a turma de amigos.',
    beneficios: [
      'Cada pessoa recebe seu próprio link: sem contas nem senhas.',
      'Restrições para você não tirar seu par, quem mora com você ou quem você decidir.',
      'Ninguém repete quem tirou da última vez.',
      'Data, orçamento e lista de desejos à vista de todo mundo.',
      'Perguntas anônimas para quem você tirou, para acertar no presente.'
    ],
    crea: 'Crie seu grupo',
    nombreGrupo: 'Nome do grupo',
    tuNombre: 'Seu nome',
    nota: 'Você organiza e também participa do sorteio.',
    comenzar: 'Começar',
    como: 'Como funciona?',
    pasos: [
      ['Crie o grupo e adicione todo mundo', 'Você organiza e recebe um link para voltar ao seu painel.'],
      [
        'Defina as restrições',
        'Casais, irmãos, colegas do mesmo setor: quem não deve presentear alguém não vai tirar essa pessoa.'
      ],
      ['Sorteie e envie os links', 'Cada pessoa abre seu link e descobre quem tirou.']
    ],
    detalles: 'Ver todos os detalhes',
    regreso:
      'Já tem um grupo? Entre com seu link de organização. Se você participa, use o link pessoal que recebeu.'
  },

  como: {
    titulo: 'Como funciona?',
    sub: 'Quatro passos, sem contas nem senhas. Serve para a família, o escritório ou os amigos.',
    pasos: [
      [
        'Quem organiza cria o grupo',
        'Basta informar o nome do grupo e o seu. Você recebe um **link de organização** que deve guardar: é a única forma de voltar ao painel. Nele você pode definir a **data da troca e o orçamento**, que todo mundo verá no próprio link.'
      ],
      [
        'Adicione os participantes e as restrições',
        'Cada pessoa adicionada recebe seu **link pessoal**. As restrições definem quem não pode presentear quem, em um sentido ou nos dois.'
      ],
      [
        'Sorteie e distribua os links',
        'O sorteio respeita as restrições e, se o grupo já fez uma troca antes, **evita que você tire a mesma pessoa da última vez**.'
      ],
      [
        'Cada pessoa descobre quem tirou',
        'Ao abrir o link, cada pessoa vê quem tirou e a **lista de desejos** dela. Todo mundo preenche a sua para ajudar, e pode fazer **perguntas anônimas** a quem tirou ("qual é o seu tamanho?") sem que a pessoa saiba quem pergunta. Quem organiza sabe quem já abriu, mas não quem cada um tirou.'
      ]
    ],
    crear: 'Criar um grupo'
  },

  error: {
    t404: 'Não encontramos essa página',
    t429: 'Espere um momento',
    otro: 'Algo deu errado',
    revisa: 'Verifique se o endereço está escrito corretamente.',
    intenta: 'Tente de novo em alguns minutos.',
    inicio: 'Ir para o início',
    bloqueado:
      'Houve tentativas demais com links que não existem a partir da sua conexão. Espere uma hora e abra seu link de novo.',
    linkNoExiste: 'Esse link não existe ou já foi substituído. Peça um novo a quem organiza.',
    adminNoExiste: 'Esse link de organização não existe.'
  },

  comun: {
    quitar: 'Remover',
    agregar: 'Adicionar',
    guardar: 'Salvar',
    guardado: 'Salvo!',
    copiado: 'Copiado!',
    cancelar: 'Cancelar',
    seguro: 'Tem certeza?',
    continuar: 'Sim, continuar',
    porRegalo: 'por presente',
    fechaIntercambio: 'Data da troca'
  },

  cookies: {
    titulo: 'Sua privacidade e os cookies',
    texto:
      'Com a sua permissão, o Google usa cookies e dados da sua visita para medir como esta página é usada e se nossos anúncios funcionam. Se você aceitar a publicidade, também os usa para personalizar anúncios. Você pode mudar isso quando quiser, no rodapé da página. **Nos links pessoais e no painel de organização não há nada disso.**',
    google: 'Como o Google usa seus dados',
    politica: 'Política de privacidade',
    aceptar: 'Aceitar tudo',
    rechazar: 'Rejeitar tudo',
    configurar: 'Configurar',
    guardar: 'Salvar minha escolha',
    cerrar: 'Fechar',
    preferencias: 'Preferências de cookies',
    siempre: 'Sempre ativos',
    necesarias: ['Necessários', 'Lembram seu idioma e o que você escolher aqui. Não podem ser desativados.'],
    analitica: [
      'Análise',
      'Google Analytics: quais páginas são abertas, de qual país e com qual aparelho, e se um grupo foi criado (sem nomes).'
    ],
    publicidad: [
      'Publicidade',
      'Google Ads: se você chegou por um anúncio e se depois criou um grupo. O Google pode usar isso para personalizar os anúncios que você vê.'
    ]
  },

  calendario: {
    elige: 'Escolha uma data',
    elegir: 'Escolher data',
    anterior: 'Mês anterior',
    siguiente: 'Próximo mês',
    hoy: 'Hoje',
    quitar: 'Remover data'
  },

  servidor: {
    faltaGrupo: 'Dê um nome ao grupo.',
    faltaTuNombre: 'Diga seu nome.',
    muchosGrupos:
      'Muitos grupos foram criados a partir da sua conexão em pouco tempo. Espere um pouco e tente de novo.',
    faltaNombre: 'Escreva um nome.',
    muchosParticipantes: (n) => `O grupo já tem ${n} participantes, que é o máximo.`,
    dosDistintas: 'Escolha duas pessoas diferentes.',
    miembroInvalido: 'Participante inválido.',
    faltaSorteo: (a) => `Dê um nome ao sorteio (ex.: Natal ${a}).`,
    faltaNombreSorteo: 'Escreva o nome do sorteio.',
    muchosSorteos: (n) => `O grupo já tem ${n} sorteios guardados. Exclua algum do histórico para fazer outro.`,
    nadaQueRehacer: 'Ainda não há um sorteio para refazer.',
    pocos: 'São necessários pelo menos 2 participantes.',
    imposible: 'As restrições tornam o sorteio impossível. Remova alguma ou adicione participantes.',
    fechaInvalida: 'Essa data não é válida.',
    presupuestoNumeros: 'Escreva o orçamento só com números, por exemplo 50.',
    presupuestoRaro: 'Esse orçamento não parece correto.',
    faltaDeseo: 'Escreva o que você gostaria de ganhar.',
    linkInvalido: 'Esse link não parece válido. Confira ou deixe vazio.',
    muchosDeseos: (n) => `Sua lista já tem ${n} desejos. Remova algum para adicionar outro.`,
    primeroDestapa: 'Primeiro descubra quem você tirou.',
    faltaPregunta: 'Escreva sua pergunta.',
    muchasPreguntas: (n) => `Você já fez ${n} perguntas. Remova alguma para fazer outra.`,
    preguntaNoExiste: 'Essa pergunta não existe mais.',
    preguntaNoExisteSorteo: 'Essa pergunta não existe mais (talvez o sorteio tenha sido refeito).'
  },

  panel: {
    tituloPestana: (grupo) => `${grupo} · organização`,
    etiqueta: 'Painel de organização',
    cambiarNombre: 'Alterar o nome do grupo',
    cambiarNombreDe: (nombre) => `Alterar o nome de ${nombre}`,
    tuLink: 'Seu link de organização',
    guardalo: 'Guarde bem: é sua única forma de voltar a este painel.',
    copiarAdmin: 'Copiar link de organização',

    incompleto: (sorteo) => `O sorteio "${sorteo}" ficou incompleto.`,
    sinAQuien: (nombres, n) =>
      `${nombres} não ${n === 1 ? 'tem' : 'têm'} quem presentear porque a lista de participantes mudou depois do sorteio. Sorteie de novo para que todo mundo tire alguém.`,
    sorteoHecho: (sorteo, fecha, reciente) =>
      `${reciente ? 'Sorteio feito!' : 'Sorteio realizado:'} "${sorteo}", em ${fecha}.`,
    todosVieron: 'Todo mundo já viu quem tirou.',
    algunosVieron: (n, total) =>
      `${n} de ${total} já ${n === 1 ? 'viu' : 'viram'} o resultado. Envie o link de cada pessoa.`,
    conRepeticion:
      'Com essas restrições não foi possível evitar que alguém repetisse quem tirou da última vez.',

    detalles: 'Data e orçamento',
    asiLoVen: 'É assim que todo mundo vê no próprio link:',
    opcionales: 'Opcionais. Todo mundo verá no próprio link, e você pode mudar quando quiser.',
    presupuesto: 'Orçamento por presente',
    moneda: 'Moeda',
    ejemploPresupuesto: '50',

    participantes: 'Participantes',
    nombreParticipante: 'Nome de quem participa',
    nombre: 'Nome',
    nadie: 'Ainda não há ninguém.',
    paraQueLinks: 'Cada participante tem seu próprio link: envie só para essa pessoa. É lá que ela vê quem vai presentear.',
    luegoSorteo:
      'Quando houver pelo menos 2 participantes, as restrições e o sorteio vão aparecer aqui embaixo.',
    yaVio: 'já viu o resultado',
    noAbre: 'ainda não abriu',
    deseos: (n) => `${n} ${n === 1 ? 'desejo' : 'desejos'}`,
    copiarLink: 'Copiar link',
    nuevoLink: 'Novo link',

    exclusiones: 'Restrições',
    exclusionesQue: 'Quem NÃO pode presentear quem: casais, irmãos, colegas do mesmo setor etc.',
    quien: 'Quem',
    quienOpcion: 'Quem…',
    aQuien: 'A quem',
    aQuienOpcion: '…a quem',
    noRegala: 'não presenteia',
    ambos: 'Nos dois sentidos',
    agregarExclusion: 'Adicionar restrição',
    yaSorteaste:
      'Você já sorteou: se mudar as restrições, sorteie de novo (em "Sorteio", abaixo) para que sejam aplicadas.',
    sinExclusiones: 'Sem restrições: qualquer pessoa pode tirar qualquer outra.',

    sorteo: 'Sorteio',
    nombreSorteo: 'Nome do sorteio',
    cambiarNombreSorteo: 'Alterar o nome do sorteio',
    faltaNombreArriba: 'Falta o nome do sorteio: coloque lá em cima, abaixo do nome do grupo.',
    ejemploSorteo: (a) => `Natal ${a}`,
    sortear: 'Sortear',
    faltanPersonas: 'Adicione pelo menos 2 pessoas para poder sortear.',
    cuandoEsten:
      'Quando todo mundo e as restrições estiverem prontos, sorteie. Depois envie o link de cada pessoa.',
    vigenteDel: (sorteo, fecha) => `Atual: **${sorteo}**, de ${fecha}.`,
    tuParticipas:
      'Você também participa, por isso não mostramos aqui quem tirou quem. Abra seu próprio link pessoal, como todo mundo.',
    volverASortearEste: (sorteo) => `Sortear "${sorteo}" de novo`,
    volverASortear: 'Sortear de novo',
    volverQue:
      'Se as restrições mudaram ou algo deu errado. Substitui este sorteio: cada um pode tirar outra pessoa, mesmo que já tenha visto o resultado.',
    empezarOtro: 'Começar outra troca',
    volverOEmpezar: 'Sortear de novo ou começar outra troca',
    empezarQue: (sorteo) =>
      `Para a próxima, por exemplo a do ano que vem. "${sorteo}" fica no histórico e ninguém vai repetir quem tirou nele. Lembre de atualizar a data e o orçamento.`,
    ocultar: 'Ocultar',

    historial: 'Histórico',
    vigente: 'atual',
    repeticiones: 'com repetições',
    borrar: 'Excluir',

    quitarTitulo: (nombre) => `Remover ${nombre}?`,
    quitarConSorteo:
      'O link dessa pessoa vai parar de funcionar e o sorteio atual ficará incompleto: será preciso sortear de novo.',
    quitarSinSorteo: 'O link dessa pessoa vai parar de funcionar.',
    quitarSi: 'Sim, remover',
    regenerarTitulo: (nombre) => `Novo link para ${nombre}?`,
    regenerarQue: 'O link anterior vai parar de funcionar. Você terá que enviar o novo.',
    regenerarSi: 'Sim, gerar outro',
    rehacerTitulo: (sorteo) => `Sortear "${sorteo}" de novo?`,
    rehacerQue: 'O sorteio atual é substituído e cada um pode tirar outra pessoa.',
    rehacerVieron: (n) =>
      n === 1
        ? 'A pessoa que já viu o resultado terá que abrir o link de novo.'
        : `As ${n} pessoas que já viram o resultado terão que abrir o link de novo.`,
    rehacerEvita: (sorteo) => `Continuamos evitando repetir quem cada um tirou em "${sorteo}".`,
    rehacerSi: 'Sim, sortear de novo',
    borrarTitulo: (sorteo) => `Excluir "${sorteo}"?`,
    borrarQue:
      'Os resultados serão perdidos. Se era o mais recente, o próximo sorteio evitará repetir o anterior a este.',
    borrarSi: 'Sim, excluir'
  },

  personal: {
    hola: (nombre) => `Olá, ${nombre}`,
    sub: 'Este é seu link pessoal para a troca de presentes. Não compartilhe.',
    presupuesto: 'Orçamento',
    sinSorteo: 'Ainda não houve sorteio',
    sinSorteoQue:
      'Quem organiza ainda não sorteou. Guarde este link: quando estiver pronto, aqui você verá quem tirou.',
    llegoTarde:
      'Você entrou no grupo depois do sorteio, por isso ainda não tirou ninguém. Peça a quem organiza para sortear de novo.',
    teToca: 'Você tirou',
    secreto: 'Shhh… é segredo. 🤫',
    listo: 'Seu presente está pronto. Abra quando ninguém estiver olhando sua tela.',
    ver: 'Ver quem eu tirei',

    verLink: 'Ver link',
    notaAmazon:
      'A Amazon pediu para você entrar na conta e deixou você na página inicial? Clique de novo em "Ver link" e agora o produto vai abrir.',

    preguntasParaMi: 'Perguntas de quem tirou você',
    sinResponder: (n) => `${n} sem resposta`,
    preguntasQue:
      'Quem tirou você quer acertar no presente. Você não vai saber quem é, e só essa pessoa verá suas respostas.',
    tuRespuesta: 'Sua resposta',
    respuestaA: (pregunta) => `Resposta a: ${pregunta}`,
    responder: 'Responder',
    cambiar: 'Alterar',
    listoCorto: 'Pronto!',

    leGustaria: (nombre) => `O que ${nombre} gostaria de ganhar`,
    sinDeseos: 'Ainda não há nada na lista de desejos. Abra seu link de novo mais tarde.',

    preguntale: (nombre) => `Pergunte a ${nombre}`,
    preguntaleQue: (nombre) =>
      `Está em dúvida sobre o presente? Pergunte aqui: ${nombre} não vai saber que é você.`,
    sugerencias: [
      'Que tamanho de roupa você usa?',
      'De que cores você gosta?',
      'O que você gosta de fazer no tempo livre?',
      'Tem algo que você definitivamente não quer?'
    ],
    escribePregunta: 'Escreva sua pergunta…',
    pregunta: 'Pergunta',
    preguntar: 'Perguntar',
    noResponde: 'Ainda não respondeu',

    miLista: 'Minha lista de desejos',
    miListaQue:
      'Ajude quem tirou você: anote ideias do que gostaria de ganhar. Só essa pessoa vê sua lista.',
    ejemploDeseo: 'Um livro, meias divertidas…',
    deseo: 'Desejo',
    link: 'Link (opcional)',
    participan: 'Quem participa'
  }
};
