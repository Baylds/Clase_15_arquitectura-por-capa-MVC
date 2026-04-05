const notasService = require('../services/notas.service');

const insertarNota = (req, res) => {
  const { nombre, nota } = req.body;

  if (!nombre || !nota) {
    return res.send('Faltan datos');
  }

  notasService.insertar(nombre, nota, (err, result) => {
    if (err) {
      console.error(err);
      return res.send('Error al guardar');
    }

    // 🔥 Redirección con mensaje
    res.redirect('/?success=1');
  });
};

module.exports = {
  insertarNota
};