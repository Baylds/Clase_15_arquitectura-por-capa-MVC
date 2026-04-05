const db = require('../config/db');

const insertar = (nombre, nota, callback) => {
  const sql = "INSERT INTO notas (nombre, nota) VALUES (?, ?)";
  db.query(sql, [nombre, nota], callback);
};

module.exports = {
  insertar
};