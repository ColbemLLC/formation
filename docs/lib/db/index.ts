import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";

const url = process.env.TURSO_DATABASE_URL?.trim() || undefined;
const authToken = process.env.TURSO_AUTH_TOKEN?.trim() || undefined;

if (!url || !authToken) {
	throw new Error(
		"TURSO_DATABASE_URL and TURSO_AUTH_TOKEN are required. Set both in the environment.",
	);
}

export const client = createClient({ url, authToken });

export const db = drizzle({ client });
