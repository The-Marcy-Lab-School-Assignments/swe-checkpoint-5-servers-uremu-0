// TODO: Import the Pet model

const petModel = require('../models/petModel');

const isMissingName = (name) => typeof name !== 'string' || name.trim() === '';


// TODO: Implement each controller function.
// Each controller should:
//   - Parse any needed data from req.params or req.body
//   - Call the appropriate Pet model method
//   - Send the appropriate response with the correct status code

module.exports.createPet = (req, res) => {

  // Parse the name from req.body
  // If name is missing, send a 400 response with an error message
  // Otherwise, create the pet and send a 201 response

  const { name } = req.body;

  if (isMissingName(name)) {
    return res.status(400).json({ message: 'Name is required' });
  }

  const newPet = petModel.create(name.trim());
  return res.status(201).json(newPet);
};

module.exports.listPets = (req, res) => {

  // Get all pets and send them

  const pets = petModel.list();
  return res.status(200).json(pets);
};

module.exports.getPet = (req, res) => {

  // Parse the id from req.params (remember to convert to a Number!)
  // If the pet is not found, send a 404 response with an error message
  // Otherwise, send the pet

  const id = Number(req.params.id);
  const pet = petModel.find(id);

  if (!pet) {
    return res.status(404).json({ message: 'Pet is not found' });
  }

  return res.status(200).json(pet);
};

module.exports.updatePet = (req, res) => {

  // Parse the id from req.params and the name from req.body
  // If name is missing, send a 400 response
  // If the pet is not found, send a 404 response
  // Otherwise, send the updated pet

  const id = Number(req.params.id);
  const { name } = req.body;

  if (isMissingName(name)) {
    return res.status(400).json({ message: 'Name is required' });
  }

  const updatedPet = petModel.update(id, name.trim());
  if (!updatedPet) {
    return res.status(404).json({ message: 'Pet is not found' });
  }

  return res.status(200).json(updatedPet);
};

module.exports.deletePet = (req, res) => {
  // Parse the id from req.params
  // If the pet is not found, send a 404 response
  // Otherwise, send the deleted pet

  const id = Number(req.params.id);
  const deletedPet = petModel.destroy(id);

  if (!deletedPet) {
    return res.status(404).json({ message: 'Pet is not found' });
  }

  return res.status(200).json(deletedPet);
};
