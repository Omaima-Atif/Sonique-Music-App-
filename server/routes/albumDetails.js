import express from "express";
import { getAlbumDetails } from "../services/spotifyService.js";

const router = express.Router();
router.use(express.static("public"));

router.get("/:albumId", async(req, res) => {
    console.log("Album ID:", req.params.albumId);

    try {
        const albumDetails = await getAlbumDetails(req.params.albumId);
        console.log("Album details:", albumDetails);

        if (!albumDetails) return res.send("No album details found");

        res.render("albumDetails.ejs", { albumDetails });
    } catch (err) {
        console.error("ROUTE ERROR:", err);
        res.status(500).send("Server error");
    }


});
export default router