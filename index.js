const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let songs = [
  { id: 1, title: "Bohemian Rhapsody", artist: "Queen", genre: "Rock" },
  { id: 2, title: "Shape of You", artist: "Ed Sheeran", genre: "Pop" },
  { id: 3, title: "Blinding Lights", artist: "The Weeknd", genre: "Pop" }
];

let nextId = 4;

// GET all songs
app.get('/:username/songs', (req, res) => {
  res.json(songs);
});

// GET single song
app.get('/:username/songs/:id', (req, res) => {
  const song = songs.find(s => s.id === parseInt(req.params.id));
  if (!song) return res.status(404).json({ message: 'Song not found' });
  res.json(song);
});

// POST create song
app.post('/:username/songs', (req, res) => {
  const { title, artist, genre } = req.body;
  const song = { id: nextId++, title, artist, genre };
  songs.push(song);
  res.status(201).json(song);
});

// PUT update song
app.put('/:username/songs/:id', (req, res) => {
  const index = songs.findIndex(s => s.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Song not found' });
  songs[index] = { id: parseInt(req.params.id), ...req.body };
  res.json(songs[index]);
});

// DELETE song
app.delete('/:username/songs/:id', (req, res) => {
  const index = songs.findIndex(s => s.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Song not found' });
  songs.splice(index, 1);
  res.json({ message: 'Song deleted' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));