const express = require('express');
const path = require('path');

// TODO: Import your controllers from ./controllers/petControllers.js
const {
  createPet,
  listPets,
  getPet,
  updatePet,
  deletePet,
} = require('./controllers/petControllers');

const app = express();

/////////////////////
// Middleware
/////////////////////

// TODO: Create a logRoutes middleware function that logs the method and
// originalUrl of every incoming request, along with the current time.
const logRoutes = (req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl}`);
  next();
};

app.use(logRoutes);
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));


/////////////////////
// Endpoints
/////////////////////

// TODO: Define RESTful endpoints for managing pets.
app.post('/api/pets', createPet);
app.get('/api/pets', listPets);
app.get('/api/pets/:id', getPet);
app.patch('/api/pets/:id', updatePet);
app.delete('/api/pets/:id', deletePet);


const port = 8080;
app.listen(port, () => console.log(`Server is running at http://localhost:${port}`));
