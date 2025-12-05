import express from 'express';
import cors from 'cors';
import Joi from 'joi';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Albums data - represents music albums/tracks
let albums = [
  {
    _id: 1,
    title: "Dark Side of the Moon",
    artist: "Pink Floyd",
    genre: "Progressive Rock",
    year: 1973,
    image: "https://upload.wikimedia.org/wikipedia/en/3/3b/Dark_Side_of_the_Moon.png",
    description: "A concept album that explores themes of conflict, greed, time, death, and mental illness.",
    rating: 5,
    tracks: 10,
    duration: "42:49"
  },
  {
    _id: 2,
    title: "Kind of Blue",
    artist: "Miles Davis",
    genre: "Jazz",
    year: 1959,
    image: "https://upload.wikimedia.org/wikipedia/en/9/9c/MilesDavisKindofBlue.jpg",
    description: "Regarded as one of the greatest jazz albums of all time, featuring modal jazz compositions.",
    rating: 5,
    tracks: 5,
    duration: "45:44"
  },
  {
    _id: 3,
    title: "To Pimp a Butterfly",
    artist: "Kendrick Lamar",
    genre: "Hip-Hop",
    year: 2015,
    image: "https://upload.wikimedia.org/wikipedia/en/f/f6/Kendrick_Lamar_-_To_Pimp_a_Butterfly.png",
    description: "A powerful exploration of racial inequality, depression, and institutional discrimination.",
    rating: 5,
    tracks: 16,
    duration: "78:48"
  },
  {
    _id: 4,
    title: "Random Access Memories",
    artist: "Daft Punk",
    genre: "Electronic",
    year: 2013,
    image: "https://upload.wikimedia.org/wikipedia/en/a/a7/Random_Access_Memories.jpg",
    description: "A tribute to late 1970s and early 1980s American music, featuring live instrumentation.",
    rating: 5,
    tracks: 13,
    duration: "74:24"
  },
  {
    _id: 5,
    title: "Abbey Road",
    artist: "The Beatles",
    genre: "Rock",
    year: 1969,
    image: "https://upload.wikimedia.org/wikipedia/en/4/42/Beatles_-_Abbey_Road.jpg",
    description: "The Beatles' eleventh studio album and the last they recorded together.",
    rating: 5,
    tracks: 17,
    duration: "47:23"
  },
  {
    _id: 6,
    title: "Thriller",
    artist: "Michael Jackson",
    genre: "Pop",
    year: 1982,
    image: "https://upload.wikimedia.org/wikipedia/en/5/55/Michael_Jackson_-_Thriller.png",
    description: "The best-selling album of all time, blending pop, rock, funk, and R&B.",
    rating: 5,
    tracks: 9,
    duration: "42:19"
  },
  {
    _id: 7,
    title: "The Miseducation of Lauryn Hill",
    artist: "Lauryn Hill",
    genre: "R&B/Hip-Hop",
    year: 1998,
    image: "https://upload.wikimedia.org/wikipedia/en/5/5f/Lauryn_Hill_-_The_Miseducation_of_Lauryn_Hill.png",
    description: "A groundbreaking fusion of R&B, hip-hop, soul, and reggae exploring love and social issues.",
    rating: 5,
    tracks: 14,
    duration: "77:33"
  },
  {
    _id: 8,
    title: "Nevermind",
    artist: "Nirvana",
    genre: "Grunge/Rock",
    year: 1991,
    image: "https://upload.wikimedia.org/wikipedia/en/b/b7/NirvanaNevermindalbumcover.jpg",
    description: "The album that brought grunge and alternative rock into the mainstream.",
    rating: 5,
    tracks: 12,
    duration: "42:38"
  },
  {
    _id: 9,
    title: "Back to Black",
    artist: "Amy Winehouse",
    genre: "Soul/R&B",
    year: 2006,
    image: "https://upload.wikimedia.org/wikipedia/en/7/74/Amy_Winehouse_-_Back_to_Black.png",
    description: "A modern soul masterpiece exploring themes of love, heartbreak, and addiction.",
    rating: 5,
    tracks: 11,
    duration: "35:27"
  },
  {
    _id: 10,
    title: "good kid, m.A.A.d city",
    artist: "Kendrick Lamar",
    genre: "Hip-Hop",
    year: 2012,
    image: "https://upload.wikimedia.org/wikipedia/en/7/74/Kendrick_Lamar_Good_Kid_m.A.A.d_City.jpg",
    description: "A cinematic concept album depicting Kendrick's experiences growing up in Compton.",
    rating: 5,
    tracks: 12,
    duration: "68:25"
  }
];

// Joi validation schema for albums
const albumSchema = Joi.object({
  title: Joi.string().min(1).max(100).required(),
  artist: Joi.string().min(1).max(100).required(),
  genre: Joi.string().min(1).max(50).required(),
  year: Joi.number().integer().min(1900).max(new Date().getFullYear()).required(),
  image: Joi.string().uri().required(),
  description: Joi.string().min(10).max(500).required(),
  rating: Joi.number().min(1).max(5).required(),
  tracks: Joi.number().integer().min(1).required(),
  duration: Joi.string().pattern(/^\d{1,3}:\d{2}$/).required()
});

// GET all albums
app.get('/api/albums', (req, res) => {
  res.json(albums);
});

// GET single album by ID
app.get('/api/albums/:id', (req, res) => {
  const album = albums.find(a => a._id === parseInt(req.params.id));
  if (!album) {
    return res.status(404).json({ error: 'Album not found' });
  }
  res.json(album);
});

// POST new album
app.post('/api/albums', (req, res) => {
  const { error, value } = albumSchema.validate(req.body);
  
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  
  const newAlbum = {
    _id: albums.length > 0 ? Math.max(...albums.map(a => a._id)) + 1 : 1,
    ...value
  };
  
  albums.push(newAlbum);
  res.status(201).json(newAlbum);
});

// PUT (update) album
app.put('/api/albums/:id', (req, res) => {
  const album = albums.find(a => a._id === parseInt(req.params.id));
  
  if (!album) {
    return res.status(404).json({ error: 'Album not found' });
  }
  
  const { error, value } = albumSchema.validate(req.body);
  
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  
  Object.assign(album, value);
  res.json(album);
});

// DELETE album
app.delete('/api/albums/:id', (req, res) => {
  const index = albums.findIndex(a => a._id === parseInt(req.params.id));
  
  if (index === -1) {
    return res.status(404).json({ error: 'Album not found' });
  }
  
  const deletedAlbum = albums.splice(index, 1)[0];
  res.json({ message: 'Album deleted successfully', album: deletedAlbum });
});

// Start server
app.listen(PORT, () => {
  console.log(`SoundScape API running on port ${PORT}`);
});
