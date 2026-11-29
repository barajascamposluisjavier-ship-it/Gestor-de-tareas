const express = require("express");
const router = express.Router();

const {
  getTareas,
  getTareaPorId,
  postTarea,
  putTarea,
} = require("../controllers/tareas.controller");

router.get("/", getTareas);

router.get("/:id", getTareaPorId);

router.post("/", postTarea);

router.put("/:id", putTarea);

module.exports = router;
