import express from 'express';
import db from '../db.js';
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { nombre, apellido, email, password_hash, rol } = req.body;
    const [result] = await db.query(
      'INSERT INTO usuario (nombre, apellido, email, password_hash, rol) VALUES (?,?,?,?,?)',
      [nombre, apellido, email, password_hash, rol || 'postulante']
    );
    res.json({ message: 'Usuario creado', insertId: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al crear usuario' });
  }
});

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT usuario_id, nombre, apellido, email, rol, fecha_registro FROM usuario');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener usuarios' });
  }
});

export default router;
