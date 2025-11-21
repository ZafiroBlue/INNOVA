import express from 'express';
import db from '../db.js';
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { usuario_id, convocatoria_id } = req.body;
    const [result] = await db.query(
      'INSERT INTO postulacion (usuario_id, convocatoria_id) VALUES (?,?)',
      [usuario_id, convocatoria_id]
    );
    res.json({ message: 'Postulación creada', insertId: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al crear postulación' });
  }
});

router.get('/convocatoria/:id', async (req, res) => {
  try {
    const convocatoria_id = req.params.id;
    const [rows] = await db.query('SELECT * FROM postulacion WHERE convocatoria_id = ?', [convocatoria_id]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al listar postulaciones' });
  }
});

export default router;
