const { pool } = require("../config/db");


async function obtenerTareas() {
  const resultado = await pool.query(
    "SELECT * FROM tareas ORDER BY created_at DESC",
  );
  return resultado.rows;
}

async function obtenerTareaPorId(id) {
  const resultado = await pool.query("SELECT * FROM tareas WHERE id = $1", [
    id,
  ]);
  return resultado.rows[0];
}

async function crearTarea({
  user_id,
  title,
  description,
  category,
  limit_date,
}) {
  const resultado = await pool.query(
    "INSERT INTO tareas (user_id, title, description, category, limit_date) VALUES ($1, $2, $3, $4, $5) RETURNING *",
    [user_id, title, description, category, limit_date ],
  );

  return resultado.rows[0];
}

async function actualizarTarea(
  id,
  { title, description, category, limit_date},
) {
  const resultado = await pool.query(
    "UPDATE tareas SET title = $1, description = $2, category = $3, limit_date = $4 WHERE id = $5 RETURNING *",
    [title, description, category, limit_date, id],
  );

  return resultado.rows[0];
}

async function eliminarTarea(id) {
    const resultado = await pool.query('DELETE FROM tareas WHERE id = $1 RETURNING *', 
        [id]
    );
    return resultado.rows[0];
}

async function actualizarCompletada(id, completed) {
  const resultado = await pool.query('UPDATE tareas SET completed = $1 WHERE id = $2 RETURNING *',
    [completed, id]
  );
  return resultado.rows[0];
}

module.exports = {
  obtenerTareas,
  obtenerTareaPorId,
  crearTarea,
  actualizarTarea,
  eliminarTarea,
  actualizarCompletada,
};
