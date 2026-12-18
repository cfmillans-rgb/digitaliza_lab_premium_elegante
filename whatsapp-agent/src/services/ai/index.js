// Elige el proveedor de IA según AI_PROVIDER en el .env (gemini u openai).
import { crearGemini } from './gemini.js';
import { crearOpenAI } from './openai.js';

export function crearProveedorIA(configIA) {
  switch (configIA.provider) {
    case 'gemini':
      return crearGemini(configIA.gemini);
    case 'openai':
      return crearOpenAI(configIA.openai);
    default:
      throw new Error(`AI_PROVIDER no válido: "${configIA.provider}". Usa gemini u openai.`);
  }
}
