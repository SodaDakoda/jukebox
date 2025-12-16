import db from "#db/client";

async function seed() {
  await db.query(
    "TRUNCATE playlists_tracks, playlists, tracks RESTART IDENTITY;"
  );

  const trackValues = Array.from({ length: 20 }, (_, i) => {
    const n = i + 1;
    return [`Track ${n}`, 120000 + n * 1000];
  });

  for (const [name, duration_ms] of trackValues) {
    await db.query(`INSERT INTO tracks (name, duration_ms) VALUES ($1, $2);`, [
      name,
      duration_ms,
    ]);
  }

  // Seed 10+ playlists
  const playlistValues = Array.from({ length: 10 }, (_, i) => {
    const n = i + 1;
    return [`Playlist ${n}`, `Description for playlist ${n}`];
  });

  for (const [name, description] of playlistValues) {
    await db.query(
      `INSERT INTO playlists (name, description) VALUES ($1, $2);`,
      [name, description]
    );
  }

  const links = [
    [1, 1],
    [1, 2],
    [1, 3],
    [2, 4],
    [2, 5],
    [2, 6],
    [3, 7],
    [3, 8],
    [3, 9],
    [4, 10],
    [4, 11],
    [4, 12],
    [5, 13],
    [5, 14],
    [5, 15],
  ];

  for (const [playlistId, trackId] of links) {
    await db.query(
      `INSERT INTO playlists_tracks (playlist_id, track_id)
       VALUES ($1, $2);`,
      [playlistId, trackId]
    );
  }
}

async function main() {
  await db.connect();
  try {
    await seed();
    console.log("🌱 Database seeded.");
  } finally {
    await db.end();
  }
}

main();
