import { expect } from 'chai';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../src/app.js';
import { userModel } from '../src/dao/models/user.model.js';
import { petModel } from '../src/dao/models/pet.model.js';
import { adoptionModel } from '../src/dao/models/adoption.model.js';

describe('Tests funcionales para /api/adoptions', function () {
  this.timeout(10000);
  let testUser;
  let testPet;
  let createdAdoptionId;

  before(async () => {
    if (mongoose.connection.readyState === 0 && process.env.MONGO_URL) {
      await mongoose.connect(process.env.MONGO_URL);
    }

    testUser = await userModel.create({
      first_name: 'Test',
      last_name: 'Usuario',
      email: `test_${Date.now()}@correo.com`,
      age: 28,
      password: 'hashedpassword123',
      role: 'user',
      pets: []
    });

    testPet = await petModel.create({
      name: 'Firulais',
      specie: 'dog',
      adopted: false
    });
  });

  after(async () => {
    if (createdAdoptionId) {
      await adoptionModel.findByIdAndDelete(createdAdoptionId);
    }
    if (testUser) {
      await userModel.findByIdAndDelete(testUser._id);
    }
    if (testPet) {
      await petModel.findByIdAndDelete(testPet._id);
    }
  });

  it('GET /api/adoptions debe devolver estado 200 y un array de adopciones', async () => {
    const res = await request(app).get('/api/adoptions');
    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('status', 'success');
    expect(res.body.payload).to.be.an('array');
  });

  it('POST /api/adoptions debe fallar con 400 si faltan datos o IDs inválidos', async () => {
    const res = await request(app).post('/api/adoptions').send({ uid: '123-invalido' });
    expect(res.status).to.equal(400);
    expect(res.body).to.have.property('status', 'error');
  });

  it('POST /api/adoptions debe devolver 404 si el usuario o mascota no existe', async () => {
    const nonExistentId = new mongoose.Types.ObjectId().toString();
    const res = await request(app).post('/api/adoptions').send({
      uid: nonExistentId,
      pid: testPet._id.toString()
    });
    expect(res.status).to.equal(404);
    expect(res.body).to.have.property('status', 'error');
  });

  it('POST /api/adoptions debe crear una adopción válida con estado 201', async () => {
    const res = await request(app).post('/api/adoptions').send({
      uid: testUser._id.toString(),
      pid: testPet._id.toString()
    });
    expect(res.status).to.equal(201);
    expect(res.body).to.have.property('status', 'success');
    expect(res.body.payload).to.have.property('_id');
    createdAdoptionId = res.body.payload._id;
  });

  it('GET /api/adoptions/:aid debe devolver 400 si el ID no es válido', async () => {
    const res = await request(app).get('/api/adoptions/id-no-valido');
    expect(res.status).to.equal(400);
  });

  it('GET /api/adoptions/:aid debe devolver 404 si no existe una adopción con ese ID', async () => {
    const fakeId = new mongoose.Types.ObjectId().toString();
    const res = await request(app).get(`/api/adoptions/${fakeId}`);
    expect(res.status).to.equal(404);
  });

  it('DELETE /api/adoptions/:aid debe eliminar la adopción creada y devolver 200', async () => {
    const res = await request(app).delete(`/api/adoptions/${createdAdoptionId}`);
    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('status', 'success');
    createdAdoptionId = null;
  });
});