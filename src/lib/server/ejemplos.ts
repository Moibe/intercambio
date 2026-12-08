import { randomInt } from 'node:crypto';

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

export function ejemploAlAzar() {
	return {
		grupo:
			randomInt(2) === 0
				? `Intercambio de la Familia ${alAzar(APELLIDOS)}`
				: alAzar(TRABAJO_Y_AMIGOS),
		nombre: alAzar(NOMBRES)
	};
}
