// Normaliza el historial: une mensajes seguidos del mismo rol y hace que empiece con el cliente.
export function normalizarHistorial(historial) {
  const resultado = [];
  for (const { role, content } of historial) {
    if (!content?.trim()) continue;
    const ultimo = resultado[resultado.length - 1];
    if (ultimo && ultimo.role === role) ultimo.content += `\n${content}`;
    else resultado.push({ role, content });
  }
  while (resultado.length && resultado[0].role !== 'user') resultado.shift();
  return resultado;
}
