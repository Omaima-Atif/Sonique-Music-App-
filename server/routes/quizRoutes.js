import { getTracksByPreferences } from "../services/spotifyService.js";
import express from "express";
const router = express.Router();
router.use(express.static("public"));

router.get("/recommendation", async(req, res) => {
    try {
        const tracks = await getTracksByPreferences(req.query);

        if (req.query.type === "album") {
            return res.render("recommendAlbums.ejs", { tracks });
        } else {
            return res.render("recommendTracks.ejs", { tracks });
        }

    } catch (err) {
        console.error(err);
        res.status(500).send("Server error fetching trending albums");
    }
})
export default router;