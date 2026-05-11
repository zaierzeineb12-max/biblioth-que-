const Livre = require('../models/Livre');

// GET tous les livres
exports.getLivres = async (req, res) => {
  try {
    const { search, categorie, disponible } = req.query;
    let filter = {};

    if (search) filter.titre = { $regex: search, $options: 'i' };
    if (categorie) filter.categorie = categorie;
    if (disponible !== undefined) filter.disponible = disponible === 'true';

    const livres = await Livre.find(filter)
      .populate('categorie', 'nom')
      .sort({ createdAt: -1 });
    res.json(livres);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET un livre par ID
exports.getLivreById = async (req, res) => {
  try {
    const livre = await Livre.findById(req.params.id).populate('categorie');
    if (!livre) return res.status(404).json({ message: 'Livre non trouvé' });
    res.json(livre);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST créer un livre
exports.createLivre = async (req, res) => {
  try {
    const livre = new Livre(req.body);
    const saved = await livre.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// PUT modifier un livre
exports.updateLivre = async (req, res) => {
  try {
    const livre = await Livre.findByIdAndUpdate(
      req.params.id, req.body, { new: true, runValidators: true }
    );
    if (!livre) return res.status(404).json({ message: 'Livre non trouvé' });
    res.json(livre);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE supprimer un livre
exports.deleteLivre = async (req, res) => {
  try {
    const livre = await Livre.findByIdAndDelete(req.params.id);
    if (!livre) return res.status(404).json({ message: 'Livre non trouvé' });
    res.json({ message: 'Livre supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};