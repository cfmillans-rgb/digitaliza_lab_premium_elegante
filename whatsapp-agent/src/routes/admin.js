// Rutas de administración, protegidas con ADMIN_API_KEY (encabezado x-api-key o Authorization: Bearer).
import crypto from 'node:crypto';
import { Router } from 'express';

function claveValida(esperada, recibida) {
  if (!esperada || !recibida) return false;
  const a = crypto.createHash('sha256').update(esperada).digest();
  const b = crypto.createHash('sha256').update(String(recibida)).digest();
  return crypto.timingSafeEqual(a, b);
}

function normalizarTelefono(valor) {
  return String(valor ?? '').replace(/\D/g, '');
}

export function crearRutaAdmin({ adminApiKey, db, whatsapp, log = console }) {
  const router = Router();

  router.use(['/resume', '/pause', '/status', '/send'], (req, res, next) => {
    const autorizacion = req.get('authorization') ?? '';
    const recibida = req.get('x-api-key') ?? (autorizacion.startsWith('Bearer ') ? autorizacion.slice(7) : '');
    if (!claveValida(adminApiKey, recibida)) return res.status(401).json({ error: 'No autorizado' });
    next();
  });

  router.param('phone', (req, res, next, valor) => {
    const telefono = normalizarTelefono(valor);
    if (telefono.length < 8 || telefono.length > 15) {
      return res.status(400).json({ error: 'Número no válido. Usa el formato 569XXXXXXXX.' });
    }
    req.telefono = telefono;
    next();
  });

  // Reactiva el bot para un número que estaba en pausa.
  router.post('/resume/:phone', (req, res) => {
    db.reanudar(req.telefono);
    log.info(`[admin] ${req.telefono} reactivado`);
    res.json({ ok: true, ...db.detalle(req.telefono) });
  });

  // Pausa el bot a mano (por ejemplo, si vas a atender tú esa conversación).
  router.post('/pause/:phone', (req, res) => {
    db.pausar(req.telefono);
    log.info(`[admin] ${req.telefono} pausado a mano`);
    res.json({ ok: true, ...db.detalle(req.telefono) });
  });

  router.get('/status/:phone', (req, res) => {
    res.json({ ...db.detalle(req.telefono), historial: db.historial(req.telefono) });
  });

  // Envía un mensaje como persona del equipo (el número sigue en pausa).
  router.post('/send/:phone', async (req, res) => {
    const texto = String(req.body?.texto ?? '').trim();
    if (!texto) return res.status(400).json({ error: 'Falta "texto" en el cuerpo JSON' });
    try {
      await whatsapp.enviarTexto(req.telefono, texto);
      db.guardarMensaje(req.telefono, 'assistant', texto);
      res.json({ ok: true });
    } catch (error) {
      log.error(`[admin] No se pudo enviar a ${req.telefono}: ${error.message}`);
      res.status(502).json({ error: error.message });
    }
  });

  return router;
}
