const express = require('express');
const path = require('path');

const app = express();

// Leer datos de formularios y JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Servir archivos estáticos (HTML)
app.use(express.static(path.join(__dirname, 'public')));

// Rutas
const indexRoutes = require('./routes/index');
app.use('/', indexRoutes);

module.exports = app;