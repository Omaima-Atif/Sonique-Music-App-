import axios from "axios";
import { getSpotifyToken } from "./spotifyAuth.js";

export async function getAlbumsByMood(mood) {
    const token = await getSpotifyToken();

    const moodQueries = {
        happy: "happy pop",
        chill: "chill lofi",
        sad: "sad acoustic",
        energetic: "workout",
        dark: "dark ambient",
        focus: "focus instrumental",
        romantic: "romantic",
        party: "party dance"
    };


    const moodArtists = {
        happy: [
            "Dua Lipa", "Bruno Mars", "Katy Perry", "Taylor Swift", "Ed Sheeran",
            "Ariana Grande", "Justin Timberlake", "Shawn Mendes", "P!nk", "Maroon 5",
            "Kelly Clarkson", "OneRepublic", "Selena Gomez", "Miley Cyrus", "Jonas Brothers",
            "Charlie Puth", "Jessie J", "Kesha", "Meghan Trainor", "Tove Lo",
            "Avril Lavigne", "Shakira", "Camila Cabello", "Normani", "Little Mix",
            "Olivia Rodrigo", "Bebe Rexha", "Hailee Steinfeld", "Sia", "Christina Aguilera",
            "Demi Lovato", "Rita Ora", "Florence + The Machine", "Icona Pop", "Carly Rae Jepsen"
        ],
        chill: [
            "Lana Del Rey", "Khalid", "Billie Eilish", "John Mayer", "Norah Jones",
            "James Blake", "Snoh Aalegra", "Bon Iver", "H.E.R.", "Frank Ocean",
            "Lorde", "FKA Twigs", "Jorja Smith", "Banks", "Dermot Kennedy",
            "Angus & Julia Stone", "Rhye", "Leon Bridges", "Maggie Rogers", "Nick Drake",
            "Passenger", "Vance Joy", "Sara Bareilles", "Ben Howard", "Adele",
            "Sam Smith", "Phoebe Bridgers", "Fleet Foxes", "Iron & Wine", "Alexi Murdoch",
            "Norah Jones", "Cigarettes After Sex", "AURORA", "Zara Larsson", "Rex Orange County"
        ],
        sad: [
            "Adele", "Sam Smith", "Lewis Capaldi", "James Bay", "Sia",
            "Birdy", "Passenger", "John Legend", "Ellie Goulding", "Dermot Kennedy",
            "Coldplay", "Lana Del Rey", "Norah Jones", "Halsey", "Phoebe Bridgers",
            "James Morrison", "Tom Odell", "Snow Patrol", "Keane", "Mumford & Sons",
            "Sarah McLachlan", "Christina Perri", "Tracy Chapman", "Alicia Keys", "Foy Vance",
            "Billie Eilish", "Lewis Watson", "James Blunt", "Demi Lovato", "Shawn Mendes",
            "Ellie Rowsell", "Bon Iver", "Vance Joy", "Lauren Aquilina", "Birdy"
        ],
        energetic: [
            "Imagine Dragons", "David Guetta", "Calvin Harris", "BTS", "Black Eyed Peas",
            "Avicii", "Marshmello", "Pitbull", "The Chainsmokers", "Zedd",
            "Kygo", "DVBBS", "Martin Garrix", "Steve Aoki", "Major Lazer",
            "Sean Paul", "Shakira", "Flo Rida", "Jessie J", "Lady Gaga",
            "Justin Bieber", "Coldplay", "Selena Gomez", "Becky G", "Doja Cat",
            "Ariana Grande", "Bruno Mars", "Nicki Minaj", "OneRepublic", "Rihanna",
            "Beyoncé", "Katy Perry", "Tiësto", "LMFAO", "Icona Pop"
        ],
        dark: [
            "Halsey", "The Weeknd", "Marina", "Banks", "Billie Eilish",
            "Lorde", "FKA Twigs", "Kendrick Lamar", "Grimes", "Phoebe Bridgers",
            "Lana Del Rey", "Arctic Monkeys", "Nine Inch Nails", "Trent Reznor", "Depeche Mode",
            "Florence + The Machine", "M83", "Placebo", "Aurora", "Sevdaliza",
            "James Blake", "Chelsea Wolfe", "Portishead", "Fever Ray", "Crystal Castles",
            "Billie Marten", "Woodkid", "Soap&Skin", "Editors", "Trentemøller",
            "Massive Attack", "Bat for Lashes", "Coldplay", "Radiohead", "Radio Dept."
        ],
        romantic: [
            "Ed Sheeran", "Alicia Keys", "Shawn Mendes", "John Legend", "Sam Smith",
            "Norah Jones", "Michael Bublé", "Sara Bareilles", "James Morrison", "Coldplay",
            "Adele", "Christina Perri", "Boyz II Men", "Whitney Houston", "Elton John",
            "Frank Sinatra", "Celine Dion", "Mariah Carey", "Lionel Richie", "Bryan Adams",
            "Seal", "Khalid", "Beyoncé", "Rihanna", "Taylor Swift",
            "John Mayer", "James Blunt", "Mumford & Sons", "Sade", "Norah Jones",
            "Lana Del Rey", "Jack Johnson", "Passenger", "James Bay", "Tracy Chapman"
        ],
        party: [
            "Lady Gaga", "Pitbull", "Rihanna", "Dua Lipa", "Beyoncé",
            "Calvin Harris", "David Guetta", "Black Eyed Peas", "Katy Perry", "Shakira",
            "Major Lazer", "The Chainsmokers", "Avicii", "Marshmello", "Flo Rida",
            "Doja Cat", "Jason Derulo", "Jennifer Lopez", "LMFAO", "Nicki Minaj",
            "Bruno Mars", "Ariana Grande", "Miley Cyrus", "Selena Gomez", "Justin Bieber",
            "Icona Pop", "Kesha", "Tiësto", "Zedd", "Martin Garrix",
            "David Guetta", "Steve Aoki", "DJ Snake", "Pitbull", "Avicii"
        ]
    };

    const query = moodQueries[mood] || "pop";
    const artistsList = moodArtists[mood] || ["Ed Sheeran", "Dua Lipa", "Taylor Swift"];

    const albums = [];
    const seenAlbums = new Set();

    const shuffledArtists = artistsList.sort(() => Math.random() - 0.5).slice(0, 20);

    for (const artistName of shuffledArtists) {
        try {


            const res = await axios.get("https://api.spotify.com/v1/search", {
                headers: { Authorization: `Bearer ${token}` },
                params: {
                    q: `artist:"${artistName}"`,
                    type: "album",
                    limit: 10,
                    include_groups: "album,single",
                    market: "US" // optional
                }
            });

            const items = res.data.albums.items;



            for (const album of items) {
                const key = `${album.name.toLowerCase()}-${artistName.toLowerCase()}`;
                if (!seenAlbums.has(key)) {
                    albums.push({
                        albumName: album.name,
                        artistName: artistName,
                        releaseDate: album.release_date,
                        totalTracks: album.total_tracks,
                        albumUrl: album.external_urls.spotify,
                        image: album.images[0].url || null,
                        albumId: album.id
                    });
                    seenAlbums.add(key);
                }
            }
        } catch (err) {
            console.error(`Error fetching albums for ${artistName}:`, err.message);
        }
    }

    return albums.sort(() => Math.random() - 0.5);
}

export async function getTrendingAlbums() {
    const token = await getSpotifyToken();
    const tracks = [];
    try {
        const res = await axios.get("https://api.spotify.com/v1/search", {
            headers: { Authorization: `Bearer ${token}` },
            params: {
                q: "year:2024-2025",

                type: "track,artist",
                offset: Math.floor(Math.random() * 200),
                limit: 50
            }
        });
        const items = res.data.tracks.items;

        items.forEach(track => {
            if (track.popularity > 65 && !tracks.some(a => a.albumName === track.album.name)) {
                tracks.push({
                    albumName: track.album.name,
                    artistName: track.artists.map(artist => artist.name).join(", "),
                    releaseDate: track.album.release_date,
                    totalTracks: track.album.total_tracks,
                    albumUrl: track.album.external_urls.spotify,
                    image: track.album.images[0].url || null
                });
            }
        })
    } catch (err) {
        console.error(err)
    }



    return tracks.sort(() => Math.random() - 0.5);
}

export async function getAlbumDetails(albumId) {
    const token = await getSpotifyToken();

    try {
        const res = await axios.get(
            `https://api.spotify.com/v1/albums/${albumId}`, { headers: { Authorization: `Bearer ${token}` } }
        );

        const album = res.data;
        const tracks = album.tracks.items || [];
        const image =
            album.images && album.images.length > 0 ?
            album.images[0].url :
            "/img/unknown.jpg";



        return {
            albumName: album.name,
            artistName: album.artists.map(a => a.name).join(", "),
            releaseDate: album.release_date,
            totalTracks: album.total_tracks,
            image: image,
            tracks: tracks.map(track => track.name),
            totalTime: Math.floor(
                album.tracks.items.reduce((sum, t) => sum + t.duration_ms, 0) / 60000
            ) + " min"
        };
    } catch (err) {
        console.error("Album details error:", err.message);
        return null;
    }
}


export async function getTopArtists() {
    const token = await getSpotifyToken();
    const artistList = [];

    const genres = [
        "pop", "hip hop", "r&b", "dance",
        "indie", "electronic", "k-pop"
    ];

    try {
        for (const genre of genres) {
            const res = await axios.get(
                "https://api.spotify.com/v1/search", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    params: {
                        q: `genre:${genre}`,
                        type: "artist",
                        market: "US",
                        limit: 20,
                        offset: Math.floor(Math.random() * 50)
                    }
                }
            );

            const artists = res.data.artists.items;

            artists.forEach(artist => {
                if (
                    artist.popularity >= 60 &&
                    !artistList.some(a => a.artistName === artist.name)
                ) {
                    artistList.push({
                        artistName: artist.name,
                        image: (artist.images && artist.images.length > 0) ?
                            artist.images[0].url : "./unknown.jpg", // fallback image
                        artistUrl: artist.external_urls.spotify,
                        artistGenres: (artist.genres && artist.genres.length > 0) ?
                            artist.genres.join(", ") : "Unknown",
                        totalFollowers: artist.followers.total,
                        popularity: artist.popularity
                    });
                }
            });
        }
    } catch (err) {
        console.error("Error fetching artists:", err.message);
    }

    return artistList
        .sort((a, b) => b.popularity - a.popularity)
        .slice(0, 40);
}




export async function getTracksByPreferences(preferences) {
    const token = await getSpotifyToken();
    console.log(preferences)

    const moodArtists = {
        happy: [
            "Dua Lipa", "Bruno Mars", "Katy Perry", "Taylor Swift", "Ed Sheeran",
            "Ariana Grande", "Justin Timberlake", "Shawn Mendes", "P!nk", "Maroon 5",
            "Kelly Clarkson", "OneRepublic", "Selena Gomez", "Miley Cyrus", "Jonas Brothers",
            "Charlie Puth", "Jessie J", "Kesha", "Meghan Trainor", "Tove Lo",
            "Avril Lavigne", "Shakira", "Camila Cabello", "Normani", "Little Mix",
            "Olivia Rodrigo", "Bebe Rexha", "Hailee Steinfeld", "Sia", "Christina Aguilera",
            "Demi Lovato", "Rita Ora", "Florence + The Machine", "Icona Pop", "Carly Rae Jepsen"
        ],
        chill: [
            "Lana Del Rey", "Khalid", "Billie Eilish", "John Mayer", "Norah Jones",
            "James Blake", "Snoh Aalegra", "Bon Iver", "H.E.R.", "Frank Ocean",
            "Lorde", "FKA Twigs", "Jorja Smith", "Banks", "Dermot Kennedy",
            "Angus & Julia Stone", "Rhye", "Leon Bridges", "Maggie Rogers", "Nick Drake",
            "Passenger", "Vance Joy", "Sara Bareilles", "Ben Howard", "Adele",
            "Sam Smith", "Phoebe Bridgers", "Fleet Foxes", "Iron & Wine", "Alexi Murdoch",
            "Norah Jones", "Cigarettes After Sex", "AURORA", "Zara Larsson", "Rex Orange County"
        ],
        sad: [
            "Adele", "Sam Smith", "Lewis Capaldi", "James Bay", "Sia",
            "Birdy", "Passenger", "John Legend", "Ellie Goulding", "Dermot Kennedy",
            "Coldplay", "Lana Del Rey", "Norah Jones", "Halsey", "Phoebe Bridgers",
            "James Morrison", "Tom Odell", "Snow Patrol", "Keane", "Mumford & Sons",
            "Sarah McLachlan", "Christina Perri", "Tracy Chapman", "Alicia Keys", "Foy Vance",
            "Billie Eilish", "Lewis Watson", "James Blunt", "Demi Lovato", "Shawn Mendes",
            "Ellie Rowsell", "Bon Iver", "Vance Joy", "Lauren Aquilina", "Birdy"
        ],
        energetic: [
            "Imagine Dragons", "David Guetta", "Calvin Harris", "BTS", "Black Eyed Peas",
            "Avicii", "Marshmello", "Pitbull", "The Chainsmokers", "Zedd",
            "Kygo", "DVBBS", "Martin Garrix", "Steve Aoki", "Major Lazer",
            "Sean Paul", "Shakira", "Flo Rida", "Jessie J", "Lady Gaga",
            "Justin Bieber", "Coldplay", "Selena Gomez", "Becky G", "Doja Cat",
            "Ariana Grande", "Bruno Mars", "Nicki Minaj", "OneRepublic", "Rihanna",
            "Beyoncé", "Katy Perry", "Tiësto", "LMFAO", "Icona Pop"
        ],
        dark: [
            "Halsey", "The Weeknd", "Marina", "Banks", "Billie Eilish",
            "Lorde", "FKA Twigs", "Kendrick Lamar", "Grimes", "Phoebe Bridgers",
            "Lana Del Rey", "Arctic Monkeys", "Nine Inch Nails", "Trent Reznor", "Depeche Mode",
            "Florence + The Machine", "M83", "Placebo", "Aurora", "Sevdaliza",
            "James Blake", "Chelsea Wolfe", "Portishead", "Fever Ray", "Crystal Castles",
            "Billie Marten", "Woodkid", "Soap&Skin", "Editors", "Trentemøller",
            "Massive Attack", "Bat for Lashes", "Coldplay", "Radiohead", "Radio Dept."
        ],
        romantic: [
            "Ed Sheeran", "Alicia Keys", "Shawn Mendes", "John Legend", "Sam Smith",
            "Norah Jones", "Michael Bublé", "Sara Bareilles", "James Morrison", "Coldplay",
            "Adele", "Christina Perri", "Boyz II Men", "Whitney Houston", "Elton John",
            "Frank Sinatra", "Celine Dion", "Mariah Carey", "Lionel Richie", "Bryan Adams",
            "Seal", "Khalid", "Beyoncé", "Rihanna", "Taylor Swift",
            "John Mayer", "James Blunt", "Mumford & Sons", "Sade", "Norah Jones",
            "Lana Del Rey", "Jack Johnson", "Passenger", "James Bay", "Tracy Chapman"
        ],
        party: [
            "Lady Gaga", "Pitbull", "Rihanna", "Dua Lipa", "Beyoncé",
            "Calvin Harris", "David Guetta", "Black Eyed Peas", "Katy Perry", "Shakira",
            "Major Lazer", "The Chainsmokers", "Avicii", "Marshmello", "Flo Rida",
            "Doja Cat", "Jason Derulo", "Jennifer Lopez", "LMFAO", "Nicki Minaj",
            "Bruno Mars", "Ariana Grande", "Miley Cyrus", "Selena Gomez", "Justin Bieber",
            "Icona Pop", "Kesha", "Tiësto", "Zedd", "Martin Garrix",
            "David Guetta", "Steve Aoki", "DJ Snake", "Pitbull", "Avicii"
        ]
    };

    const artists =
        moodArtists[preferences.mood] || ["Dua Lipa", "Taylor Swift"];

    const popularityMap = {
        popular: 70,
        mix: 50,
        underrated: 30
    };

    const popularityThreshold =
        popularityMap[preferences.popularity] || 50;

    const type =
        preferences.type;
    console.log("preferences received:", preferences);


    const results = [];
    const seen = new Set();

    const selectedArtists = artists
        .sort(() => Math.random() - 0.5)
        .slice(0, 10);

    for (const artist of selectedArtists) {
        try {
            const res = await axios.get(
                "https://api.spotify.com/v1/search", {
                    headers: { Authorization: `Bearer ${token}` },
                    params: {
                        q: `artist:"${artist}"`,
                        type: type,
                        limit: 20,
                        market: "US"
                    }
                }
            );

            const items =
                type === "album" ?
                res.data.albums.items :
                res.data.tracks.items;

            for (const item of items) {

                if (type === "track") {
                    if (item.popularity < popularityThreshold) continue;

                    const key =
                        `${item.name}-${item.artists.map(a => a.name).join(",")}`;

                    if (seen.has(key)) continue;

                    results.push({
                        trackName: item.name,
                        artistName: item.artists.map(a => a.name).join(", "),
                        albumName: item.album.name || "Single",
                        image: item.album.images[0].url || "/img/unknown.jpg",
                        url: item.external_urls.spotify
                    });

                    seen.add(key);
                } else {
                    const key =
                        `${item.name.toLowerCase()}-${item.artists[0].name.toLowerCase()}`;

                    if (seen.has(key)) continue;

                    results.push({
                        albumName: item.name,
                        artistName: item.artists.map(a => a.name).join(", "),
                        releaseDate: item.release_date,
                        totalTracks: item.total_tracks,
                        albumUrl: item.external_urls.spotify,
                        image: item.images[0].url || "/img/unknown.jpg",
                        albumId: item.id
                    });

                    seen.add(key);
                }
            }

        } catch (err) {
            console.error(
                `Error fetching for ${artist}:`,
                err.response.data || err.message
            );
        }
    }

    return results.sort(() => Math.random() - 0.5);
}