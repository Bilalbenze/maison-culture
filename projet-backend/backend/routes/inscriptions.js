const express     = require('express')
const router      = express.Router()
const Inscription = require('../models/Inscription')
const Activite    = require('../models/Activite')
const { protect, adminOnly } = require('../middleware/auth')

// GET toutes — Admin
router.get('/', protect, adminOnly, async (req, res) => {
  const list = await Inscription.find()
    .populate('utilisateur', 'nom prenom email')
    .populate('activite', 'titre categorie')
    .sort({ createdAt: -1 })
  res.json(list)
})

// GET mes inscriptions — Abonné
router.get('/mes', protect, async (req, res) => {
  const list = await Inscription.find({ utilisateur: req.user._id })
    .populate('activite', 'titre categorie icon')
    .sort({ createdAt: -1 })
  res.json(list)
})

// POST s'inscrire — Abonné
router.post('/', protect, async (req, res) => {
  try {
    const { activiteId } = req.body
    const activite = await Activite.findById(activiteId)
    if (!activite) return res.status(404).json({ message: 'Activité introuvable.' })
    if (activite.inscrits >= activite.places)
      return res.status(400).json({ message: 'Activité complète.' })
    const ins = await Inscription.create({ utilisateur: req.user._id, activite: activiteId })
    await Activite.findByIdAndUpdate(activiteId, { $inc: { inscrits: 1 } })
    res.status(201).json({ message: 'Inscription réussie.', inscription: ins })
  } catch (err) {
    if (err.code === 11000)
      return res.status(400).json({ message: 'Vous êtes déjà inscrit à cette activité.' })
    res.status(500).json({ message: 'Erreur serveur.' })
  }
})

// PUT valider/refuser — Admin
router.put('/:id', protect, adminOnly, async (req, res) => {
  const { statut } = req.body
  const ins = await Inscription.findByIdAndUpdate(req.params.id, { statut }, { new: true })
    .populate('utilisateur', 'nom prenom').populate('activite', 'titre')
  if (statut === 'annulée')
    await Activite.findByIdAndUpdate(ins.activite._id, { $inc: { inscrits: -1 } })
  res.json({ message: `Inscription ${statut}.`, inscription: ins })
})

// DELETE annuler — Abonné
router.delete('/:id', protect, async (req, res) => {
  const ins = await Inscription.findById(req.params.id)
  if (!ins) return res.status(404).json({ message: 'Introuvable.' })
  if (req.user.role !== 'admin' && ins.utilisateur.toString() !== req.user._id.toString())
    return res.status(403).json({ message: 'Non autorisé.' })
  await Activite.findByIdAndUpdate(ins.activite, { $inc: { inscrits: -1 } })
  await ins.deleteOne()
  res.json({ message: 'Inscription annulée.' })
})

module.exports = router
