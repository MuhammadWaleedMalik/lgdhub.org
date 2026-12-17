import mongoose from 'mongoose';

const PackageSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userEmail: { type: String, required: true },
  planName: { type: String, enum: ['basic', 'standard', 'premium'], required: true },
  billing: { type: String, enum: ['monthly', 'annual'], required: true },
  price: { type: Number, required: true },
  status: { type: String, enum: ['active', 'seized', 'cancelled'], default: 'active' },
  cardHolder: { type: String, select: false },
  cardLast4: { type: String, select: false },
  cardExpiry: { type: String, select: false },
  createdAt: { type: Date, default: Date.now },
});

const Package = mongoose.models.Package || mongoose.model('Package', PackageSchema);

export default Package;
