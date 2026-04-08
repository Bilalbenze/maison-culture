const mongoose = require('mongoose')
const bcrypt   = require('bcryptjs')
require('dotenv').config()

const User     = require('./models/User')
const Activite = require('./models/Activite')

async function seed() {
  await mongoose.connect(process.env.MONGO_URI)
  console.log('✅ Connecté à MongoDB Atlas')

  await User.deleteMany({})
  await Activite.deleteMany({})

  // Admin
  await User.create({ nom:'Admin', prenom:'Super', email:'admin@culture.dz', motDePasse:'admin123', role:'admin' })
  console.log('👤 admin@culture.dz / admin123')

  // Abonné test
  await User.create({ nom:'Benali', prenom:'Ahmed', email:'ahmed@test.dz', motDePasse:'test123', role:'abonné' })
  console.log('👤 ahmed@test.dz / test123')

  // Activités
  await Activite.insertMany([
    { titre:'Théâtre',        icon:'🎭', categorie:'Arts de la scène', description:'Formation en art dramatique pour tous les niveaux.',       places:20 },
    { titre:'Musique',        icon:'🎵', categorie:'Musique',           description:'Guitare, piano, flûte et chant choral.',                   places:15 },
    { titre:'Arts Plastiques',icon:'🎨', categorie:'Arts visuels',      description:'Peinture, dessin et sculpture pour tous.',                 places:25 },
    { titre:'Danse',          icon:'💃', categorie:'Danse',             description:'Danse moderne, traditionnelle et folklorique.',            places:20 },
    { titre:'Bibliothèque',   icon:'📚', categorie:'Culture',           description:'Accès à une vaste collection de livres et revues.',        places:50 },
    { titre:'Informatique',   icon:'🖥️', categorie:'Numérique',         description:'Formation aux outils numériques et bureautique.',          places:18 },
    { titre:'Photographie',   icon:'📷', categorie:'Arts visuels',      description:'Initiation à la photographie numérique.',                  places:12 },
    { titre:'Calligraphie',   icon:'✍️', categorie:'Arts visuels',      description:'Calligraphie arabe et latine pour tous niveaux.',          places:15 },
  ])
  console.log('🎭 8 activités créées')
  console.log('\n✅ Base MongoDB Atlas initialisée !')
  process.exit(0)
}

seed().catch(err => { console.error(err); process.exit(1) })
