// CREATE: adds a new item to the database.
// The browser calls this at /api/add-item and sends { title: "..." }

import { getDatabase } from "@netlify/database";

const db = getDatabase();

export default async function handler(req) {
  const data = await req.json();

  if (!data.title || !data.ticker) {
    return Response.json(
      { error: "Company name and ticker are required." },
      { status: 400 }
    );
  }

  await db.sql`INSERT INTO items (title, ticker) VALUES (${data.title}, ${data.ticker})`;

  return Response.json({ message: "Stock added" });
}

export const config = { path: "/api/add-item" };
