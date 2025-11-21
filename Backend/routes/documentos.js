import express from 'express';
import db from '../db.js';
import multer from 'multer';
const router = express.Router();

const upload = multer({ dest: 'uploads/' });

router.post('/', upload.single('file'), async (req, res) => {
  try {
    const { postulacion_id, tipo_documento } = req.body;
    const file = req.file;
    if (!file) return res.status(400).json({ error: 'No file uploaded' });
    const url_archivo = `/uploads/${file.filename}`;
    const [result] = await db.query(
      'INSERT INTO documento (postulacion_id, tipo_documento, url_archivo) VALUES (?,?,?)',
      [postulacion_id, tipo_documento, url_archivo]
    );
    res.json({ message: 'Documento guardado', insertId: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al subir documento' });
  }
});

export default router;
