// Cliente mínimo de WhatsApp Cloud API (Graph API de Meta). Sin intermediarios.
const LIMITE_TEXTO = 4096; // máximo de caracteres de un mensaje de texto en WhatsApp

export function dividirTexto(texto, limite = LIMITE_TEXTO) {
  const partes = [];
  let resto = texto.trim();
  while (resto.length > limite) {
    let corte = resto.lastIndexOf('\n', limite);
    if (corte < limite / 2) corte = resto.lastIndexOf(' ', limite);
    if (corte < limite / 2) corte = limite;
    partes.push(resto.slice(0, corte).trim());
    resto = resto.slice(corte).trim();
  }
  if (resto) partes.push(resto);
  return partes;
}

export function crearClienteWhatsApp({ token, phoneNumberId, apiVersion = 'v23.0', fetchImpl = fetch }) {
  const url = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;

  async function enviarTexto(para, texto) {
    for (const parte of dividirTexto(texto)) {
      const respuesta = await fetchImpl(url, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          recipient_type: 'individual',
          to: para,
          type: 'text',
          text: { preview_url: true, body: parte },
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (!respuesta.ok) {
        const detalle = await respuesta.text().catch(() => '');
        throw new Error(`WhatsApp respondió ${respuesta.status}: ${detalle.slice(0, 500)}`);
      }
    }
  }

  return { enviarTexto };
}
