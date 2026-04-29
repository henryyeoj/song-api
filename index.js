const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let songs = [
  { id: 1, title: "Cherry On Top", artist: "BINI", genre: "P-Pop", videoUrl: "https://youtu.be/wufUX5P2Ds8?si=sWueROlyW0OUb_Xf" },
  { id: 2, title: "Multo", artist: "Cup of Joe", genre: "OPM Pop", videoUrl: "https://youtu.be/B33a8YkS-hU?si=nVCYuiVKbJo5rpnL" },
  { id: 3, title: "Tahanan", artist: "El Manu", genre: "OPM Indie", videoUrl: "https://youtu.be/KA0qGkoKarQ?si=luZJVBGP7Et1HHmt" },
  { id: 4, title: "Dilaw", artist: "Maki", genre: "OPM Pop", videoUrl: "https://youtu.be/L215z9C4Zd8?si=72RupU2ap96eNTh0" },
  { id: 5, title: "Moonlight", artist: "SB19 ft. Ian Asher", genre: "P-Pop", videoUrl: "https://youtu.be/6njVSWl_8yw?si=SoXIJuchLxwXMBCQ" },
  { id: 6, title: "Sining", artist: "Dionela ft. Jay R", genre: "R&B/Soul", videoUrl: "https://youtu.be/K2GNBzWRXWE?si=NjCARaHnEQ8apOzx" },
  { id: 7, title: "Pantropiko", artist: "BINI", genre: "P-Pop", videoUrl: "https://youtu.be/uIt9-k3Fc5M?si=Q9mBhzxFIgdMO5Qf" },
  { id: 8, title: "Kalapastangan", artist: "Fitterkarma", genre: "OPM Rock", videoUrl: "https://youtu.be/cb9gPI11ZL0?si=irAv6kqJBpQzNnVh" },
  { id: 9, title: "Lifetime", artist: "Ben&ben", genre: "OPM Ballad", videoUrl: "hhttps://youtu.be/Vd4E1wBRhdA?si=8CApWuQujGrABkiM" },
  { id: 10, title: "Palagi", artist: "TJxKZ", genre: "Hip-Hop", videoUrl: "https://youtu.be/l5NQx0Ze6Mk?si=2gQ4UPlyJLuibrfC" },
  { id: 11, title: "Die With A Smile", artist: "Lady Gaga & Bruno Mars", genre: "Pop", videoUrl: "https://youtu.be/kPa7bsKwL-c?si=YihmJDwlwf4nHW9w" },
  { id: 12, title: "Birds of a Feather", artist: "Billie Eilish", genre: "Alternative", videoUrl: "https://youtu.be/V9PVRfjEBTI?si=SlmejTFoMd7RBXKK" },
  { id: 13, title: "Espresso", artist: "Sabrina Carpenter", genre: "Pop", videoUrl: "https://youtu.be/b7kmP1fsGg8?si=aJK38PstP0l5OSP2" },
  { id: 14, title: "Fortnight", artist: "Taylor Swift ft. Post Malone", genre: "Synth-Pop", videoUrl: "https://youtu.be/b7kmP1fsGg8?si=aJK38PstP0l5OSP2" },
  { id: 15, title: "Not Like Us", artist: "Kendrick Lamar", genre: "Hip-Hop", videoUrl: "https://youtu.be/T6eK-2OQtew?si=WfsVo09hiYX6vmoY" },
  { id: 16, title: "Good Luck, Babe!", artist: "Chappell Roan", genre: "Pop", videoUrl: "https://youtu.be/U_Lz_MG35hM?si=3EJb4x4ItWV227Yn" },
  { id: 17, title: "Beautiful Things", artist: "Benson Boone", genre: "Pop Rock", videoUrl: "https://youtu.be/Oa_RSwwpPaA?si=F12CysQDiCW1G-fr" },
  { id: 18, title: "Stick Season", artist: "Noah Kahan", genre: "Folk-Pop", videoUrl: "https://youtu.be/iWG6apzIWAk?si=eWLcSym1T_86JLKW" },
  { id: 19, title: "Eenie Meenie ", artist: "Sean Kingston, Justin Bieber", genre: "Pop", videoUrl: "https://youtu.be/prmmCg5bKxA?si=v0mxUM_ue5L0yt3f" },
  { id: 20, title: "Beauty and a Beat (2026 Live)", artist: "Justin Bieber", genre: "Pop", videoUrl: "https://youtu.be/Ys7-6_t7OEQ?si=QGqFOOHr_yggxZV7" }
];

let nextId = 21;

app.get('/:username/songs', (req, res) => {
  res.json(songs);
});

app.get('/:username/songs/:id', (req, res) => {
  const song = songs.find(s => s.id === parseInt(req.params.id));
  if (!song) return res.status(404).json({ message: 'Song not found' });
  res.json(song);
});

app.post('/:username/songs', (req, res) => {
  const { title, artist, genre, videoUrl } = req.body;
  const song = { id: nextId++, title, artist, genre, videoUrl };
  songs.push(song);
  res.status(201).json(song);
});

app.put('/:username/songs/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = songs.findIndex(s => s.id === id);
  if (index === -1) return res.status(404).json({ message: 'Song not found' });
  songs[index] = { id, ...req.body };
  res.json(songs[index]);
});

app.delete('/:username/songs/:id', (req, res) => {
  const index = songs.findIndex(s => s.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Song not found' });
  songs.splice(index, 1);
  res.json({ message: 'Song deleted' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));