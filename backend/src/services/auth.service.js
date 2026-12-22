const { pool } = require("../config/db");
const bcrypt = require("bcrypt");

async function crearUsuario({name, email, password}) {
  const passwordHash = await bcrypt.hash(password, 10);
  const resultado = await pool.query('INSERT INTO usuarios (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email, created_at',
     [name, email, passwordHash]
  );

  return resultado.rows[0];
}

module.exports = {
    crearUsuario
};