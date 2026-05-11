const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/categories', require('./routes/categorieRoutes'));
app.use('/api/livres', require('./routes/livreRoutes'));

// Route de base
app.get('/', (req, res) => {
  res.json({ message: '📚 API Bibliothèque fonctionne !' });
});

// Gestion erreur 404
app.use((req, res) => {
  res.status(404).json({ message: 'Route non trouvée' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});