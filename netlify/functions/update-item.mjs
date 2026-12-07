// UPDATE: changes the title of one item.
// The browser calls this at /api/update-item and sends { id: 5, title: "..." }

import { getDatabase } from "@netlify/database";

const db = getDatabase();

export default async function handler(req) {
  const data = await req.json();

  if (!data.id || !data.title || !data.ticker) {
    return Response.json(
      { error: "id, company name, and ticker are required." },
      { status: 400 }
    );
  }

  await db.sql`UPDATE items SET title = ${data.title}, ticker = ${data.ticker} WHERE id = ${data.id}`;

  return Response.json({ message: "Stock updated" });
}

export const config = { path: "/api/update-item" };
