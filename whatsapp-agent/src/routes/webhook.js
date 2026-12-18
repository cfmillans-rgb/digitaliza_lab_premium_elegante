// GET /webhook: verificación de Meta. POST /webhook: mensajes entrantes (responde 200 de inmediato).
import crypto from 'node:crypto';
import { Router } from 'express';

export function firmaValida(appSecret, cuerpoCrudo, firma) {
  if (!appSecret) return true; // sin APP_SECRET no se comprueba (solo pruebas locales)
  if (!firma || !cuerpoCrudo) return false;
  const esperada = 'sha256=' + crypto.createHmac('sha256', appSecret).update(cuerpoCrudo).digest('hex');
  const a = Buffer.from(esperada);
  const b = Buffer.from(String(firma));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// Extrae los mensajes de un aviso de Meta. Ignora estados (enviado, entregado, leído).
export function extraerMensajes(cuerpo) {
  const resultado = [];
  if (cuerpo?.object !== 'whatsapp_business_account') return resultado;
  for (const entrada of cuerpo.entry ?? []) {
    for (const cambio of entrada.changes ?? []) {
      if (cambio.field !== 'messages') continue;
      for (const m of cambio.value?.messages ?? []) {
        resultado.push({
          id: m.id,
          telefono: String(m.from ?? '').replace(/\D/g, ''),
          tipo: m.type,
          texto: m.type === 'text' ? (m.text?.body ?? '').trim() : null,
        });
      }
    }
  }
  return resultado.filter((m) => m.id && m.telefono);
}

export function crearRutaWebhook({ verifyToken, appSecret, agente, db, log = console }) {
  const router = Router();

  router.get('/webhook', (req, res) => {
    const modo = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const desafio = req.query['hub.challenge'];
    if (modo === 'subscribe' && token && token === verifyToken) {
      log.info('[webhook] Verificado por Meta');
      return res.status(200).type('text/plain').send(String(desafio ?? ''));
    }
    log.warn('[webhook] Verificación rechazada: el token no coincide');
    return res.sendStatus(403);
  });

  router.post('/webhook', (req, res) => {
    if (!firmaValida(appSecret, req.rawBody, req.get('x-hub-signature-256'))) {
      log.warn('[webhook] Firma inválida: aviso descartado');
      return res.sendStatus(401);
    }

    // Meta espera un 200 rápido; si no, reintenta el aviso.
    res.sendStatus(200);

    for (const mensaje of extraerMensajes(req.body)) {
      if (!db.marcarProcesado(mensaje.id)) continue; // reintento de Meta: ya se atendió

      const tarea =
        mensaje.tipo === 'text' && mensaje.texto
          ? agente.manejarTexto(mensaje.telefono, mensaje.texto)
          : agente.manejarArchivo(mensaje.telefono, mensaje.tipo);

      tarea.catch((error) => log.error(`[webhook] Error con el mensaje de ${mensaje.telefono}: ${error.message}`));
    }
  });

  return router;
}
