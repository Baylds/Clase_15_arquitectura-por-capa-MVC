const express = require('express');
const router = express.Router();

const notasController = require('../controllers/notas.controller');

// Ruta POST para insertar
router.post('/insertar', notasController.insertarNota);

module.exports = router;