import {conn} from '../db.js'

export const getEntrenadores = async (req, res) => {
    try {
        const [rows] = await conn.query('SELECT * FROM entrenador');
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Algo ha salido mal" });
    }
}

export const getEntrenador = async (req, res) => {
    try {
        const [rows] = await conn.query('SELECT * FROM entrenador WHERE id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: "Entrenador no encontrado" });
        }
        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Algo ha salido mal" });
    }
}

export const postEntrenador = async (req, res) => {
    try {
        const { nombre, apellido, salario } = req.body;
        const [result] = await conn.query('INSERT INTO entrenador (nombre, apellido, salario) VALUES (?, ?, ?)', [nombre, apellido, salario]);
        res.json({
            id: result.insertId,
            nombre,
            apellido,
            salario
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Algo ha salido mal" });
    }
}

export const deleteEntrenador = async (req, res) => {
    try {
        const [result] = await conn.query('DELETE FROM entrenador WHERE id = ?', [req.params.id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Entrenador no encontrado" });
        }
        res.sendStatus(204);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Algo ha salido mal" });
    }
}

export const putEntrenador = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, apellido, salario } = req.body;
        const [result] = await conn.query('UPDATE entrenador SET nombre = ?, apellido = ?, salario = ? WHERE id = ?', [nombre, apellido, salario, id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Entrenador no encontrado" });
        }
        const [rows] = await conn.query('SELECT * FROM entrenador WHERE id = ?', [id]);
        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Algo ha salido mal" });
    }
}