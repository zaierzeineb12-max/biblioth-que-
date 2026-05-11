const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/categorieController');

router.get('/', ctrl.getCategories);
router.get('/:id', ctrl.getCategorieById);
router.post('/', ctrl.createCategorie);
router.put('/:id', ctrl.updateCategorie);
router.delete('/:id', ctrl.deleteCategorie);

module.exports = router;