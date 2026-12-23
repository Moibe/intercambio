// Topes de lo que se puede escribir y guardar. Los formularios los llevan como maxlength, pero
// quien de verdad los aplica es el servidor: un script no pasa por el formulario, y sin tope cada
// petición podía guardar medio megabyte.
export const MAX_NOMBRE_GRUPO = 80;
export const MAX_NOMBRE_PERSONA = 60;
export const MAX_NOMBRE_SORTEO = 80;
export const MAX_PARTICIPANTES = 200;
// Sorteos guardados por grupo. Rehacer el vigente no suma: lo reemplaza.
export const MAX_SORTEOS = 100;

// Un campo de texto de un formulario: sin espacios a los lados y recortado al tope. Si el corte
// cae a la mitad de un emoji (ocupa dos lugares), se quita la mitad que quedó suelta.
export function recortar(valor: FormDataEntryValue | null, max: number): string {
	return String(valor ?? '')
		.trim()
		.slice(0, max)
		.replace(/[\uD800-\uDBFF]$/, '')
		.trim();
}
