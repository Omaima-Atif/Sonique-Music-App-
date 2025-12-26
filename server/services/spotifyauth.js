import axios from "axios";

const TOKEN_URL = "https://accounts.spotify.com/api/token";

export async function getSpotifyToken() {
    const clientId = process.env.SPOTIFY_CLIENT_ID;
    const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

    const auth = Buffer
        .from(`${clientId}:${clientSecret}`)
        .toString("base64");

    try {
        const response = await axios.post(
            TOKEN_URL,
            "grant_type=client_credentials", {
                headers: {
                    "Authorization": `Basic ${auth}`,
                    "Content-Type": "application/x-www-form-urlencoded"
                }
            }
        );

        return response.data.access_token;

    } catch (error) {
        console.error("Spotify token FULL error:");
        console.error(error.response.status);
        console.error(error.response.data);
        throw error;
    }

}