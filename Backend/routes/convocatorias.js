import express from 'express';
import db from '../db.js';
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { titulo, descripcion, fecha_inicio, fecha_fin, estado, creador_id } = req.body;
    const [result] = await db.query(
      'INSERT INTO convocatoria (titulo, descripcion, fecha_inicio, fecha_fin, estado, creador_id) VALUES (?,?,?,?,?,?)',
      [titulo, descripcion, fecha_inicio, fecha_fin, estado || 'borrador', creador_id]
    );
    res.json({ message: 'Convocatoria creada', insertId: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al crear convocatoria' });
  }
});

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM convocatoria');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al listar convocatorias' });
  }
});

export default router;
