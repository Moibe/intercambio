import { eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { grupos } from '$lib/server/db/schema';

// Anota que alguien del grupo (organizador o participante) acaba de usar su link.
export function marcarActividad(grupoId: number): void {
	db.update(grupos).set({ actividad: new Date() }).where(eq(grupos.id, grupoId)).run();
}
