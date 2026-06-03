import {conn} from '../db.js'

export const getEntrenamientos = async (req, res) => {
    try {
        const [rows] = await conn.query('SELECT * FROM entrenamientos');
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Algo ha salido mal" });
    }
}

export const getEntrenamiento = async (req, res) => {
    try {
        const [rows] = await conn.query('SELECT * FROM entrenamientos WHERE id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: "Entrenamiento no encontrado" });
        }
        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Algo ha salido mal" });
    }
}

export const postEntrenamiento = async (req, res) => {
    try {
        const { nombre, grupo_muscular, Descripcion } = req.body;
        const [result] = await conn.query('INSERT INTO entrenamientos (nombre, grupo_muscular, Descripcion) VALUES (?, ?, ?)', [nombre, grupo_muscular, Descripcion]);
        res.json({
            id: result.insertId,
            nombre,
            grupo_muscular,
            Descripcion
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Algo ha salido mal" });
    }
}

export const deleteEntrenamiento = async (req, res) => {
    try {
        const [result] = await conn.query('DELETE FROM entrenamientos WHERE id = ?', [req.params.id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Entrenamiento no encontrado" });
        }
        res.sendStatus(204);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Algo ha salido mal" });
    }
}

export const putEntrenamiento = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, grupo_muscular, Descripcion } = req.body;
        const [result] = await conn.query('UPDATE entrenamientos SET nombre = ?, grupo_muscular = ?, Descripcion = ? WHERE id = ?', [nombre, grupo_muscular, Descripcion, id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Entrenamiento no encontrado" });
        }
        const [rows] = await conn.query('SELECT * FROM entrenamientos WHERE id = ?', [id]);
        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Algo ha salido mal" });
    }
}