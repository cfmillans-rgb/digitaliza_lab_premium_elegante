// Lógica del agente: memoria, IA, derivación a humano y pausa por número.
export const ETIQUETA_DERIVAR = '[DERIVAR_HUMANO]';

export const MENSAJE_DERIVACION_POR_DEFECTO =
  'Te comunico con una persona del equipo de Digitaliza Lab. Te responderemos a la brevedad. 🙌';

export const MENSAJE_ERROR =
  'Disculpa, tuve un problema para responderte. Le aviso al equipo de Digitaliza Lab y te escribiremos a la brevedad.';

// Quita la etiqueta (en cualquier parte del texto) y dice si estaba.
export function procesarEtiqueta(textoIA) {
  const derivar = textoIA.includes(ETIQUETA_DERIVAR);
  const limpio = textoIA.split(ETIQUETA_DERIVAR).join('').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  return { derivar, texto: limpio };
}

const TIPOS_ARCHIVO = new Set(['image', 'document', 'audio', 'video', 'sticker']);

export function crearAgente({ db, ia, whatsapp, notificador, leerSystemPrompt, notificarArchivos = true, log = console }) {
  // Procesa los mensajes de un mismo número de a uno, en orden.
  const colas = new Map();

  function encolar(telefono, tarea) {
    const anterior = colas.get(telefono) ?? Promise.resolve();
    const siguiente = anterior.then(tarea, tarea);
    colas.set(telefono, siguiente);
    const limpiar = () => {
      if (colas.get(telefono) === siguiente) colas.delete(telefono);
    };
    siguiente.then(limpiar, limpiar); // el error lo maneja quien llamó; aquí solo se limpia la cola
    return siguiente;
  }

  async function derivar(telefono, mensajeCliente, textoParaCliente) {
    db.pausar(telefono);
    const texto = textoParaCliente || MENSAJE_DERIVACION_POR_DEFECTO;
    db.guardarMensaje(telefono, 'assistant', texto);
    // Aunque falle el envío al cliente, el equipo igual recibe el aviso.
    const envio = whatsapp.enviarTexto(telefono, texto).catch((error) => {
      log.error(`[agente] No se pudo enviar el mensaje de derivación a ${telefono}: ${error.message}`);
    });
    await Promise.all([envio, notificador.notificar({ tipo: 'derivacion', telefono, mensaje: mensajeCliente })]);
    log.info(`[agente] ${telefono} derivado a humano y en pausa`);
  }

  async function atenderTexto(telefono, texto) {
    db.guardarMensaje(telefono, 'user', texto);

    if (db.estaPausado(telefono)) {
      log.info(`[agente] ${telefono} está en pausa: se guarda el mensaje y no se responde`);
      return { accion: 'pausado' };
    }

    let respuestaIA;
    try {
      respuestaIA = await ia.responder({ systemPrompt: leerSystemPrompt(), historial: db.historial(telefono) });
    } catch (error) {
      log.error(`[agente] Error de IA para ${telefono}: ${error.message}`);
      await derivar(telefono, texto, MENSAJE_ERROR);
      return { accion: 'error' };
    }

    const { derivar: debeDerivar, texto: limpio } = procesarEtiqueta(respuestaIA);
    if (debeDerivar) {
      await derivar(telefono, texto, limpio);
      return { accion: 'derivado' };
    }

    db.guardarMensaje(telefono, 'assistant', limpio);
    await whatsapp.enviarTexto(telefono, limpio);
    return { accion: 'respondido' };
  }

  async function atenderArchivo(telefono, tipo) {
    log.info(`[agente] ${telefono} envió un mensaje de tipo ${tipo}: no se procesa con IA`);
    // Por ejemplo, un comprobante de transferencia: el bot no lo lee, pero el equipo se entera.
    if (notificarArchivos && TIPOS_ARCHIVO.has(tipo) && tipo !== 'sticker') {
      await notificador.notificar({ tipo: 'archivo', telefono, motivo: tipo });
    }
    return { accion: 'ignorado', tipo };
  }

  return {
    manejarTexto: (telefono, texto) => encolar(telefono, () => atenderTexto(telefono, texto)),
    manejarArchivo: (telefono, tipo) => encolar(telefono, () => atenderArchivo(telefono, tipo)),
  };
}
