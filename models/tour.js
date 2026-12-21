const mongoose = require('mongoose');

// EMBEDDING: Sub-dokumen itinerary disimpan langsung di dalam Tour
const itinerarySchema = new mongoose.Schema({
  day: { type: Number, required: true },
  title: { type: String, required: true },
  activity: { type: String, required: true }
}, { _id: false });

const tourSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  duration: {
    type: Number,
    required: true
  },
  // REFERENCING: Menghubungkan Tour ke Category menggunakan ObjectId
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  itinerary: [itinerarySchema]
}, { timestamps: true });

module.exports = mongoose.model('Tour', tourSchema);
