const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  avatarUrl: { type: String },
  role: { type: String, enum: ['member', 'admin', 'guest'], default: 'member' }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);