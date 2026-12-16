import { randomInt } from 'node:crypto';
import type { Idioma } from '$lib/i18n/idiomas';

// Ejemplos para los placeholders del formulario de inicio: en cada visita sale una
// combinación distinta, por ejemplo "Intercambio de la Familia Ortiz" y "Lupita".
// Briseño y Moi se quedan en la lista: fueron los originales.

const APELLIDOS = [
	'Briseño',
	'García',
	'Hernández',
	'López',
	'Martínez',
	'González',
	'Rodríguez',
	'Pérez',
	'Sánchez',
	'Ramírez',
	'Torres',
	'Flores',
	'Rivera',
	'Gómez',
	'Díaz',
	'Morales',
	'Vargas',
	'Castillo',
	'Ortiz',
	'Mendoza',
	'Navarro'
];

const NOMBRES_MUJER = [
	'Ana',
	'Sofía',
	'Lucía',
	'Valeria',
	'Camila',
	'Mariana',
	'Fernanda',
	'Daniela',
	'Paola',
	'Regina',
	'Ximena',
	'Andrea',
	'Isabel',
	'Gaby',
	'Lupita'
];

const NOMBRES_HOMBRE = [
	'Carlos',
	'Diego',
	'Javier',
	'Luis',
	'Andrés',
	'Mateo',
	'Emilio',
	'Pablo',
	'Rodrigo',
	'Santiago',
	'Jorge',
	'Alejandro',
	'Beto',
	'Pepe',
	'Toño'
];

const NOMBRES = ['Moi', ...NOMBRES_MUJER, ...NOMBRES_HOMBRE];

// La mitad de las veces sale una familia con apellido; la otra mitad, uno de trabajo o de amigos.
const TRABAJO_Y_AMIGOS = [
	'Intercambio de la oficina',
	'Intercambio del equipo de Ventas',
	'Posada de Recursos Humanos',
	'Intercambio del área de Sistemas',
	'Intercambio de Contabilidad',
	'Intercambio de los amigos de la prepa',
	'Intercambio de las amigas del gym',
	'Intercambio de los compas del futbol',
	'Intercambio de la generación 2015',
	'Intercambio del club de lectura',
	'Intercambio de los vecinos',
	'Intercambio del grupo de la uni'
];

const alAzar = <T>(lista: readonly T[]): T => lista[randomInt(lista.length)];

// Lo mismo para cada idioma, con apellidos, nombres y grupos comunes donde se habla.
type Ejemplos = {
	familia: (apellido: string) => string;
	apellidos: string[];
	nombres: string[];
	otros: string[];
};

const EJEMPLOS: Record<Idioma, Ejemplos> = {
	es: {
		familia: (a) => `Intercambio de la Familia ${a}`,
		apellidos: APELLIDOS,
		nombres: NOMBRES,
		otros: TRABAJO_Y_AMIGOS
	},
	en: {
		familia: (a) => `${a} Family Secret Santa`,
		apellidos: ['Smith', 'Johnson', 'Brown', 'Miller', 'Wilson', 'Taylor', 'Anderson', 'Murphy', 'Walker', 'Campbell'],
		nombres: ['Emma', 'Olivia', 'Grace', 'Sophie', 'Megan', 'Hannah', 'Jack', 'Ben', 'Sam', 'Noah', 'Ethan', 'Luke'],
		otros: ['Office Secret Santa', 'Sales Team Gift Exchange', 'College Friends Gift Exchange', 'Book Club Secret Santa', 'Neighbors Gift Exchange', 'Soccer Team Secret Santa']
	},
	fr: {
		familia: (a) => `Noël de la famille ${a}`,
		apellidos: ['Martin', 'Bernard', 'Dubois', 'Laurent', 'Moreau', 'Lefebvre', 'Girard', 'Fontaine', 'Rousseau', 'Tremblay'],
		nombres: ['Camille', 'Léa', 'Chloé', 'Manon', 'Inès', 'Juliette', 'Lucas', 'Hugo', 'Louis', 'Théo', 'Antoine', 'Mathis'],
		otros: ['Secret Santa du bureau', "Échange de l'équipe commerciale", 'Noël entre amis', 'Secret Santa du club de lecture', 'Échange des voisins', 'Cadeaux de la coloc']
	},
	pt: {
		familia: (a) => `Amigo secreto da família ${a}`,
		apellidos: ['Silva', 'Santos', 'Oliveira', 'Souza', 'Pereira', 'Costa', 'Almeida', 'Ferreira', 'Ribeiro', 'Carvalho'],
		nombres: ['Ana', 'Beatriz', 'Júlia', 'Larissa', 'Mariana', 'Letícia', 'João', 'Pedro', 'Lucas', 'Gabriel', 'Rafael', 'Thiago'],
		otros: ['Amigo secreto do escritório', 'Amigo secreto do time de Vendas', 'Amigo secreto da faculdade', 'Amigo secreto da academia', 'Amigo secreto dos vizinhos', 'Amigo secreto do clube do livro']
	},
	de: {
		familia: (a) => `Wichteln Familie ${a}`,
		apellidos: ['Müller', 'Schmidt', 'Schneider', 'Fischer', 'Weber', 'Wagner', 'Becker', 'Hoffmann', 'Schulz', 'Koch'],
		nombres: ['Anna', 'Lena', 'Marie', 'Laura', 'Julia', 'Sophie', 'Lukas', 'Jonas', 'Felix', 'Paul', 'Max', 'Tim'],
		otros: ['Wichteln im Büro', 'Wichteln im Vertrieb', 'Wichteln mit der WG', 'Wichteln im Sportverein', 'Wichteln im Buchclub', 'Wichteln mit den Nachbarn']
	}
};

export function ejemploAlAzar(idioma: Idioma) {
	const e = EJEMPLOS[idioma];
	return {
		// La mitad de las veces una familia; la otra mitad, trabajo o amigos.
		grupo: randomInt(2) === 0 ? e.familia(alAzar(e.apellidos)) : alAzar(e.otros),
		nombre: alAzar(e.nombres)
	};
}
