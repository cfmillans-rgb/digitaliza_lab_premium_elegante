// Proveedor Google Gemini (API REST generateContent).
import { normalizarHistorial } from './historial.js';

export function crearGemini({ apiKey, model = 'gemini-2.5-flash', fetchImpl = fetch }) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

  async function responder({ systemPrompt, historial }) {
    const contents = normalizarHistorial(historial).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    const respuesta = await fetchImpl(url, {
      method: 'POST',
      headers: { 'x-goog-api-key': apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 1024,
          // Sin "pensamiento": respuestas más rápidas y baratas para un chat de ventas.
          thinkingConfig: { thinkingBudget: 0 },
        },
      }),
      signal: AbortSignal.timeout(30000),
    });

    if (!respuesta.ok) {
      const detalle = await respuesta.text().catch(() => '');
      throw new Error(`Gemini respondió ${respuesta.status}: ${detalle.slice(0, 500)}`);
    }
    const datos = await respuesta.json();
    const partes = datos?.candidates?.[0]?.content?.parts ?? [];
    const texto = partes.filter((p) => !p.thought && p.text).map((p) => p.text).join('').trim();
    if (!texto) throw new Error(`Gemini no devolvió texto (finishReason: ${datos?.candidates?.[0]?.finishReason ?? 'desconocido'})`);
    return texto;
  }

  return { nombre: `gemini (${model})`, responder };
}
