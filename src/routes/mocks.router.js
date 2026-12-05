import { Router } from 'express';
import { faker } from '@faker-js/faker';
import bcrypt from 'bcrypt';
import mongoose from 'mongoose';
import { userModel } from '../dao/models/user.model.js';
import { petModel } from '../dao/models/pet.model.js';

const router = Router();

const generateMockUsers = async (count) => {
  const users = [];
  const hashedPassword = await bcrypt.hash('coder123', 10);

  for (let i = 0; i < count; i++) {
    users.push({
      _id: new mongoose.Types.ObjectId(), 
      first_name: faker.person.firstName(),
      last_name: faker.person.lastName(),
      email: faker.internet.email(),
      age: faker.number.int({ min: 18, max: 65 }),
      password: hashedPassword,
      role: Math.random() > 0.5 ? 'admin' : 'user',
      pets: [] 
    });
  }
  return users;
};

const generateMockPets = (count) => {
  const pets = [];
  for (let i = 0; i < count; i++) {
    pets.push({
      name: faker.animal.dog(),
      specie: 'dog',
      birthDate: faker.date.past(),
      adopted: false,
      image: faker.image.url()
    });
  }
  return pets;
};

router.get('/mockingpets', (req, res) => {
  const pets = generateMockPets(50);
  res.json({ status: 'success', payload: pets });
});

router.get('/mockingusers', async (req, res) => {
  try {
    const users = await generateMockUsers(50);
    res.json({ status: 'success', payload: users });
  } catch (error) {
    res.status(500).json({ status: 'error', error: error.message });
  }
});

router.post('/generateData', async (req, res) => {
  try {
    const { users = 0, pets = 0 } = req.body;

    const mockUsers = await generateMockUsers(Number(users));
    const cleanUsers = mockUsers.map(({ _id, ...rest }) => rest);

    const mockPets = generateMockPets(Number(pets));

    let insertedUsers = [];
    let insertedPets = [];

    if (cleanUsers.length > 0) {
      insertedUsers = await userModel.insertMany(cleanUsers);
    }
    if (mockPets.length > 0) {
      insertedPets = await petModel.insertMany(mockPets);
    }

    res.json({
      status: 'success',
      message: 'Datos generados e insertados correctamente en la base de datos',
      insertedCounts: {
        users: insertedUsers.length,
        pets: insertedPets.length
      }
    });
  } catch (error) {
    res.status(500).json({ status: 'error', error: error.message });
  }
});

router.get('/users', async (req, res) => {
  try {
    const users = await userModel.find();
    res.json({ status: 'success', payload: users });
  } catch (error) {
    res.status(500).json({ status: 'error', error: error.message });
  }
});

router.get('/pets', async (req, res) => {
  try {
    const pets = await petModel.find();
    res.json({ status: 'success', payload: pets });
  } catch (error) {
    res.status(500).json({ status: 'error', error: error.message });
  }
});

export default router;