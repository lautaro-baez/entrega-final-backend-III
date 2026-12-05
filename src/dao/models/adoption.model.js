import mongoose from 'mongoose';

const adoptionSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'Users', required: true },
  pet: { type: mongoose.Schema.Types.ObjectId, ref: 'Pets', required: true },
  adoptedAt: { type: Date, default: Date.now }
});

export const adoptionModel = mongoose.model('Adoptions', adoptionSchema);