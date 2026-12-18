// Lee la configuración desde variables de entorno (.env en local; panel del servicio en Render o Railway).
// Ningún secreto se escribe en el código.
import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function texto(nombre, porDefecto = '') {
  const valor = process.env[nombre];
  return valor === undefined || valor.trim() === '' ? porDefecto : valor.trim();
}

export function cargarConfig() {
  const config = {
    port: Number(texto('PORT', '3000')),
    whatsapp: {
      token: texto('WHATSAPP_TOKEN'),
      phoneNumberId: texto('WHATSAPP_PHONE_NUMBER_ID'),
      verifyToken: texto('WHATSAPP_VERIFY_TOKEN'),
      appSecret: texto('WHATSAPP_APP_SECRET'),
      apiVersion: texto('GRAPH_API_VERSION', 'v23.0'),
    },
    ai: {
      provider: texto('AI_PROVIDER', 'gemini').toLowerCase(),
      gemini: { apiKey: texto('GEMINI_API_KEY'), model: texto('GEMINI_MODEL', 'gemini-2.5-flash') },
      openai: { apiKey: texto('OPENAI_API_KEY'), model: texto('OPENAI_MODEL', 'gpt-4o-mini') },
    },
    adminApiKey: texto('ADMIN_API_KEY'),
    adminWhatsapp: texto('ADMIN_WHATSAPP').replace(/\D/g, ''),
    notifyWebhookUrl: texto('NOTIFY_WEBHOOK_URL'),
    notifyOnMedia: texto('NOTIFY_ON_MEDIA', 'true').toLowerCase() !== 'false',
    dbPath: path.resolve(raiz, texto('DB_PATH', './data/agente.db')),
    systemPromptPath: path.join(raiz, 'prompts', 'systemPrompt.txt'),
  };
  return config;
}

// Revisa que estén las variables obligatorias. Devuelve la lista de las que faltan.
export function variablesFaltantes(config) {
  const faltan = [];
  if (!config.whatsapp.token) faltan.push('WHATSAPP_TOKEN');
  if (!config.whatsapp.phoneNumberId) faltan.push('WHATSAPP_PHONE_NUMBER_ID');
  if (!config.whatsapp.verifyToken) faltan.push('WHATSAPP_VERIFY_TOKEN');
  if (!config.adminApiKey) faltan.push('ADMIN_API_KEY');
  if (config.ai.provider === 'gemini' && !config.ai.gemini.apiKey) faltan.push('GEMINI_API_KEY');
  if (config.ai.provider === 'openai' && !config.ai.openai.apiKey) faltan.push('OPENAI_API_KEY');
  if (!['gemini', 'openai'].includes(config.ai.provider)) faltan.push('AI_PROVIDER (gemini u openai)');
  return faltan;
}
