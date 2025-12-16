import express from "express";
import { getTracks, getTrackById } from "../db/queries/tracks.js";

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    res.send(await getTracks());
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).send();

  try {
    const track = await getTrackById(id);
    if (!track) return res.status(404).send();
    res.send(track);
  } catch (err) {
    next(err);
  }
});

export default router;
