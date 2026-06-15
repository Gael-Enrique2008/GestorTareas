const express = require("express");
const router = express.Router();

const tareas = require("../controllers/tareas.controller");

router.post("/tareas", tareas.agregarTarea);
router.get("/tareas/:id", tareas.obtenerTareas);

module.exports = router;