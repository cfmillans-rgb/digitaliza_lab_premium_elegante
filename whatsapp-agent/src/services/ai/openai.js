// Proveedor OpenAI (API REST Chat Completions).
import { normalizarHistorial } from './historial.js';

export function crearOpenAI({ apiKey, model = 'gpt-4o-mini', fetchImpl = fetch }) {
  async function responder({ systemPrompt, historial }) {
    const messages = [
      { role: 'system', content: systemPrompt },
      ...normalizarHistorial(historial).map((m) => ({ role: m.role, content: m.content })),
    ];

    const respuesta = await fetchImpl('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, messages, temperature: 0.4, max_tokens: 1024 }),
      signal: AbortSignal.timeout(30000),
    });

    if (!respuesta.ok) {
      const detalle = await respuesta.text().catch(() => '');
      throw new Error(`OpenAI respondió ${respuesta.status}: ${detalle.slice(0, 500)}`);
    }
    const datos = await respuesta.json();
    const texto = datos?.choices?.[0]?.message?.content?.trim();
    if (!texto) throw new Error('OpenAI no devolvió texto');
    return texto;
  }

  return { nombre: `openai (${model})`, responder };
}
