const tareasService = require("../services/tareas.service");

function esIdValido(id) {
  return Number.isInteger(id) && id > 0;
}

function esTextoValido(texto) {
  return typeof texto === "string" && texto.trim() !== "";
}

function esFechaValida(fecha) {
  return typeof fecha === 'string' && !isNaN(new Date(fecha)) &&  /^\d{4}-\d{2}-\d{2}$/.test(fecha);
}

async function getTareas(req, res) {
  try {
    const resultados = await tareasService.obtenerTareas();
    res.status(200).json({
      success: true,
      tareas: resultados,
    });
  } catch (error) {
    console.error("Error al buscar las tareas", error);
    res.status(500).json({
      success: false,
      mensaje: "No se pudieron obtener las tareas",
    });
  }
}

async function getTareaPorId(req, res) {
  try {
    const id = Number(req.params.id);

    if (id <= 0 || !Number.isInteger(id)) {
      return res.status(400).json({
        success: false,
        mensaje: "El ID debe ser número entero positivo",
      });
    }

    const tarea = await tareasService.obtenerTareaPorId(id);

    if (!tarea) {
      return res.status(404).json({
        success: false,
        mensaje: "Tarea no encontrada",
      });
    }

    res.json({
      success: true,
      tarea: tarea,
    });
  } catch (error) {
    console.error("Error al intentar encontrar la tarea", error);
    res.status(500).json({
      success: false,
      mensaje: "No se pudo encontrar la tarea",
    });
  }
}

async function postTarea(req, res) {
  try {
    const { user_id, title, description, category, limit_date } = req.body;

    const userId = Number(user_id);

    if (!esIdValido(userId)) {
      return res.status(400).json({
        success: false,
        mensaje: "user_id debe ser un entero positivo",
      });
    }

    if (!esTextoValido(title)) {
      return res.status(400).json({
        success: false,
        mensaje: "Title debe ser texto y no estar vacío",
      });
    }

    if (limit_date !== undefined && limit_date !== null && !esFechaValida(limit_date)) {
      return res.status(400).json({
        success: false,
        mensaje: "limit_date debe tener formato YYYY-MM-DD y ser una fecha válida",
      });
    }

    const tarea = await tareasService.crearTarea({ user_id: userId, title, description, category, limit_date });

    res.status(201).json({
      success: true,
      mensaje: "Se guardó la tarea correctamente",
      tarea: tarea,
    });
  } catch (error) {
    console.error("Error al crear la tarea", error);
    res.status(500).json({
      success: false,
      mensaje: "No se pudo crear la tarea",
    });
  }
}

async function putTarea(req, res) {
  try {
    const id = Number(req.params.id);
    const { title, description, category, limit_date} = req.body;

    if (id <= 0 || !Number.isInteger(id)) {
      return res.status(400).json({
        success: false,
        mensaje: "El ID debe ser número entero positivo",
      });
    }

    if (!esTextoValido(title)) {
      return res.status(400).json({
        success: false,
        mensaje: "Title debe ser texto y no estar vacío",
      });
    }

    if (limit_date !== undefined && limit_date !== null && !esFechaValida(limit_date)) {
      return res.status(400).json({
        success: false,
        mensaje: "limit_date debe tener formato YYYY-MM-DD y ser una fecha válida",
      });
    }

    const tarea = await tareasService.actualizarTarea(id, {
      title,
      description,
      category,
      limit_date,
    });

    if (!tarea) {
      return res.status(404).json({
        success: false,
        mensaje: "Tarea no encontrada",
      });
    }

    res.status(200).json({
      success: true,
      tarea: tarea,
    });
  } catch (error) {
    console.error("Error al modificar la tarea", error);
    res.status(500).json({
      success: false,
      mensaje: "No se pudo modificar la tarea",
    });
  }
}

async function deleteTarea(req, res) {
  try {
    const id = Number(req.params.id);

    if (id <= 0 || !Number.isInteger(id)) {
      return res.status(400).json({
        success: false,
        mensaje: "El ID debe ser número entero positivo",
      });
    }

    const tarea = await tareasService.eliminarTarea(id);

    if (!tarea) {
      return res.status(404).json({
        success: false,
        mensaje: "Tarea no encontrada",
      });
    }

    res.json({
      success: true,
      mensaje: "Tarea eliminada correctamente",
    });
  } catch (error) {
    console.error("Error al intentar borrar la tarea", error);
    res.status(500).json({
      success: false,
      mensaje: "No se pudo eliminar la tarea",
    });
  }
}

async function patchCompletada(req, res) {
  try {
    const id = Number(req.params.id);
    const { completed } = req.body || {}; 

    if(!esIdValido(id)){
      return res.status(400).json({
        success: false,
        mensaje: "id debe ser un entero positivo"
      });
    }

    if (typeof completed !== "boolean") {
      return res.status(400).json({
        success: false,
        mensaje: "completed debe ser true o false"
      });
    }

    const completado = await tareasService.actualizarCompletada(id, completed);

    if (!completado) {
      return res.status(404).json({
        success: false,
        mensaje: "Tarea no encontrada"
      });
    }

    res.status(200).json({
      success: true,
      tarea: completado
    });
  } catch (error) {
    console.error("Error al completar la tarea", error);
    res.status(500).json({
      success: false,
      mensaje: "No se pudo completar la tarea"
    });
  }
}

module.exports = { getTareas, getTareaPorId, postTarea, putTarea, deleteTarea, patchCompletada };
