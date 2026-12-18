// Arma la app de Express con sus dependencias (separado de index.js para poder probarla).
import express from 'express';
import { crearRutaWebhook } from './routes/webhook.js';
import { crearRutaAdmin } from './routes/admin.js';

export function crearApp({ config, db, agente, whatsapp, log = console }) {
  const app = express();
  app.disable('x-powered-by');

  // Guardamos el cuerpo original para comprobar la firma de Meta.
  app.use(
    express.json({
      limit: '1mb',
      verify: (req, _res, buf) => {
        req.rawBody = buf;
      },
    })
  );

  app.get('/', (_req, res) => res.json({ ok: true, servicio: 'Agente de WhatsApp de Digitaliza Lab' }));
  app.get('/health', (_req, res) => res.json({ ok: true }));

  app.use(crearRutaWebhook({ verifyToken: config.whatsapp.verifyToken, appSecret: config.whatsapp.appSecret, agente, db, log }));
  app.use(crearRutaAdmin({ adminApiKey: config.adminApiKey, db, whatsapp, log }));

  // JSON mal formado u otros errores: no exponer detalles.
  app.use((err, _req, res, _next) => {
    log.error(`[app] ${err.message}`);
    res.status(err.status ?? 500).json({ error: 'Error' });
  });

  return app;
}
