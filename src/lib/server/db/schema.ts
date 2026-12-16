import { index, sqliteTable, integer, text, uniqueIndex } from 'drizzle-orm/sqlite-core';

// SQLite no indexa solo las llaves foráneas: sin los index() de abajo cada visita recorre la tabla
// completa, y al borrar un grupo la cascada también. Toda columna nueva con references() lleva el suyo.

// Un grupo = una familia, una oficina, un grupo de amigos... El organizador entra con su adminToken.
export const grupos = sqliteTable('grupos', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	nombre: text('nombre').notNull(),
	adminToken: text('admin_token').notNull().unique(),
	// Nombre que el organizador ya eligió para el siguiente sorteo, guardado antes de sortear.
	// Se limpia cuando el sorteo se hace.
	proximoSorteo: text('proximo_sorteo'),
	// Detalles del intercambio que todos ven en su link. Opcionales; el organizador los
	// actualiza para el siguiente intercambio. fecha = 'AAAA-MM-DD' (sin hora ni zona horaria).
	presupuesto: integer('presupuesto'),
	fecha: text('fecha'),
	// Símbolo con que se muestra el presupuesto ($, €, £…). Ver MONEDAS en $lib/i18n/idiomas.ts.
	moneda: text('moneda').notNull().default('$'),
	// Idioma con que se creó. Para los links personales cuando el navegador no dice cuál quiere
	// (por ejemplo, la vista previa de un link en un chat).
	idioma: text('idioma').notNull().default('es'),
	// Última vez que el organizador o un participante abrió su link (para el superadmin:
	// detectar grupos abandonados). Las visitas del superadmin no cuentan.
	actividad: integer('actividad', { mode: 'timestamp' }),
	creado: integer('creado', { mode: 'timestamp' })
		.notNull()
		.$defaultFn(() => new Date())
});

// Cada miembro tiene su propio link (token). Sin contraseñas.
export const miembros = sqliteTable(
	'miembros',
	{
		id: integer('id').primaryKey({ autoIncrement: true }),
		grupoId: integer('grupo_id')
			.notNull()
			.references(() => grupos.id, { onDelete: 'cascade' }),
		nombre: text('nombre').notNull(),
		token: text('token').notNull().unique(),
		creado: integer('creado', { mode: 'timestamp' })
			.notNull()
			.$defaultFn(() => new Date())
	},
	(t) => [index('miembros_grupo_idx').on(t.grupoId)]
);

// Exclusión dirigida: `miembroId` NO puede regalarle a `excluidoId`.
// Para "pareja" se crean las dos direcciones.
export const exclusiones = sqliteTable(
	'exclusiones',
	{
		id: integer('id').primaryKey({ autoIncrement: true }),
		grupoId: integer('grupo_id')
			.notNull()
			.references(() => grupos.id, { onDelete: 'cascade' }),
		miembroId: integer('miembro_id')
			.notNull()
			.references(() => miembros.id, { onDelete: 'cascade' }),
		excluidoId: integer('excluido_id')
			.notNull()
			.references(() => miembros.id, { onDelete: 'cascade' })
	},
	(t) => [
		uniqueIndex('exclusiones_unq').on(t.miembroId, t.excluidoId),
		index('exclusiones_grupo_idx').on(t.grupoId),
		index('exclusiones_excluido_idx').on(t.excluidoId)
	]
);

// Un sorteo = un intercambio concreto (Navidad 2026, Navidad 2027...). El grupo
// acumula sorteos y el siguiente evita repetir a quien te tocó en el anterior.
export const sorteos = sqliteTable(
	'sorteos',
	{
		id: integer('id').primaryKey({ autoIncrement: true }),
		grupoId: integer('grupo_id')
			.notNull()
			.references(() => grupos.id, { onDelete: 'cascade' }),
		nombre: text('nombre').notNull(),
		// true si el sorteo se pudo hacer respetando "no repetir el año pasado"
		sinRepetir: integer('sin_repetir', { mode: 'boolean' }).notNull().default(true),
		creado: integer('creado', { mode: 'timestamp' })
			.notNull()
			.$defaultFn(() => new Date())
	},
	(t) => [index('sorteos_grupo_idx').on(t.grupoId)]
);

export const asignaciones = sqliteTable(
	'asignaciones',
	{
		id: integer('id').primaryKey({ autoIncrement: true }),
		sorteoId: integer('sorteo_id')
			.notNull()
			.references(() => sorteos.id, { onDelete: 'cascade' }),
		daId: integer('da_id')
			.notNull()
			.references(() => miembros.id, { onDelete: 'cascade' }),
		recibeId: integer('recibe_id')
			.notNull()
			.references(() => miembros.id, { onDelete: 'cascade' }),
		// cuándo el participante abrió su resultado (null = aún no lo ve)
		visto: integer('visto', { mode: 'timestamp' })
	},
	(t) => [
		uniqueIndex('asignaciones_unq').on(t.sorteoId, t.daId),
		index('asignaciones_da_idx').on(t.daId),
		index('asignaciones_recibe_idx').on(t.recibeId)
	]
);

// Lista de deseos de cada participante. Es de la persona (no de un sorteo): la va
// ajustando y sirve año con año. La ve quien le regala, después de destapar.
export const deseos = sqliteTable(
	'deseos',
	{
		id: integer('id').primaryKey({ autoIncrement: true }),
		miembroId: integer('miembro_id')
			.notNull()
			.references(() => miembros.id, { onDelete: 'cascade' }),
		texto: text('texto').notNull(),
		url: text('url'),
		creado: integer('creado', { mode: 'timestamp' })
			.notNull()
			.$defaultFn(() => new Date())
	},
	(t) => [index('deseos_miembro_idx').on(t.miembroId)]
);

// Preguntas anónimas: quien regala le pregunta algo a quien le tocó ("¿qué talla eres?"),
// sin que sepa quién pregunta. Van amarradas a la asignación, así que si se vuelve a sortear
// (o se borra el sorteo) desaparecen con ella: nunca le llegan a alguien que ya no le regala.
export const preguntas = sqliteTable(
	'preguntas',
	{
		id: integer('id').primaryKey({ autoIncrement: true }),
		asignacionId: integer('asignacion_id')
			.notNull()
			.references(() => asignaciones.id, { onDelete: 'cascade' }),
		texto: text('texto').notNull(),
		respuesta: text('respuesta'),
		creado: integer('creado', { mode: 'timestamp' })
			.notNull()
			.$defaultFn(() => new Date())
	},
	(t) => [index('preguntas_asignacion_idx').on(t.asignacionId)]
);

export type Grupo = typeof grupos.$inferSelect;
export type Miembro = typeof miembros.$inferSelect;
export type Exclusion = typeof exclusiones.$inferSelect;
export type Sorteo = typeof sorteos.$inferSelect;
export type Asignacion = typeof asignaciones.$inferSelect;
