import db from "../client.js";

export async function getTracksForPlaylist(playlistId) {
  const { rows } = await db.query(
    `
    SELECT tracks.*
    FROM tracks
    JOIN playlists_tracks
      ON tracks.id = playlists_tracks.track_id
    WHERE playlists_tracks.playlist_id = $1
    `,
    [playlistId]
  );
  return rows;
}

export async function addTrackToPlaylist(playlistId, trackId) {
  const { rows } = await db.query(
    `
    INSERT INTO playlists_tracks (playlist_id, track_id)
    VALUES ($1, $2)
    RETURNING *
    `,
    [playlistId, trackId]
  );
  return rows[0];
}
