// Palabras en francés. Mismas reglas que es.ts; solo palabras que de verdad se escriben sin acentos
// ni œ (por eso no están étoile, forêt, fête, cœur...). Fuera por doble sentido o insulto: chatte,
// moule, abricot, baiser, biche, dinde, cloche, gland, phoque, faucon, malin, gai, truffe...
// COMUNIDAD es la traducción de las que se pidieron en español: trae algunas más largas y, como
// allá (pais, tradicion), van sin su acento: sante, progres, souverainete, fraternite. Ahí,
// 'harmonie' por bienestar, porque bien-être lleva guion y partiría el link.

const CIELO_Y_NATURALEZA = [
  'soleil', 'lune', 'ciel', 'nuage', 'astre', 'aurore', 'aube', 'brise', 'neige', 'lueur', 'mer',
  'vague', 'plage', 'lac', 'lagune', 'sable', 'dune', 'mont', 'colline', 'vallon', 'champ',
  'jungle', 'oasis', 'sommet', 'cascade', 'source', 'perle', 'corail', 'parfum', 'paysage',
  'sentier', 'chemin', 'verger', 'prairie', 'vent', 'cosmos', 'galaxie', 'phare', 'jardin',
  'rivage', 'horizon', 'automne', 'hiver', 'nature', 'monde', 'torrent', 'falaise', 'baie',
  'crique', 'cime', 'rayon', 'flocon', 'givre', 'bosquet', 'fleuve', 'univers', 'azur', 'matin',
  'minuit', 'lagon', 'volcan', 'glacier'
];

const PLANTAS = [
  'fleur', 'rose', 'lilas', 'dahlia', 'tulipe', 'iris', 'lotus', 'jasmin', 'acacia', 'laurier',
  'olivier', 'sapin', 'palmier', 'saule', 'houx', 'bouleau', 'orme', 'pommier', 'prunier',
  'vigne', 'lierre', 'bambou', 'feuille', 'rameau', 'bouquet', 'menthe', 'romarin', 'thym',
  'sauge', 'lavande', 'basilic', 'vanille', 'safran', 'pivoine', 'myrte', 'mimosa', 'mousse',
  'roseau', 'tilleul', 'platane', 'figuier', 'muguet', 'bleuet', 'muscade', 'avoine', 'glycine',
  'lys', 'persil'
];

const ANIMALES = [
  'chat', 'chaton', 'panda', 'koala', 'lapin', 'tortue', 'mouette', 'colombe', 'cerf', 'tigre',
  'girafe', 'loutre', 'abeille', 'grillon', 'poney', 'poulain', 'cygne', 'alpaga', 'lama', 'lynx',
  'puma', 'jaguar', 'canari', 'kiwi', 'castor', 'merle', 'agneau', 'gazelle', 'bison', 'dauphin',
  'renard', 'hibou', 'faon', 'lion', 'ourson', 'oiseau', 'chamois', 'caribou', 'renne', 'toucan',
  'moineau', 'colibri', 'otarie', 'cigale', 'luciole', 'licorne', 'dragon', 'cheval', 'baleine',
  'narval', 'aigle', 'hamster', 'coucou', 'loup'
];

const COMIDA = [
  'miel', 'pain', 'biscuit', 'cacao', 'mangue', 'fraise', 'cerise', 'orange', 'raisin', 'poire',
  'pomme', 'coco', 'amande', 'glace', 'gaufre', 'brioche', 'tartine', 'figue', 'citron', 'melon',
  'sirop', 'caramel', 'nougat', 'praline', 'sorbet', 'compote', 'sucre', 'galette', 'macaron',
  'cookie', 'cassis', 'ananas', 'papaye', 'olive', 'fondue', 'beurre', 'yaourt', 'dessert',
  'festin', 'potiron', 'litchi', 'pomelo', 'tisane', 'cidre', 'flan', 'datte'
];

const FIESTA_Y_CARINO = [
  'cadeau', 'bougie', 'ruban', 'ballon', 'sourire', 'rire', 'ami', 'amie', 'famille', 'foyer',
  'nid', 'joie', 'paix', 'calme', 'chance', 'gloire', 'magie', 'souhait', 'charme', 'bijou',
  'cristal', 'gemme', 'jade', 'carte', 'lettre', 'message', 'salut', 'jeu', 'jouet', 'yoyo',
  'bille', 'bulle', 'talent', 'vertu', 'valeur', 'honneur', 'prix', 'bravo', 'confort', 'miracle',
  'faveur', 'merci', 'refuge', 'chaleur', 'abri', 'berceau', 'hamac', 'coffre', 'voilier',
  'bateau', 'voyage', 'livre', 'panier', 'pyjama', 'moufle', 'bonnet', 'luge', 'lutin', 'ange',
  'bonheur', 'espoir', 'amour', 'accord', 'pompon', 'partage', 'accueil', 'secret', 'chalet',
  'cabane', 'maison', 'palais', 'moulin', 'puzzle', 'toupie', 'cerceau', 'ancre', 'valise',
  'train', 'navire', 'radeau', 'coussin', 'plaid', 'tapis', 'lampe', 'horloge', 'tasse', 'bouton',
  'timbre', 'collier', 'bague', 'sagesse', 'audace', 'courage', 'fortune', 'gala', 'tombola',
  'record', 'rituel', 'instant', 'balade', 'fanfare', 'santon'
];

const MUSICA_Y_ARTE = [
  'chant', 'rythme', 'danse', 'valse', 'piano', 'tambour', 'harpe', 'marimba', 'maracas', 'vers',
  'rime', 'conte', 'ballade', 'chorale', 'note', 'tango', 'rumba', 'couleur', 'pinceau', 'toile',
  'art', 'violon', 'guitare', 'banjo', 'ballet', 'sonnet', 'dessin', 'croquis', 'concert',
  'refrain', 'sonate', 'cirque', 'roman', 'fable', 'encre', 'crayon', 'papier', 'origami',
  'vitrail', 'fresque', 'musique', 'cymbale', 'grelot', 'jazz', 'swing', 'solo', 'duo',
  'plume', 'pastel'
];

const CUALIDADES = [
  'heureux', 'joyeux', 'doux', 'tendre', 'joli', 'beau', 'noble', 'sage', 'aimable', 'fort',
  'libre', 'grand', 'serein', 'rapide', 'agile', 'vif', 'loyal', 'gentil', 'cordial', 'jovial',
  'vivace', 'subtil', 'clair', 'net', 'frais', 'nouveau', 'neuf', 'festif', 'actif', 'curieux',
  'bon', 'superbe', 'humble', 'royal', 'vital', 'sonore', 'galant', 'cher', 'sublime', 'solaire',
  'lunaire', 'floral', 'neigeux', 'poli', 'voisin', 'uni', 'digne', 'juste', 'brave', 'radieux',
  'magique', 'unique', 'patient', 'amical', 'sympa', 'rigolo', 'ravi', 'content',
  'solide', 'stable', 'utile', 'habile', 'adroit', 'astral', 'polaire', 'pimpant', 'modeste',
  'discret', 'mignon', 'sportif', 'positif', 'parfait', 'exquis', 'fameux', 'moderne', 'petit',
  'franc', 'fervent', 'ardent', 'vivant', 'divin', 'vrai', 'naturel', 'auguste'
];

const COLORES = [
  'bleu', 'vert', 'rouge', 'ivoire', 'magenta', 'indigo', 'ambre', 'violet', 'pourpre', 'ocre',
  'mauve', 'cuivre', 'topaze', 'rubis', 'saphir', 'nacre', 'jaune', 'cyan', 'grenat', 'cobalt',
  'bronze'
];

const COMUNIDAD = [
  'harmonie', 'sante', 'souverainete', 'village', 'progres', 'axolotl', 'pays', 'tradition',
  'fraternite'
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
