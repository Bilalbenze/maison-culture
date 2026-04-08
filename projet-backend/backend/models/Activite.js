const mongoose = require('mongoose')

const ActiviteSchema = new mongoose.Schema({
  titre:       { type: String, required: true },
  description: { type: String, required: true },
  categorie:   { type: String, required: true },
  icon:        { type: String, default: '🎭' },
  places:      { type: Number, required: true, min: 1 },
  inscrits:    { type: Number, default: 0 },
  tarif:       { type: Number, default: 0 },
  statut:      { type: String, enum: ['active', 'complète', 'suspendue'], default: 'active' },
}, { timestamps: true })

module.exports = mongoose.model('Activite', ActiviteSchema)
