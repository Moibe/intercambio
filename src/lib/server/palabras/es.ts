// Palabras para los links (sol-abrazo-canela). Reglas de la lista:
// - positivas o al menos agradables;
// - de 3 a 7 letras, solo a-z: sin acentos ni ñ, para que se escriban igual en cualquier
//   teclado y el link no se llene de %C3%B1. En COMUNIDAD hay más largas (hasta 11), pedidas
//   aparte: con ellas, las tres palabras de un link pueden sumar 31 letras y guiones;
// - fuera las que en algún país hispano son groseras, insultos o jerga incómoda
//   (por eso no están papaya, concha, venado, camello, perico, flauta, meta, recto...).
// Se revisa con un script que no haya repetidas ni caracteres fuera de a-z.

const CIELO_Y_NATURALEZA = [
  'sol', 'luna', 'luz', 'cielo', 'nube', 'astro', 'cometa', 'aurora', 'alba', 'brisa',
  'nieve', 'lucero', 'estela', 'mar', 'ola', 'isla', 'playa', 'lago', 'laguna', 'costa',
  'arena', 'duna', 'monte', 'cerro', 'valle', 'prado', 'campo', 'bosque', 'selva', 'oasis',
  'cumbre', 'cascada', 'fuente', 'perla', 'coral', 'aroma', 'paisaje', 'sendero', 'vereda',
  'huerto', 'vergel', 'pradera', 'colina', 'viento', 'verano', 'cosmos', 'planeta', 'galaxia',
  'saturno', 'venus', 'eclipse', 'faro'
];

const PLANTAS = [
  'flor', 'rosa', 'lirio', 'dalia', 'violeta', 'lila', 'azucena', 'girasol', 'clavel',
  'amapola', 'jacinto', 'nardo', 'azahar', 'acacia', 'ceiba', 'laurel', 'olivo', 'pino',
  'cedro', 'roble', 'palma', 'sauce', 'acebo', 'abeto', 'naranjo', 'cerezo', 'ciruelo',
  'manzano', 'parra', 'helecho', 'trigo', 'espiga', 'semilla', 'brote', 'hoja', 'ramo',
  'menta', 'romero', 'tomillo', 'salvia', 'lavanda', 'canela'
];

const ANIMALES = [
  'gato', 'gatito', 'osito', 'panda', 'koala', 'conejo', 'ardilla', 'tortuga', 'gaviota',
  'paloma', 'ciervo', 'tigre', 'jirafa', 'cebra', 'nutria', 'abeja', 'grillo', 'caracol',
  'potro', 'corcel', 'poni', 'cisne', 'garza', 'alce', 'llama', 'alpaca', 'pollito', 'lince',
  'puma', 'jaguar', 'canario', 'loro', 'castor', 'erizo', 'kiwi', 'quetzal', 'ajolote',
  'mapache', 'alondra', 'mirlo', 'cordero', 'gacela', 'bisonte'
];

const COMIDA = [
  'miel', 'pan', 'pastel', 'galleta', 'dulce', 'cacao', 'mango', 'fresa', 'cereza', 'naranja',
  'uva', 'pera', 'manzana', 'coco', 'nuez', 'flan', 'helado', 'crepa', 'tamal', 'elote',
  'nopal', 'durazno', 'ciruela', 'higo', 'mora', 'guayaba', 'lima', 'toronja', 'granada',
  'avena', 'tarta', 'rosca', 'ponche', 'atole', 'jamaica', 'natilla', 'paleta', 'mamey',
  'zapote', 'pitaya', 'dona', 'banana'
];

const FIESTA_Y_CARINO = [
  'regalo', 'fiesta', 'abrazo', 'posada', 'campana', 'vela', 'farol', 'lazo', 'brillo',
  'chispa', 'confeti', 'globo', 'sonrisa', 'risa', 'beso', 'amigo', 'amiga', 'familia',
  'hogar', 'nido', 'ternura', 'amor', 'gozo', 'paz', 'calma', 'dicha', 'suerte', 'gloria',
  'bondad', 'magia', 'deseo', 'encanto', 'tesoro', 'joya', 'oro', 'plata', 'cristal', 'gema',
  'jade', 'festejo', 'brindis', 'detalle', 'carta', 'postal', 'mensaje', 'saludo', 'feria',
  'kermes', 'juego', 'juguete', 'trompo', 'yoyo', 'canica', 'burbuja', 'gracia', 'carisma',
  'talento', 'ingenio', 'virtud', 'valor', 'honor', 'logro', 'triunfo', 'premio', 'medalla',
  'trofeo', 'corona', 'aplauso', 'alivio', 'mimo', 'afecto', 'aprecio', 'amistad', 'milagro',
  'favor', 'gracias', 'refugio', 'calor', 'abrigo', 'cobija', 'cuna', 'hamaca', 'adorno',
  'cofre', 'velero', 'cohete', 'barco', 'viaje', 'libro', 'cinta', 'abanico', 'bufanda',
  'pijama', 'canasta'
];

const MUSICA_Y_ARTE = [
  'canto', 'ritmo', 'baile', 'danza', 'piano', 'tambor', 'arpa', 'marimba', 'sonaja', 'maraca',
  'poema', 'verso', 'rima', 'cuento', 'leyenda', 'charla', 'coro', 'eco', 'nota', 'bolero',
  'vals', 'tango', 'rumba', 'cumbia', 'color', 'pincel', 'lienzo', 'arte'
];

const CUALIDADES = [
  'feliz', 'alegre', 'suave', 'tierno', 'bonito', 'lindo', 'bello', 'noble', 'sabio', 'amable',
  'fuerte', 'libre', 'grande', 'genial', 'sereno', 'veloz', 'astuto', 'listo', 'audaz',
  'firme', 'leal', 'fiel', 'gentil', 'cordial', 'jovial', 'vivaz', 'sutil', 'claro', 'limpio',
  'fresco', 'ligero', 'nuevo', 'sincero', 'honesto', 'puro', 'sano', 'pleno', 'fino',
  'festivo', 'animado', 'activo', 'curioso', 'divino', 'bueno', 'valioso', 'hermoso', 'ameno',
  'grato', 'humilde', 'heroico', 'magno', 'regio', 'eterno', 'vital', 'sonoro', 'galante',
  'querido', 'amado', 'adorado', 'sublime', 'ideal', 'solar', 'lunar', 'estelar', 'floral',
  'frutal', 'nevado', 'soleado', 'atento', 'educado', 'puntual', 'abierto', 'cercano', 'unido',
  'digno', 'justo', 'honrado', 'sensato', 'sagaz'
];

const COLORES = ['azul', 'verde', 'rojo', 'dorado', 'rosado', 'celeste', 'marfil', 'magenta'];

const COMUNIDAD = [
  'bienestar', 'salud', 'soberania', 'pueblo', 'progreso', 'compartir', 'pais', 'tradicion',
  'fraternidad', 'universo'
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
