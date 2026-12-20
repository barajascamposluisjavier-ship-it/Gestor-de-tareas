const express = require("express");
const router = express.Router();

const {
  getTareas,
  getTareaPorId,
  postTarea,
  putTarea,
  deleteTarea,
  patchCompletada,
} = require("../controllers/tareas.controller");

router.get("/", getTareas);

router.get("/:id", getTareaPorId);

router.post("/", postTarea);

router.put("/:id", putTarea);

router.delete("/:id", deleteTarea);

router.patch("/:id/completed", patchCompletada);

module.exports = router;
