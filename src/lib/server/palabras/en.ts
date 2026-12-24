// Palabras en inglés. Mismas reglas que es.ts. Fuera por doble sentido o jerga: cherry, peach,
// melon, nut, beaver, raccoon, bunny, swallow, cream, muffin, toy, seed, horn, kiss, wood...
// COMUNIDAD es la traducción de las que se pidieron en español, por eso trae algunas más largas.
// Ahí, 'wellness' y no wellbeing, que muchos escriben con guion; 'village' por pueblo, porque
// people junto a un color puede sonar mal; 'fellowship' y no fraternity, que en EE. UU. es otra cosa.

const CIELO_Y_NATURALEZA = [
  'sun', 'moon', 'light', 'sky', 'cloud', 'star', 'comet', 'aurora', 'dawn', 'breeze', 'snow',
  'sunrise', 'sunset', 'sea', 'wave', 'island', 'beach', 'lake', 'lagoon', 'coast', 'sand',
  'dune', 'hill', 'valley', 'meadow', 'field', 'forest', 'jungle', 'oasis', 'summit', 'cascade',
  'spring', 'pearl', 'coral', 'scent', 'scenery', 'path', 'trail', 'orchard', 'garden', 'prairie',
  'river', 'summer', 'cosmos', 'planet', 'galaxy', 'saturn', 'venus', 'eclipse', 'beacon',
  'rainbow', 'sunbeam', 'winter', 'autumn', 'canyon', 'harbor', 'creek', 'pond'
];

const PLANTAS = [
  'flower', 'rose', 'lily', 'dahlia', 'violet', 'lilac', 'tulip', 'daisy', 'poppy', 'orchid',
  'jasmine', 'iris', 'acacia', 'laurel', 'olive', 'pine', 'cedar', 'oak', 'palm', 'willow',
  'holly', 'fir', 'maple', 'birch', 'elm', 'clover', 'fern', 'wheat', 'sprout', 'leaf', 'bouquet',
  'mint', 'thyme', 'sage', 'vanilla', 'lotus', 'peony', 'aspen', 'ivy', 'basil', 'petal', 'moss',
  'heather', 'bamboo'
];

const ANIMALES = [
  'kitten', 'puppy', 'panda', 'koala', 'rabbit', 'turtle', 'seagull', 'dove', 'deer', 'tiger',
  'giraffe', 'zebra', 'otter', 'bee', 'cricket', 'pony', 'foal', 'swan', 'heron', 'moose',
  'llama', 'alpaca', 'duck', 'lynx', 'puma', 'jaguar', 'canary', 'parrot', 'kiwi', 'quetzal',
  'lark', 'lamb', 'gazelle', 'bison', 'dolphin', 'penguin', 'robin', 'sparrow', 'owl', 'fox',
  'hamster', 'badger', 'falcon', 'eagle', 'seal', 'firefly', 'ladybug', 'lion', 'toucan'
];

const COMIDA = [
  'honey', 'bread', 'cake', 'cookie', 'candy', 'cocoa', 'mango', 'berry', 'orange', 'grape',
  'pear', 'apple', 'almond', 'waffle', 'pancake', 'lemon', 'lime', 'fig', 'oat', 'toffee',
  'caramel', 'pudding', 'cupcake', 'biscuit', 'ginger', 'pretzel', 'popcorn', 'pumpkin',
  'apricot', 'toast', 'syrup', 'nougat', 'sorbet', 'praline', 'truffle', 'granola', 'cider',
  'scone', 'cashew', 'walnut', 'nutmeg', 'raisin'
];

const FIESTA_Y_CARINO = [
  'gift', 'party', 'hug', 'bell', 'candle', 'lantern', 'ribbon', 'sparkle', 'spark', 'balloon',
  'smile', 'laugh', 'giggle', 'friend', 'family', 'home', 'nest', 'joy', 'peace', 'calm', 'bliss',
  'luck', 'glory', 'magic', 'wish', 'charm', 'jewel', 'gold', 'silver', 'crystal', 'gem', 'jade',
  'letter', 'message', 'fair', 'game', 'yoyo', 'marble', 'bubble', 'grace', 'talent', 'genius',
  'virtue', 'courage', 'honor', 'triumph', 'prize', 'medal', 'trophy', 'crown', 'cheer',
  'comfort', 'cuddle', 'care', 'delight', 'miracle', 'favor', 'thanks', 'shelter', 'warmth',
  'blanket', 'cradle', 'hammock', 'garland', 'rocket', 'boat', 'journey', 'book', 'scarf',
  'mitten', 'basket', 'sleigh', 'wreath', 'tinsel', 'bonfire', 'picnic', 'puzzle', 'kite',
  'parade', 'jubilee', 'welcome', 'harmony', 'promise', 'memory', 'wonder', 'dream', 'hope',
  'trust', 'spirit', 'lullaby', 'fortune', 'bounty', 'treat', 'snowman', 'sled', 'cottage',
  'quilt', 'button', 'pillow', 'compass', 'voyage', 'sail', 'anchor', 'stamp', 'castle',
  'holiday', 'angel', 'sweater', 'slipper', 'teapot', 'teacup'
];

const MUSICA_Y_ARTE = [
  'song', 'rhythm', 'dance', 'waltz', 'piano', 'drum', 'harp', 'marimba', 'maraca', 'poem',
  'verse', 'rhyme', 'story', 'legend', 'tale', 'chat', 'choir', 'echo', 'note', 'bolero', 'tango',
  'rumba', 'color', 'brush', 'canvas', 'art', 'melody', 'violin', 'guitar', 'cello', 'banjo',
  'ballad', 'ballet', 'sonnet', 'sketch', 'mosaic', 'concert', 'carol', 'jingle', 'chime',
  'opera', 'theater', 'origami'
];

const CUALIDADES = [
  'happy', 'merry', 'jolly', 'cheery', 'soft', 'pretty', 'lovely', 'noble', 'wise', 'kind',
  'strong', 'free', 'grand', 'great', 'serene', 'swift', 'clever', 'smart', 'bold', 'steady',
  'loyal', 'gentle', 'cordial', 'jovial', 'lively', 'subtle', 'clear', 'tidy', 'fresh', 'nimble',
  'new', 'sincere', 'honest', 'neat', 'fine', 'festive', 'active', 'curious', 'good', 'superb',
  'humble', 'heroic', 'royal', 'eternal', 'vital', 'gallant', 'dear', 'beloved', 'ideal', 'solar',
  'lunar', 'stellar', 'floral', 'snowy', 'sunny', 'polite', 'united', 'worthy', 'brave', 'bright',
  'cozy', 'warm', 'sweet', 'shiny', 'golden', 'radiant', 'amazing', 'awesome', 'playful',
  'hearty', 'patient', 'dreamy', 'magical', 'special', 'upbeat', 'eager', 'nifty', 'dapper',
  'witty', 'modest', 'mellow', 'quiet', 'daring', 'elegant', 'amiable', 'helpful', 'genuine',
  'classic', 'joyful', 'blessed', 'rosy', 'breezy', 'starry', 'crisp', 'zesty', 'snug', 'gleeful',
  'caring', 'polar'
];

const COLORES = [
  'blue', 'green', 'red', 'pink', 'teal', 'ivory', 'magenta', 'indigo', 'amber', 'purple',
  'crimson', 'scarlet', 'azure', 'emerald', 'ruby', 'topaz', 'copper'
];

const COMUNIDAD = [
  'wellness', 'health', 'sovereignty', 'village', 'love', 'progress', 'share', 'axolotl', 'country',
  'tradition', 'fellowship', 'universe'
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
