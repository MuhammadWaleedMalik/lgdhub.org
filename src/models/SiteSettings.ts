import mongoose from 'mongoose';

const SiteSettingsSchema = new mongoose.Schema({
  contactEmail: { type: String, default: 'sales@lgdtrade.com' },
  contactPhone: { type: String, default: '+1 (678) 866-1515' },
  companyName: { type: String, default: 'Dianet Technologies LLC' },
  address: { type: String, default: '108 OGDEN AVE APT 201, JERSEY CITY, NEW JERSEY, Zip Code: 07307' },
  updatedAt: { type: Date, default: Date.now },
});

const SiteSettings = mongoose.models.SiteSettings || mongoose.model('SiteSettings', SiteSettingsSchema);

export default SiteSettings;
