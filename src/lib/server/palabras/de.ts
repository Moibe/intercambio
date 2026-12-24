// Palabras en alemán (en minúsculas, aunque los sustantivos lleven mayúscula). Mismas reglas que es.ts;
// solo palabras que de verdad se escriben sin ä, ö, ü ni ß (por eso no están schön, glück, grün...).
// Fuera por doble sentido: eichel, pflaume, feige, muschel, latte, schnecke, samen, kater...
// Fuera por su carga histórica, solas o combinadas: ehre, sieg, heil, reich, kraft, rein, heimat,
// adler, gelb (con stern), braun...
// COMUNIDAD es la traducción de las que se pidieron en español, por eso trae algunas más largas.
// Ahí, 'dorf' por pueblo, porque volk tiene carga histórica; 'autonomie' y 'miteinander' por
// soberanía y fraternidad, que en alemán llevan diéresis. Tortuga (Schildkröte) falta por eso mismo.

const CIELO_Y_NATURALEZA = [
  'sonne', 'mond', 'licht', 'himmel', 'wolke', 'stern', 'komet', 'aurora', 'brise', 'schnee',
  'meer', 'welle', 'insel', 'strand', 'see', 'lagune', 'sand', 'hain', 'berg', 'tal', 'wiese',
  'feld', 'wald', 'oase', 'gipfel', 'kaskade', 'quelle', 'perle', 'koralle', 'duft', 'pfad',
  'weg', 'garten', 'wind', 'sommer', 'kosmos', 'planet', 'galaxie', 'saturn', 'venus', 'funke',
  'winter', 'herbst', 'fluss', 'bach', 'ufer', 'bucht', 'hafen', 'tau', 'flocke', 'abend',
  'morgen', 'ozean', 'natur', 'welt', 'heide', 'alm', 'delta', 'fjord', 'zenit', 'teich', 'riff',
  'atoll', 'vulkan', 'regen'
];

const PLANTAS = [
  'blume', 'rose', 'lilie', 'dahlie', 'flieder', 'tulpe', 'nelke', 'mohn', 'jasmin', 'iris',
  'akazie', 'lorbeer', 'olive', 'zeder', 'eiche', 'palme', 'weide', 'tanne', 'fichte', 'ahorn',
  'birke', 'ulme', 'linde', 'buche', 'efeu', 'farn', 'weizen', 'spross', 'blatt', 'minze',
  'thymian', 'salbei', 'zimt', 'vanille', 'lotus', 'krokus', 'kamille', 'enzian', 'primel',
  'moos', 'bambus', 'klee', 'kaktus', 'hafer', 'ginster', 'malve', 'arnika', 'aster',
  'zinnie', 'petunie', 'knospe', 'zweig', 'laub', 'anis', 'safran', 'pappel', 'esche', 'hasel',
  'mistel'
];

const ANIMALES = [
  'katze', 'panda', 'koala', 'hase', 'taube', 'hirsch', 'tiger', 'giraffe', 'zebra', 'otter',
  'biene', 'grille', 'pony', 'fohlen', 'schwan', 'reiher', 'elch', 'lama', 'alpaka', 'ente',
  'luchs', 'puma', 'jaguar', 'kiwi', 'biber', 'igel', 'quetzal', 'lerche', 'amsel', 'lamm',
  'gazelle', 'bison', 'delfin', 'pinguin', 'eule', 'fuchs', 'dachs', 'falke', 'robbe', 'seehund',
  'hamster', 'rentier', 'reh', 'kolibri', 'tukan', 'papagei', 'kranich', 'storch', 'fink',
  'spatz', 'libelle', 'hummel', 'kitz', 'welpe', 'teddy', 'einhorn', 'drache', 'falter', 'wombat',
  'pelikan', 'uhu', 'okapi', 'narwal', 'wal'
];

const COMIDA = [
  'honig', 'brot', 'kuchen', 'keks', 'kakao', 'mango', 'beere', 'kirsche', 'orange', 'traube',
  'birne', 'apfel', 'kokos', 'mandel', 'waffel', 'torte', 'stollen', 'zucker', 'sirup', 'nougat',
  'praline', 'krokant', 'sorbet', 'kompott', 'brezel', 'limette', 'zitrone', 'ananas', 'papaya',
  'joghurt', 'butter', 'kaffee', 'tee', 'saft', 'punsch', 'limo', 'popcorn', 'semmel', 'toast',
  'strudel', 'krapfen', 'marille', 'dattel', 'walnuss', 'pudding', 'makrone', 'schoko', 'bonbon',
  'lakritz', 'kandis', 'ingwer', 'muskat', 'melisse', 'quitte', 'litschi', 'rosine', 'fondue',
  'cookie'
];

const FIESTA_Y_CARINO = [
  'fest', 'feier', 'glocke', 'kerze', 'laterne', 'glanz', 'ballon', 'freund', 'familie', 'nest',
  'freude', 'ruhe', 'magie', 'zauber', 'wunsch', 'charme', 'schatz', 'juwel', 'gold', 'silber',
  'jade', 'detail', 'karte', 'brief', 'post', 'markt', 'spiel', 'jojo', 'murmel', 'talent',
  'tugend', 'mut', 'erfolg', 'triumph', 'preis', 'pokal', 'krone', 'applaus', 'trost', 'wunder',
  'danke', 'decke', 'wiege', 'schmuck', 'truhe', 'rakete', 'boot', 'reise', 'buch', 'schal',
  'mantel', 'pyjama', 'socke', 'stiefel', 'kranz', 'lametta', 'puzzle', 'parade', 'traum',
  'engel', 'wichtel', 'advent', 'krippe', 'kamin', 'tasse', 'kanne', 'teller', 'lampe', 'kissen',
  'knopf', 'kompass', 'segel', 'anker', 'marke', 'burg', 'schloss', 'urlaub', 'ferien', 'palast',
  'haus', 'turm', 'hut', 'kamera', 'koffer', 'ticket', 'roller', 'zirkus', 'kirmes', 'jubel',
  'humor', 'lachen', 'wonne', 'herz', 'liebe', 'treffen', 'besuch', 'idee', 'paket', 'moment',
  'pause', 'basar', 'tombola', 'gala', 'turnier', 'rekord', 'elan', 'lob', 'segen', 'kreisel',
  'teppich', 'sofa', 'spiegel', 'schirm'
];

const MUSICA_Y_ARTE = [
  'lied', 'gesang', 'takt', 'tanz', 'walzer', 'klavier', 'trommel', 'harfe', 'marimba', 'rassel',
  'gedicht', 'vers', 'reim', 'legende', 'sage', 'fabel', 'chor', 'echo', 'note', 'bolero',
  'tango', 'rumba', 'farbe', 'pinsel', 'kunst', 'melodie', 'violine', 'gitarre', 'cello', 'banjo',
  'ballade', 'ballett', 'sonett', 'skizze', 'mosaik', 'konzert', 'oper', 'theater', 'origami',
  'roman', 'tinte', 'papier', 'feder', 'klang', 'polka', 'jazz', 'swing', 'solo', 'duett',
  'sonate', 'orgel', 'akkord', 'refrain', 'kanon', 'kino', 'ukulele', 'zither', 'pastell',
  'kreide'
];

const CUALIDADES = [
  'froh', 'heiter', 'lustig', 'sanft', 'zart', 'nett', 'edel', 'weise', 'klug', 'lieb', 'stark',
  'frei', 'toll', 'super', 'rasch', 'flink', 'schlau', 'mutig', 'loyal', 'munter', 'fein', 'klar',
  'frisch', 'leicht', 'neu', 'ehrlich', 'aktiv', 'prima', 'gut', 'genial', 'ewig', 'vital',
  'galant', 'beliebt', 'ideal', 'solar', 'polar', 'floral', 'sonnig', 'vereint', 'gerecht',
  'tapfer', 'hell', 'warm', 'bunt', 'golden', 'silbern', 'elegant', 'modern', 'fair', 'kreativ',
  'witzig', 'achtsam', 'adrett', 'magisch', 'kostbar', 'selten', 'wahr', 'echt', 'sicher',
  'stabil', 'kess', 'keck', 'flott', 'famos', 'prompt', 'patent', 'pfiffig', 'clever', 'wach',
  'ruhig', 'still', 'leise', 'mild', 'lebhaft', 'dankbar', 'begabt', 'emsig', 'eifrig', 'drollig',
  'spontan', 'winzig', 'riesig', 'rund', 'lecker', 'artig', 'brav', 'nobel', 'astral', 'urig',
  'blumig', 'luftig', 'innig', 'einig', 'treu'
];

const COLORES = [
  'blau', 'rot', 'rosa', 'lila', 'magenta', 'indigo', 'violett', 'purpur', 'ocker', 'kupfer',
  'bronze', 'rubin', 'saphir', 'topas', 'smaragd', 'opal', 'azur', 'cyan', 'karmin', 'kobalt',
  'pink'
];

const COMUNIDAD = [
  'wohlsein', 'gesundheit', 'autonomie', 'dorf', 'fortschritt', 'teilen', 'axolotl', 'land',
  'tradition', 'miteinander', 'universum'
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
