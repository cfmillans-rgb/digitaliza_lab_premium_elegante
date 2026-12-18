// Punto de entrada: lee la configuración, conecta las piezas y levanta el servidor.
import fs from 'node:fs';
import { cargarConfig, variablesFaltantes } from './config.js';
import { crearBaseDeDatos } from './db.js';
import { crearClienteWhatsApp } from './services/whatsapp.js';
import { crearProveedorIA } from './services/ai/index.js';
import { crearNotificador } from './services/notificaciones.js';
import { crearAgente } from './services/agente.js';
import { crearApp } from './app.js';

const config = cargarConfig();
const faltan = variablesFaltantes(config);
if (faltan.length) {
  console.error(`Faltan variables de entorno: ${faltan.join(', ')}. Revisa tu .env (copia .env.example).`);
  process.exit(1);
}
if (!config.whatsapp.appSecret) {
  console.warn('WHATSAPP_APP_SECRET está vacío: no se comprobará la firma de Meta. Complétalo antes de publicar.');
}

// El system prompt se lee en cada mensaje: puedes editarlo sin reiniciar.
function leerSystemPrompt() {
  return fs.readFileSync(config.systemPromptPath, 'utf8');
}
leerSystemPrompt(); // falla al iniciar si el archivo no existe

const db = crearBaseDeDatos(config.dbPath);
const whatsapp = crearClienteWhatsApp(config.whatsapp);
const ia = crearProveedorIA(config.ai);
const notificador = crearNotificador({
  whatsapp,
  adminWhatsapp: config.adminWhatsapp,
  webhookUrl: config.notifyWebhookUrl,
});
const agente = crearAgente({ db, ia, whatsapp, notificador, leerSystemPrompt, notificarArchivos: config.notifyOnMedia });
const app = crearApp({ config, db, agente, whatsapp });

const servidor = app.listen(config.port, () => {
  console.log(`Agente de WhatsApp escuchando en el puerto ${config.port} · IA: ${ia.nombre} · BD: ${config.dbPath}`);
});

function apagar() {
  servidor.close(() => {
    db.cerrar();
    process.exit(0);
  });
}
// Último resguardo: un error inesperado se registra, pero no apaga el bot.
process.on('unhandledRejection', (error) => console.error('[proceso] Promesa rechazada sin manejar:', error));
process.on('SIGTERM', apagar);
process.on('SIGINT', apagar);
