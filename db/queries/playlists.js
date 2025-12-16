import db from "#db/client.js";

export async function getPlaylists() {
  const result = await db.query("SELECT * FROM playlists ORDER BY id;");
  return result.rows;
}

export async function createPlaylist(name, description) {
  const result = await db.query(
    `
      INSERT INTO playlists (name, description)
      VALUES ($1, $2)
      RETURNING *;
    `,
    [name, description]
  );
  return result.rows[0];
}

export async function getPlaylistById(id) {
  const result = await db.query("SELECT * FROM playlists WHERE id = $1;", [id]);
  return result.rows[0] ?? null;
}
