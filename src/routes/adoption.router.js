import { Router } from 'express';
import mongoose from 'mongoose';
import { adoptionModel } from '../dao/models/adoption.model.js';
import { userModel } from '../dao/models/user.model.js';
import { petModel } from '../dao/models/pet.model.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const adoptions = await adoptionModel.find().populate('owner pet');
    res.status(200).json({ status: 'success', payload: adoptions });
  } catch (error) {
    res.status(500).json({ status: 'error', error: error.message });
  }
});

router.get('/:aid', async (req, res) => {
  try {
    const { aid } = req.params;
    if (!mongoose.Types.ObjectId.isValid(aid)) {
      return res.status(400).json({ status: 'error', error: 'ID de adopción inválido' });
    }
    const adoption = await adoptionModel.findById(aid).populate('owner pet');
    if (!adoption) {
      return res.status(404).json({ status: 'error', error: 'Adopción no encontrada' });
    }
    res.status(200).json({ status: 'success', payload: adoption });
  } catch (error) {
    res.status(500).json({ status: 'error', error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { uid, pid } = req.body;
    if (!uid || !pid || !mongoose.Types.ObjectId.isValid(uid) || !mongoose.Types.ObjectId.isValid(pid)) {
      return res.status(400).json({ status: 'error', error: 'Debes enviar uid y pid válidos' });
    }

    const user = await userModel.findById(uid);
    if (!user) {
      return res.status(404).json({ status: 'error', error: 'Usuario no encontrado' });
    }

    const pet = await petModel.findById(pid);
    if (!pet) {
      return res.status(404).json({ status: 'error', error: 'Mascota no encontrada' });
    }

    if (pet.adopted) {
      return res.status(400).json({ status: 'error', error: 'La mascota ya fue adoptada' });
    }

    pet.adopted = true;
    pet.owner = user._id;
    await pet.save();

    user.pets.push(pet._id);
    await user.save();

    const newAdoption = await adoptionModel.create({ owner: user._id, pet: pet._id });
    res.status(201).json({ status: 'success', payload: newAdoption });
  } catch (error) {
    res.status(500).json({ status: 'error', error: error.message });
  }
});

router.delete('/:aid', async (req, res) => {
  try {
    const { aid } = req.params;
    if (!mongoose.Types.ObjectId.isValid(aid)) {
      return res.status(400).json({ status: 'error', error: 'ID de adopción inválido' });
    }
    const deleted = await adoptionModel.findByIdAndDelete(aid);
    if (!deleted) {
      return res.status(404).json({ status: 'error', error: 'Adopción no encontrada' });
    }
    res.status(200).json({ status: 'success', message: 'Adopción eliminada', payload: deleted });
  } catch (error) {
    res.status(500).json({ status: 'error', error: error.message });
  }
});

export default router;