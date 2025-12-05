import express from 'express';
import cors from 'cors';
import Joi from 'joi';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://soundescape:soundescape123@cluster0.mongodb.net/soundescape?retryWrites=true&w=majority';

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

const albumSchema = new mongoose.Schema({
  title: { type: String, required: true, minlength: 1, maxlength: 100 },
  artist: { type: String, required: true, minlength: 1, maxlength: 100 },
  genre: { type: String, required: true, minlength: 1, maxlength: 50 },
  year: { type: Number, required: true, min: 1900, max: new Date().getFullYear() },
  image: { type: String, required: true },
  description: { type: String, required: true, minlength: 10, maxlength: 500 },
  rating: { type: Number, required: true, min: 1, max: 5 },
  tracks: { type: Number, required: true, min: 1 },
  duration: { type: String, required: true, match: /^\d{1,3}:\d{2}$/ },
  createdAt: { type: Date, default: Date.now }
});

const Album = mongoose.model('Album', albumSchema);

const albumValidationSchema = Joi.object({
  title: Joi.string().min(1).max(100).required(),
  artist: Joi.string().min(1).max(100).required(),
  genre: Joi.string().min(1).max(50).required(),
  year: Joi.number().integer().min(1900).max(new Date().getFullYear()).required(),
  image: Joi.string().min(10).required(),
  description: Joi.string().min(10).max(500).required(),
  rating: Joi.number().min(1).max(5).required(),
  tracks: Joi.number().integer().min(1).required(),
  duration: Joi.string().pattern(/^\d{1,3}:\d{2}$/).required()
});

app.get('/api/albums', async (req, res) => {
  try {
    const albums = await Album.find().sort({ createdAt: -1 });
    res.json(albums);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch albums' });
  }
});

app.get('/api/albums/:id', async (req, res) => {
  try {
    const album = await Album.findById(req.params.id);
    if (!album) return res.status(404).json({ error: 'Album not found' });
    res.json(album);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch album' });
  }
});

app.post('/api/albums', async (req, res) => {
  const { error, value } = albumValidationSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  try {
    const newAlbum = new Album(value);
    await newAlbum.save();
    res.status(201).json(newAlbum);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create album' });
  }
});

app.put('/api/albums/:id', async (req, res) => {
  const { error, value } = albumValidationSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  try {
    const album = await Album.findByIdAndUpdate(req.params.id, value, { new: true, runValidators: true });
    if (!album) return res.status(404).json({ error: 'Album not found' });
    res.json(album);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update album' });
  }
});

app.delete('/api/albums/:id', async (req, res) => {
  try {
    const album = await Album.findByIdAndDelete(req.params.id);
    if (!album) return res.status(404).json({ error: 'Album not found' });
    res.json({ message: 'Album deleted successfully', album });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete album' });
  }
});

app.listen(PORT, () => {
  console.log('SoundScape API running on port ' + PORT);
});

