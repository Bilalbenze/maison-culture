const express  = require('express')
const router   = express.Router()
const Activite = require('../models/Activite')
const { protect, adminOnly } = require('../middleware/auth')

router.get('/',    async (req, res) => { res.json(await Activite.find().sort({ createdAt: -1 })) })
router.get('/:id', async (req, res) => {
  const a = await Activite.findById(req.params.id)
  if (!a) return res.status(404).json({ message: 'Introuvable.' })
  res.json(a)
})
router.post('/', protect, adminOnly, async (req, res) => {
  const { titre, description, categorie, icon, places, tarif } = req.body
  if (!titre || !description || !categorie || !places)
    return res.status(400).json({ message: 'Champs manquants.' })
  const a = await Activite.create({ titre, description, categorie, icon, places, tarif })
  res.status(201).json({ message: 'Activité créée.', activite: a })
})
router.put('/:id', protect, adminOnly, async (req, res) => {
  const a = await Activite.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json({ message: 'Mis à jour.', activite: a })
})
router.delete('/:id', protect, adminOnly, async (req, res) => {
  await Activite.findByIdAndDelete(req.params.id)
  res.json({ message: 'Activité supprimée.' })
})

module.exports = router
