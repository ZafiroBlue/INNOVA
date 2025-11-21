import express from 'express';
import dotenv from 'dotenv';
import usuariosRouter from './routes/usuarios.js';
import convocatoriasRouter from './routes/convocatorias.js';
import postulacionesRouter from './routes/postulaciones.js';
import documentosRouter from './routes/documentos.js';
import evaluacionesRouter from './routes/evaluaciones.js';
import notificacionesRouter from './routes/notificaciones.js';

dotenv.config();
const app = express();
app.use(express.json());
app.use('/uploads', express.static('uploads')); // servir archivos subidos

app.use('/api/usuarios', usuariosRouter);
app.use('/api/convocatorias', convocatoriasRouter);
app.use('/api/postulaciones', postulacionesRouter);
app.use('/api/documentos', documentosRouter);
app.use('/api/evaluaciones', evaluacionesRouter);
app.use('/api/notificaciones', notificacionesRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, ()=> console.log(`Backend escuchando en puerto ${PORT}`));
