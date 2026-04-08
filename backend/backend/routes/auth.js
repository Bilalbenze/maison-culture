const express = require('express')
const router  = express.Router()
const jwt     = require('jsonwebtoken')
const User    = require('../models/User')

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE })

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { nom, prenom, email, motDePasse, telephone, dateNaissance } = req.body
    if (!nom || !prenom || !email || !motDePasse)
      return res.status(400).json({ message: 'Champs obligatoires manquants.' })
    if (await User.findOne({ email }))
      return res.status(400).json({ message: 'Email déjà utilisé.' })
    const user  = await User.create({ nom, prenom, email, motDePasse, telephone, dateNaissance })
    const token = signToken(user._id)
    res.status(201).json({ token, user: { id: user._id, nom: user.nom, prenom: user.prenom, email: user.email, role: user.role } })
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.', error: err.message })
  }
})

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, motDePasse } = req.body
    const user = await User.findOne({ email })
    if (!user || !(await user.comparePassword(motDePasse)))
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' })
    if (user.statut === 'bloqué')
      return res.status(403).json({ message: 'Compte bloqué. Contactez l\'administration.' })
    const token = signToken(user._id)
    res.json({ token, user: { id: user._id, nom: user.nom, prenom: user.prenom, email: user.email, role: user.role } })
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.' })
  }
})

module.exports = router
