import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";

const url = process.env.TURSO_DATABASE_URL?.trim() || undefined;
const authToken = process.env.TURSO_AUTH_TOKEN?.trim() || undefined;
const isProductionBuild = process.env.NEXT_PHASE === "phase-production-build";

if (!url && !isProductionBuild) {
	throw new Error(
		"TURSO_DATABASE_URL is required. Set it to your Turso libSQL database URL.",
	);
}

export const client = createClient({
	// Next collects route modules during builds. Runtime requests require a real
	// Turso URL and fail above before this memory database can be used.
	url: url ?? "file::memory:",
	authToken,
});

export const db = drizzle({ client });
