CREATE TABLE `preguntas` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`asignacion_id` integer NOT NULL,
	`texto` text NOT NULL,
	`respuesta` text,
	`creado` integer NOT NULL,
	FOREIGN KEY (`asignacion_id`) REFERENCES `asignaciones`(`id`) ON UPDATE no action ON DELETE cascade
);
