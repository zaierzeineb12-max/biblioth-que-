const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/livreController');

router.get('/', ctrl.getLivres);
router.get('/:id', ctrl.getLivreById);
router.post('/', ctrl.createLivre);
router.put('/:id', ctrl.updateLivre);
router.delete('/:id', ctrl.deleteLivre);

module.exports = router;