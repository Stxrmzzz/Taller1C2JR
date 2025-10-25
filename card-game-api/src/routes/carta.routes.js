const express = require('express');
const router = express.Router();
const cartaController = require('../controllers/carta.controller');

router.get('/', cartaController.getCartas);
router.get('/:id', cartaController.getCartaById);
router.post('/', cartaController.createCarta);
router.put('/:id', cartaController.updateCarta);
router.delete('/:id', cartaController.deleteCarta);

module.exports = router;
