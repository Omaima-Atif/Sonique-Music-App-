import { getTrendingAlbums } from "../services/spotifyService.js";
import express from "express";
const router = express.Router();
router.use(express.static("public"));

router.get("/topTracks", async(req, res) => {
    try {
        const albums = await getTrendingAlbums();
        if (!albums || albums.length === 0) return res.send("No trending albums found");
        res.render("topTracks.ejs", { albums });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error fetching trending albums");
    }
})
export default router;