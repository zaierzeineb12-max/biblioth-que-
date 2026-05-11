const mongoose = require('mongoose');

const livreSchema = new mongoose.Schema({
  titre: {
    type: String,
    required: [true, 'Le titre est obligatoire'],
    trim: true
  },
  auteur: {
    type: String,
    required: [true, 'L\'auteur est obligatoire'],
    trim: true
  },
  categorie: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Categorie',
    required: [true, 'La catégorie est obligatoire']
  },
  description: {
    type: String,
    trim: true
  },
  annee: {
    type: Number
  },
  disponible: {
    type: Boolean,
    default: true
  },
  image: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('Livre', livreSchema);