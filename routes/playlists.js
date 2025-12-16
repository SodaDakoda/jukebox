import express from "express";
import {
  getPlaylists,
  getPlaylistById,
  createPlaylist,
} from "../db/queries/playlists.js";
import {
  getTracksForPlaylist,
  addTrackToPlaylist,
} from "../db/queries/playlistsTracks.js";
import db from "../db/client.js";

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    res.send(await getPlaylists());
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  const { name, description } = req.body || {};
  if (!name || !description) return res.status(400).send();

  try {
    const playlist = await createPlaylist({ name, description });
    res.status(201).send(playlist);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).send();

  try {
    const playlist = await getPlaylistById(id);
    if (!playlist) return res.status(404).send();
    res.send(playlist);
  } catch (err) {
    next(err);
  }
});

router.get("/:id/tracks", async (req, res, next) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).send();

  try {
    const playlist = await getPlaylistById(id);
    if (!playlist) return res.status(404).send();

    res.send(await getTracksForPlaylist(id));
  } catch (err) {
    next(err);
  }
});

router.post("/:id/tracks", async (req, res, next) => {
  const playlistId = Number(req.params.id);
  const { trackId } = req.body || {};

  if (Number.isNaN(playlistId)) return res.status(400).send();
  if (!trackId || Number.isNaN(Number(trackId))) return res.status(400).send();

  try {
    const playlist = await getPlaylistById(playlistId);
    if (!playlist) return res.status(404).send();

    const { rows } = await db.query("SELECT id FROM tracks WHERE id = $1", [
      trackId,
    ]);
    if (!rows[0]) return res.status(400).send();

    const result = await addTrackToPlaylist(playlistId, trackId);
    res.status(201).send(result);
  } catch (err) {
    if (err.code === "23505") return res.status(400).send();
    next(err);
  }
});

export default router;
