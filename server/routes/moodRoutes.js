import express from "express";
import { getAlbumsByMood } from "../services/spotifyService.js";

const router = express.Router();
router.use(express.static("public"));


router.get("/mood", async(req, res) => {
    try {
        const mood = req.query.type;
        if (!mood) return res.status(400).send("Mood required");

        const albums = await getAlbumsByMood(mood);
        if (!albums || albums.length === 0) return res.send("No albums found");

        res.render("album.ejs", { mood, albums });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error fetching albums");
    }
});


export default router;