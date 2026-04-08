const mongoose = require('mongoose')

const InscriptionSchema = new mongoose.Schema({
  utilisateur: { type: mongoose.Schema.Types.ObjectId, ref: 'User',     required: true },
  activite:    { type: mongoose.Schema.Types.ObjectId, ref: 'Activite', required: true },
  statut:      { type: String, enum: ['en attente', 'confirmée', 'annulée'], default: 'en attente' },
}, { timestamps: true })

InscriptionSchema.index({ utilisateur: 1, activite: 1 }, { unique: true })

module.exports = mongoose.model('Inscription', InscriptionSchema)
