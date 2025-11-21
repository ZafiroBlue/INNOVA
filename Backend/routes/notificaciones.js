import express from 'express';
import db from '../db.js';
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { usuario_id, convocatoria_id, mensaje, tipo } = req.body;
    const [result] = await db.query(
      'INSERT INTO notificacion (usuario_id, convocatoria_id, mensaje, tipo) VALUES (?,?,?,?)',
      [usuario_id, convocatoria_id, mensaje, tipo || 'sistema']
    );
    res.json({ message: 'Notificación creada', insertId: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al crear notificación' });
  }
});

export default router;
