const mongoose = require('mongoose')
const bcrypt   = require('bcryptjs')

const UserSchema = new mongoose.Schema({
  nom:           { type: String, required: true, trim: true },
  prenom:        { type: String, required: true, trim: true },
  email:         { type: String, required: true, unique: true, lowercase: true },
  motDePasse:    { type: String, required: true, minlength: 6 },
  telephone:     { type: String, default: '' },
  dateNaissance: { type: Date },
  role:          { type: String, enum: ['abonné', 'admin'], default: 'abonné' },
  statut:        { type: String, enum: ['actif', 'bloqué'], default: 'actif' },
}, { timestamps: true })

UserSchema.pre('save', async function(next) {
  if (!this.isModified('motDePasse')) return next()
  this.motDePasse = await bcrypt.hash(this.motDePasse, 12)
  next()
})

UserSchema.methods.comparePassword = function(candidat) {
  return bcrypt.compare(candidat, this.motDePasse)
}

module.exports = mongoose.model('User', UserSchema)
