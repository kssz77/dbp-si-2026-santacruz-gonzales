const express = require('express');
const app = express();
const PORT = 3000;
const lugares = [];

app.use(express.json());
app.use(express.static('public'));

//reto 2
app.post('/lugares', (req, res) => {
  const nuevoLugar = {
    lat: req.body.lat,
    lng: req.body.lng
  };
  lugares.push(nuevoLugar);
  res.status(201).json(nuevoLugar);
});

//reto 3
app.get('/lugares', (req, res) => {
  res.json(lugares);
});

app.listen(PORT, () => {
        console.log(`Servidor en http://localhost:${PORT}`);
});

