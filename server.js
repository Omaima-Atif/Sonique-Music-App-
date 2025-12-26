import express from "express";
import bodyParser from "body-parser";
import path from "path";
import dotenv from "dotenv";
import moodRoutes from "./server/routes/moodRoutes.js";
import trackRoutes from "./server/routes/trackRoutes.js";
import topArtist from "./server/routes/artistRoutes.js";
import albumDetails from "./server/routes/albumDetails.js";
import quizRoutes from "./server/routes/quizRoutes.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "views"));
app.use(express.static(path.join(process.cwd(), "public")));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());


app.get("/", (req, res) => {
    res.render("index.ejs");
});

app.post("/mood", (req, res) => {
    res.render("mood.ejs");
});
app.get("/quiz", (req, res) => {
    res.render("quiz.ejs");
});


app.use("/albums", moodRoutes);

app.use("/track", trackRoutes);

app.use("/artist", topArtist);

app.use("/albumDetails", albumDetails);

app.use("/preferences", quizRoutes);

export default app;