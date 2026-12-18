// Avisos al equipo cuando el bot deriva una conversación o llega un archivo.
export function crearNotificador({ whatsapp, adminWhatsapp, webhookUrl, fetchImpl = fetch, log = console }) {
  async function notificar(evento) {
    const { tipo, telefono, mensaje, motivo } = evento;
    const texto =
      tipo === 'derivacion'
        ? `🔔 Derivación a humano\nCliente: +${telefono}\nÚltimo mensaje: "${recortar(mensaje)}"\n\nEl bot quedó en pausa para este número. Para reactivarlo: POST /resume/${telefono}`
        : `📎 Llegó un archivo (${motivo}) de +${telefono}. El bot no lee archivos: revísalo tú.`;

    log.info(`[aviso] ${texto.replace(/\n/g, ' | ')}`);

    const tareas = [];
    if (adminWhatsapp && adminWhatsapp !== telefono) {
      tareas.push(
        whatsapp.enviarTexto(adminWhatsapp, texto).catch((e) =>
          log.error(`[aviso] No se pudo avisar por WhatsApp a ${adminWhatsapp} (¿ventana de 24 h cerrada?): ${e.message}`)
        )
      );
    }
    if (webhookUrl) {
      tareas.push(
        fetchImpl(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...evento, texto, fecha: new Date().toISOString() }),
          signal: AbortSignal.timeout(10000),
        })
          .then((r) => {
            if (!r.ok) throw new Error(`HTTP ${r.status}`);
          })
          .catch((e) => log.error(`[aviso] Falló NOTIFY_WEBHOOK_URL: ${e.message}`))
      );
    }
    await Promise.all(tareas);
  }

  return { notificar };
}

function recortar(texto = '', max = 300) {
  return texto.length > max ? `${texto.slice(0, max)}…` : texto;
}
