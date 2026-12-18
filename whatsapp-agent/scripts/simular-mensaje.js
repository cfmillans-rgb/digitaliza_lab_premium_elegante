// Envía al servidor local un aviso con la misma forma que los de Meta, para probar sin WhatsApp.
// Uso: npm run simular -- "Hola, ¿cuánto cuesta la auditoría?" [569XXXXXXXX]
// Ojo: el servidor intentará responder por WhatsApp de verdad; con tokens de prueba verás el error en la consola,
// pero la respuesta de la IA queda guardada (revísala con GET /status/:phone).
import 'dotenv/config';
import crypto from 'node:crypto';

const texto = process.argv[2] ?? 'Hola, ¿qué incluye la auditoría web?';
const telefono = (process.argv[3] ?? '56900000000').replace(/\D/g, '');
const puerto = process.env.PORT || 3000;

const cuerpo = JSON.stringify({
  object: 'whatsapp_business_account',
  entry: [
    {
      id: 'PRUEBA',
      changes: [
        {
          field: 'messages',
          value: {
            messaging_product: 'whatsapp',
            contacts: [{ wa_id: telefono, profile: { name: 'Prueba' } }],
            messages: [{ from: telefono, id: `wamid.prueba.${Date.now()}`, timestamp: String(Math.floor(Date.now() / 1000)), type: 'text', text: { body: texto } }],
          },
        },
      ],
    },
  ],
});

const headers = { 'Content-Type': 'application/json' };
if (process.env.WHATSAPP_APP_SECRET) {
  headers['X-Hub-Signature-256'] = 'sha256=' + crypto.createHmac('sha256', process.env.WHATSAPP_APP_SECRET).update(cuerpo).digest('hex');
}

const r = await fetch(`http://localhost:${puerto}/webhook`, { method: 'POST', headers, body: cuerpo });
console.log(`POST /webhook → ${r.status}. Revisa la consola del servidor.`);
