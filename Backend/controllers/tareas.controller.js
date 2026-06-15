const conexion = require("../config/db");

exports.agregarTarea = (req, res) => {

    const { titulo, id_usuario } = req.body;

    const sql = "INSERT INTO tareas(titulo, id_usuario) VALUES (?, ?)";

    conexion.query(sql, [titulo, id_usuario], (err, resultado) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            mensaje: "Tarea guardada"
        });

    });

};

exports.obtenerTareas = (req, res) => {

    const id_usuario = req.params.id;

    const sql = "SELECT * FROM tareas WHERE id_usuario = ?";

    conexion.query(sql, [id_usuario], (err, resultado) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(resultado);

    });

};