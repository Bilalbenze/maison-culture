const express = require('express')
const router  = express.Router()
const User    = require('../models/User')
const { protect, adminOnly } = require('../middleware/auth')

// GET /api/users — Admin
router.get('/', protect, adminOnly, async (req, res) => {
  const users = await User.find().select('-motDePasse').sort({ createdAt: -1 })
  res.json(users)
})

// GET /api/users/me
router.get('/me', protect, (req, res) => res.json(req.user))

// PUT /api/users/:id
router.put('/:id', protect, async (req, res) => {
  try {
    if (req.user.role !== 'admin' && req.user._id.toString() !== req.params.id)
      return res.status(403).json({ message: 'Non autorisé.' })
    const updates = { nom: req.body.nom, prenom: req.body.prenom, telephone: req.body.telephone }
    if (req.user.role === 'admin') {
      if (req.body.statut) updates.statut = req.body.statut
      if (req.body.role)   updates.role   = req.body.role
    }
    const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true }).select('-motDePasse')
    res.json({ message: 'Mis à jour.', user })
  } catch (err) { res.status(500).json({ message: 'Erreur serveur.' }) }
})

// DELETE /api/users/:id — Admin
router.delete('/:id', protect, adminOnly, async (req, res) => {
  await User.findByIdAndDelete(req.params.id)
  res.json({ message: 'Utilisateur supprimé.' })
})

module.exports = router
