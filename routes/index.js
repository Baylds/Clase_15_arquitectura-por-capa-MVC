const express = require('express');
const router = express.Router();

const notasRoutes = require('./notas.routes');

router.use('/notas', notasRoutes);

module.exports = router;