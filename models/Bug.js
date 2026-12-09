const mongoose = require('mongoose');

const bugSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  severity: {
    type: String,
    enum: ['leve', 'grave', 'crítico'],
    default: 'leve'
  },
  solved: { type: Boolean, default: false },
  date: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Bug', bugSchema);
