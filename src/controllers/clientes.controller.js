import {conn} from '../db.js'

export const getClientes = async (req, res) => {
    try {
        const [rows] = await conn.query('SELECT * FROM clientes');
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Algo ha salido mal" });
    }
}

export const getCliente = async (req, res) => {
    try {
        const [rows] = await conn.query('SELECT * FROM clientes WHERE id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: "Cliente no encontrado" });
        }
        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Algo ha salido mal" });
    }
}

export const postCliente = async (req, res) => {
    try {
        const { nombre, apellido, precio_membresia, condicion } = req.body;
        const [result] = await conn.query('INSERT INTO clientes (nombre, apellido, precio_membresia, condicion) VALUES (?, ?, ?, ?)', [nombre, apellido, precio_membresia, condicion]);
        res.json({
            id: result.insertId,
            nombre,
            apellido,
            precio_membresia,
            condicion
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Algo ha salido mal" });
    }
}

export const deleteCliente = async (req, res) => {
    try {
        const [result] = await conn.query('DELETE FROM clientes WHERE id = ?', [req.params.id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Cliente no encontrado" });
        }
        res.sendStatus(204);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Algo ha salido mal" });
    }
}

export const putCliente = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, apellido, precio_membresia, condicion } = req.body;
        const [result] = await conn.query('UPDATE clientes SET nombre = ?, apellido = ?, precio_membresia = ?, condicion = ? WHERE id = ?', [nombre, apellido, precio_membresia, condicion, id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Cliente no encontrado" });
        }
        const [rows] = await conn.query('SELECT * FROM clientes WHERE id = ?', [id]);
        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Algo ha salido mal" });
    }
}