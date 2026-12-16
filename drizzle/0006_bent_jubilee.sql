CREATE INDEX `asignaciones_da_idx` ON `asignaciones` (`da_id`);--> statement-breakpoint
CREATE INDEX `asignaciones_recibe_idx` ON `asignaciones` (`recibe_id`);--> statement-breakpoint
CREATE INDEX `deseos_miembro_idx` ON `deseos` (`miembro_id`);--> statement-breakpoint
CREATE INDEX `exclusiones_grupo_idx` ON `exclusiones` (`grupo_id`);--> statement-breakpoint
CREATE INDEX `exclusiones_excluido_idx` ON `exclusiones` (`excluido_id`);--> statement-breakpoint
CREATE INDEX `miembros_grupo_idx` ON `miembros` (`grupo_id`);--> statement-breakpoint
CREATE INDEX `preguntas_asignacion_idx` ON `preguntas` (`asignacion_id`);--> statement-breakpoint
CREATE INDEX `sorteos_grupo_idx` ON `sorteos` (`grupo_id`);