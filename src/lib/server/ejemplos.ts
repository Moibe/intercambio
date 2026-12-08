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

const alAzar = <T>(lista: readonly T[]): T => lista[randomInt(lista.length)];

export function ejemploAlAzar() {
	return {
		grupo: `Intercambio de la Familia ${alAzar(APELLIDOS)}`,
		nombre: alAzar(NOMBRES)
	};
}
