import express from "express";
import { getTopArtists } from "../services/spotifyService.js";
const router = express.Router();
router.use(express.static("public"));

router.get("/topArtist", async(req, res) => {
    try {

        const artists = await getTopArtists();
        if (!artists || artists.length === 0) return res.send("No trending Artists found");
        res.render("artist.ejs", { artists });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error fetching trending Artists");
    }
})
export default router