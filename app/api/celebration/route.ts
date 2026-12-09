import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { products } from "../../event";



function database() {
  const path = resolve(/* turbopackIgnore: true */ process.env.BIRTHDAY_DATABASE_PATH || ".data/celebration.sqlite");
  mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec(`
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS submissions (
      id TEXT PRIMARY KEY, kind TEXT NOT NULL, name TEXT NOT NULL,
      email TEXT NOT NULL, quantity INTEGER NOT NULL, item TEXT,
      size TEXT, amount INTEGER, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
  return db;
}

export async function POST(request: Request) {
  const input = await request.json().catch(() => null);
  if (!input || typeof input !== "object") {
    return Response.json({ error: "Please check your details and try again." }, { status: 400 });
  }

  const { id, quantity, item, kind } = input as Record<string, unknown>;
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  const product = item === "shirt" || item === "cap" ? products[item] : null;
  if (
    typeof id !== "string" || !/^[a-f0-9-]{36}$/i.test(id) ||
    (kind !== "attendance-interest" && kind !== "merch-interest") ||
    !name || name.length > 100 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    typeof quantity !== "number" || !Number.isInteger(quantity) || quantity < 1 || quantity > (kind === "attendance-interest" ? 4 : 10) ||
    (kind === "merch-interest" && !product)
  ) {
    return Response.json({ error: "Please check your details and try again." }, { status: 400 });
  }

  try {
    const db = database();
    try {
      db.exec("BEGIN IMMEDIATE");
      const previous = db.prepare("SELECT id FROM submissions WHERE id = ?").get(id);
      if (!previous) {
        db.prepare("INSERT INTO submissions (id, kind, name, email, quantity, item, size, amount) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
          .run(id, kind, name, email, quantity, kind === "merch-interest" && typeof item === "string" ? item : null,
            null,
            null);
      }
      db.exec("COMMIT");
      return Response.json({ reference: id }, { status: previous ? 200 : 201 });
    } finally {
      db.close();
    }
  } catch {
    return Response.json({ error: "We couldn’t save your submission. Please try again." }, { status: 503 });
  }
}


