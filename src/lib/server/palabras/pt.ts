// Palabras en portugués (de Brasil, revisando que tampoco incomoden en Portugal). Mismas reglas que
// es.ts; solo palabras que de verdad se escriben sin acentos, ã ni ç (por eso no están céu, coração,
// abraço...). Fuera por doble sentido o jerga: coco, gozo, gostoso, rosca, rola, pomba, pinto, peru,
// veado, concha, broche, flauta, fruta, semente, mico, pamonha...
// COMUNIDAD es la traducción de las que se pidieron en español: trae algunas más largas y, como
// allá (pais, tradicion), van sin su acento: saude, pais, tradicao, galaxia. Ahí, 'conforto' por
// bienestar, porque bem-estar lleva guion y partiría el link.

const CIELO_Y_NATURALEZA = [
  'sol', 'lua', 'luz', 'nuvem', 'astro', 'cometa', 'aurora', 'alba', 'brisa', 'neve', 'estrela',
  'mar', 'onda', 'ilha', 'praia', 'lago', 'lagoa', 'costa', 'areia', 'duna', 'monte', 'serra',
  'vale', 'prado', 'campo', 'bosque', 'selva', 'cume', 'cascata', 'fonte', 'coral', 'aroma',
  'trilha', 'pomar', 'jardim', 'colina', 'vento', 'cosmos', 'planeta', 'saturno', 'eclipse',
  'farol', 'rio', 'riacho', 'mata', 'inverno', 'outono', 'mundo', 'orvalho', 'raio', 'golfo',
  'porto', 'recife', 'enseada', 'vereda', 'maresia', 'garoa', 'chuva', 'norte', 'luar', 'noite'
];

const PLANTAS = [
  'flor', 'rosa', 'violeta', 'cravo', 'papoula', 'jacinto', 'nardo', 'louro', 'cedro', 'palma',
  'abeto', 'trigo', 'espiga', 'broto', 'folha', 'ramo', 'menta', 'alecrim', 'tomilho', 'lavanda',
  'canela', 'tulipa', 'jasmim', 'hibisco', 'azaleia', 'videira', 'roseira', 'bambu', 'musgo',
  'trevo', 'cacto', 'aveia', 'milho', 'salsa', 'anis', 'vergel', 'buriti', 'mimosa', 'junco',
  'linho'
];

const ANIMALES = [
  'gato', 'gatinho', 'ursinho', 'panda', 'coala', 'coelho', 'esquilo', 'gaivota', 'cervo',
  'tigre', 'girafa', 'zebra', 'lontra', 'abelha', 'grilo', 'caracol', 'potro', 'corcel', 'cisne',
  'alce', 'lhama', 'alpaca', 'lince', 'puma', 'jaguar', 'castor', 'quetzal', 'gazela', 'bisonte',
  'foca', 'baleia', 'pinguim', 'raposa', 'coruja', 'tucano', 'arara', 'tatu', 'cavalo', 'formiga',
  'lobo', 'urso', 'hamster', 'marmota', 'lebre', 'cegonha', 'pardal', 'quati', 'rena', 'melro',
  'colibri', 'narval', 'boto'
];

const COMIDA = [
  'mel', 'bolo', 'doce', 'cacau', 'manga', 'morango', 'cereja', 'laranja', 'uva', 'pera', 'noz',
  'sorvete', 'crepe', 'figo', 'amora', 'goiaba', 'lima', 'torta', 'tapioca', 'pudim', 'cocada',
  'canjica', 'pipoca', 'suco', 'geleia', 'compota', 'waffle', 'caju', 'acerola', 'pitanga',
  'kiwi', 'abacate', 'abacaxi', 'ameixa', 'cookie', 'bombom', 'trufa', 'quindim', 'queijo',
  'cereal', 'iogurte', 'mousse', 'suspiro', 'nata', 'quitute', 'mingau', 'damasco', 'cuscuz'
];

const FIESTA_Y_CARINO = [
  'festa', 'sino', 'vela', 'brilho', 'confete', 'sorriso', 'riso', 'amigo', 'amiga', 'lar',
  'ninho', 'ternura', 'amor', 'paz', 'calma', 'sorte', 'bondade', 'magia', 'desejo', 'encanto',
  'tesouro', 'joia', 'ouro', 'prata', 'cristal', 'gema', 'jade', 'brinde', 'detalhe', 'carta',
  'postal', 'recado', 'feira', 'jogo', 'pipa', 'bolha', 'talento', 'virtude', 'valor', 'honra',
  'triunfo', 'medalha', 'coroa', 'aplauso', 'mimo', 'afeto', 'amizade', 'milagre', 'favor',
  'abrigo', 'calor', 'manta', 'rede', 'enfeite', 'cofre', 'veleiro', 'foguete', 'barco', 'viagem',
  'livro', 'fita', 'leque', 'pijama', 'cesta', 'alegria', 'carinho', 'futuro', 'circo', 'parque',
  'castelo', 'casa', 'cabana', 'janela', 'ponte', 'trem', 'bonde', 'patins', 'mochila', 'mapa',
  'luva', 'gorro', 'casaco', 'colcha', 'tapete', 'caneca', 'bule', 'selo', 'moeda', 'caderno',
  'peteca', 'ciranda', 'gincana', 'desfile', 'gala', 'torneio', 'recorde', 'energia', 'coragem',
  'sucesso', 'fortuna', 'riqueza', 'nobreza', 'beleza', 'firmeza', 'certeza', 'clareza', 'leveza',
  'euforia', 'folia', 'sossego', 'turma', 'equipe', 'apoio', 'ajuda', 'sonho', 'ideia', 'segredo',
  'anjo', 'duende', 'saudade'
];

const MUSICA_Y_ARTE = [
  'canto', 'ritmo', 'baile', 'piano', 'tambor', 'harpa', 'marimba', 'maraca', 'poema', 'verso',
  'rima', 'conto', 'lenda', 'coro', 'eco', 'nota', 'bolero', 'valsa', 'tango', 'rumba', 'samba',
  'frevo', 'cor', 'pincel', 'tela', 'arte', 'viola', 'violino', 'cavaco', 'gaita', 'bossa',
  'fado', 'melodia', 'soneto', 'desenho', 'mosaico', 'teatro', 'cinema', 'novela', 'romance',
  'papel', 'tinta', 'origami', 'gravura', 'estampa', 'retrato', 'banda', 'sonata', 'dueto',
  'palco', 'plateia', 'prosa', 'cordel', 'jazz'
];

const CUALIDADES = [
  'feliz', 'alegre', 'suave', 'terno', 'bonito', 'lindo', 'belo', 'nobre', 'forte', 'livre',
  'grande', 'genial', 'sereno', 'veloz', 'astuto', 'esperto', 'audaz', 'firme', 'leal', 'fiel',
  'gentil', 'cordial', 'jovial', 'vivaz', 'sutil', 'claro', 'limpo', 'fresco', 'ligeiro', 'novo',
  'sincero', 'honesto', 'fino', 'festivo', 'animado', 'ativo', 'curioso', 'divino', 'valioso',
  'ameno', 'grato', 'humilde', 'heroico', 'magno', 'eterno', 'vital', 'sonoro', 'galante',
  'querido', 'amado', 'adorado', 'sublime', 'ideal', 'solar', 'lunar', 'estelar', 'floral',
  'nevado', 'atento', 'educado', 'pontual', 'unido', 'digno', 'justo', 'honrado', 'sensato',
  'sagaz', 'bacana', 'legal', 'ousado', 'valente', 'calmo', 'meigo', 'risonho', 'pleno', 'sadio',
  'natural', 'polar', 'raro', 'seleto', 'moderno', 'caseiro', 'florido', 'sortudo', 'zeloso',
  'modesto', 'real', 'bondoso', 'amoroso', 'bom', 'capaz'
];

const COLORES = [
  'azul', 'verde', 'dourado', 'rosado', 'celeste', 'marfim', 'magenta', 'roxo', 'anil', 'bege',
  'rubi', 'safira', 'carmim', 'bronze', 'cobre', 'amarelo'
];

const COMUNIDAD = [
  'conforto', 'saude', 'soberania', 'vila', 'progresso', 'compartilhar', 'tartaruga', 'axolote',
  'pais', 'tradicao', 'fraternidade', 'universo', 'galaxia'
];

export const PALABRAS: readonly string[] = [
  ...CIELO_Y_NATURALEZA,
  ...PLANTAS,
  ...ANIMALES,
  ...COMIDA,
  ...FIESTA_Y_CARINO,
  ...MUSICA_Y_ARTE,
  ...CUALIDADES,
  ...COLORES,
  ...COMUNIDAD
];
