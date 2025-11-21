import express from 'express';
import db from '../db.js';
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { postulacion_id, evaluador_id, puntaje, comentarios } = req.body;
    const [result] = await db.query(
      'INSERT INTO evaluacion (postulacion_id, evaluador_id, puntaje, comentarios) VALUES (?,?,?,?)',
      [postulacion_id, evaluador_id, puntaje, comentarios]
    );
    res.json({ message: 'Evaluación registrada', insertId: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al registrar evaluación' });
  }
});

export default router;
