import mongoose from 'mongoose';

const PackageSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userEmail: { type: String, required: true },
  planName: { type: String, enum: ['basic', 'standard', 'premium'], required: true },
  billing: { type: String, enum: ['monthly', 'annual'], required: true },
  price: { type: Number, required: true },
  status: { type: String, enum: ['active', 'seized', 'cancelled'], default: 'active' },
  cardHolder: { type: String, required: true },
  cardLast4: { type: String, required: true },
  cardExpiry: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const Package = mongoose.models.Package || mongoose.model('Package', PackageSchema);

export default Package;
