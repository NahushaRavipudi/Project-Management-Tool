const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  // optional: allow customizing board columns per project
  columns: [{
    key: String,
    title: String,
    order: Number
  }]
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);