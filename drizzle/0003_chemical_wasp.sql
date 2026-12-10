CREATE TABLE `deseos` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`miembro_id` integer NOT NULL,
	`texto` text NOT NULL,
	`url` text,
	`creado` integer NOT NULL,
	FOREIGN KEY (`miembro_id`) REFERENCES `miembros`(`id`) ON UPDATE no action ON DELETE cascade
);
