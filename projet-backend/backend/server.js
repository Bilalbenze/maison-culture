const express  = require('express')
const mongoose = require('mongoose')
const cors     = require('cors')
require('dotenv').config()

const app = express()

// ── Middleware ────────────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(express.json())

// ── Routes ────────────────────────────────────────────────────
app.use('/api/auth',         require('./routes/auth'))
app.use('/api/users',        require('./routes/users'))
app.use('/api/activites',    require('./routes/activites'))
app.use('/api/inscriptions', require('./routes/inscriptions'))

// ── Connexion MongoDB Atlas ───────────────────────────────────
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Connecté à MongoDB Atlas')
    app.listen(process.env.PORT, () =>
      console.log(`🚀 Serveur lancé sur http://localhost:${process.env.PORT}`)
    )
  })
  .catch(err => {
    console.error('❌ Erreur MongoDB Atlas:', err.message)
    process.exit(1)
  })
