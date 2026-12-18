import { test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { crearBaseDeDatos, MAX_MENSAJES } from '../src/db.js';
import { crearAgente, procesarEtiqueta, MENSAJE_DERIVACION_POR_DEFECTO } from '../src/services/agente.js';
import { crearApp } from '../src/app.js';
import { extraerMensajes, firmaValida } from '../src/routes/webhook.js';
import { normalizarHistorial } from '../src/services/ai/historial.js';
import { dividirTexto } from '../src/services/whatsapp.js';

const silencio = { info() {}, warn() {}, error() {} };
const TEL = '56911112222';

function armar({ respuestas = [], appSecret = '' } = {}) {
  const db = crearBaseDeDatos(':memory:');
  const enviados = [];
  const avisos = [];
  const llamadasIA = [];
  const whatsapp = { enviarTexto: async (para, texto) => enviados.push({ para, texto }) };
  const notificador = { notificar: async (e) => avisos.push(e) };
  const ia = {
    responder: async (args) => {
      llamadasIA.push(args);
      const r = respuestas.shift();
      if (r instanceof Error) throw r;
      return r ?? 'Hola';
    },
  };
  const agente = crearAgente({ db, ia, whatsapp, notificador, leerSystemPrompt: () => 'PROMPT', log: silencio });
  const config = { whatsapp: { verifyToken: 'verifica', appSecret }, adminApiKey: 'clave-admin' };
  const app = crearApp({ config, db, agente, whatsapp, log: silencio });
  return { db, enviados, avisos, llamadasIA, agente, app };
}

async function conServidor(app, fn) {
  const servidor = app.listen(0);
  await new Promise((r) => servidor.once('listening', r));
  const base = `http://127.0.0.1:${servidor.address().port}`;
  try {
    return await fn(base);
  } finally {
    servidor.close();
  }
}

function avisoMeta(mensajes, statuses) {
  return {
    object: 'whatsapp_business_account',
    entry: [{ id: '1', changes: [{ field: 'messages', value: { messaging_product: 'whatsapp', messages: mensajes, statuses } }] }],
  };
}

const esperar = (ms = 30) => new Promise((r) => setTimeout(r, ms));

test('procesarEtiqueta quita la etiqueta y detecta la derivación', () => {
  assert.deepEqual(procesarEtiqueta('Te comunico con el equipo.\n[DERIVAR_HUMANO]'), { derivar: true, texto: 'Te comunico con el equipo.' });
  assert.deepEqual(procesarEtiqueta('Hola 👋'), { derivar: false, texto: 'Hola 👋' });
  assert.deepEqual(procesarEtiqueta('[DERIVAR_HUMANO]'), { derivar: true, texto: '' });
});

test('la base guarda solo los últimos 10 mensajes por número', () => {
  const db = crearBaseDeDatos(':memory:');
  for (let i = 1; i <= 15; i++) db.guardarMensaje(TEL, i % 2 ? 'user' : 'assistant', `m${i}`);
  db.guardarMensaje('56933334444', 'user', 'otro');
  const h = db.historial(TEL);
  assert.equal(h.length, MAX_MENSAJES);
  assert.equal(h[0].content, 'm6');
  assert.equal(h.at(-1).content, 'm15');
  assert.equal(db.historial('56933334444').length, 1);
});

test('marcarProcesado evita responder dos veces el mismo mensaje', () => {
  const db = crearBaseDeDatos(':memory:');
  assert.equal(db.marcarProcesado('wamid.1'), true);
  assert.equal(db.marcarProcesado('wamid.1'), false);
});

test('responde con la IA y guarda la conversación', async () => {
  const { agente, enviados, db, llamadasIA } = armar({ respuestas: ['Hola, soy el asistente virtual de Digitaliza Lab.'] });
  const r = await agente.manejarTexto(TEL, 'Hola');
  assert.equal(r.accion, 'respondido');
  assert.deepEqual(enviados, [{ para: TEL, texto: 'Hola, soy el asistente virtual de Digitaliza Lab.' }]);
  assert.equal(llamadasIA[0].systemPrompt, 'PROMPT');
  assert.deepEqual(llamadasIA[0].historial, [{ role: 'user', content: 'Hola' }]);
  assert.equal(db.historial(TEL).length, 2);
});

test('[DERIVAR_HUMANO]: quita la etiqueta, pausa el número y avisa', async () => {
  const { agente, enviados, avisos, db } = armar({ respuestas: ['Te comunico con el equipo. [DERIVAR_HUMANO]'] });
  const r = await agente.manejarTexto(TEL, 'Quiero hablar con una persona');
  assert.equal(r.accion, 'derivado');
  assert.equal(enviados[0].texto, 'Te comunico con el equipo.');
  assert.ok(!enviados[0].texto.includes('DERIVAR'));
  assert.equal(db.estado(TEL), 'pausado');
  assert.deepEqual(avisos, [{ tipo: 'derivacion', telefono: TEL, mensaje: 'Quiero hablar con una persona' }]);
});

test('si la IA solo manda la etiqueta, se usa el mensaje por defecto', async () => {
  const { agente, enviados } = armar({ respuestas: ['[DERIVAR_HUMANO]'] });
  await agente.manejarTexto(TEL, 'ayuda');
  assert.equal(enviados[0].texto, MENSAJE_DERIVACION_POR_DEFECTO);
});

test('con el número en pausa guarda el mensaje pero no responde ni llama a la IA', async () => {
  const { agente, enviados, db, llamadasIA } = armar();
  db.pausar(TEL);
  const r = await agente.manejarTexto(TEL, '¿Hola?');
  assert.equal(r.accion, 'pausado');
  assert.equal(enviados.length, 0);
  assert.equal(llamadasIA.length, 0);
  assert.equal(db.historial(TEL).at(-1).content, '¿Hola?');
});

test('si la IA falla, avisa al cliente y deriva', async () => {
  const { agente, enviados, db, avisos } = armar({ respuestas: [new Error('caída')] });
  const r = await agente.manejarTexto(TEL, 'Hola');
  assert.equal(r.accion, 'error');
  assert.equal(enviados.length, 1);
  assert.equal(db.estado(TEL), 'pausado');
  assert.equal(avisos.length, 1);
});

test('GET /webhook responde el challenge solo con el token correcto', async () => {
  const { app } = armar();
  await conServidor(app, async (base) => {
    const ok = await fetch(`${base}/webhook?hub.mode=subscribe&hub.verify_token=verifica&hub.challenge=12345`);
    assert.equal(ok.status, 200);
    assert.equal(await ok.text(), '12345');
    const mal = await fetch(`${base}/webhook?hub.mode=subscribe&hub.verify_token=otro&hub.challenge=12345`);
    assert.equal(mal.status, 403);
  });
});

test('POST /webhook: 200 inmediato, solo texto, ignora estados y duplicados', async () => {
  const { app, enviados, llamadasIA } = armar({ respuestas: ['Respuesta 1'] });
  await conServidor(app, async (base) => {
    const cuerpo = avisoMeta(
      [{ from: TEL, id: 'wamid.A', timestamp: '1', type: 'text', text: { body: 'Hola' } }],
      [{ id: 'wamid.X', status: 'delivered', recipient_id: TEL }]
    );
    const enviar = () => fetch(`${base}/webhook`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo) });
    assert.equal((await enviar()).status, 200);
    assert.equal((await enviar()).status, 200); // reintento de Meta
    const soloEstado = avisoMeta(undefined, [{ id: 'wamid.Y', status: 'read', recipient_id: TEL }]);
    await fetch(`${base}/webhook`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(soloEstado) });
    await esperar();
    assert.equal(llamadasIA.length, 1);
    assert.deepEqual(enviados, [{ para: TEL, texto: 'Respuesta 1' }]);
  });
});

test('POST /webhook: imágenes no pasan por la IA y se avisa al equipo', async () => {
  const { app, llamadasIA, avisos, enviados } = armar();
  await conServidor(app, async (base) => {
    const cuerpo = avisoMeta([{ from: TEL, id: 'wamid.I', type: 'image', image: { id: 'x' } }]);
    await fetch(`${base}/webhook`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo) });
    await esperar();
    assert.equal(llamadasIA.length, 0);
    assert.equal(enviados.length, 0);
    assert.deepEqual(avisos, [{ tipo: 'archivo', telefono: TEL, motivo: 'image' }]);
  });
});

test('POST /webhook rechaza avisos con firma inválida si hay APP_SECRET', async () => {
  const { app, llamadasIA } = armar({ appSecret: 'secreto' });
  await conServidor(app, async (base) => {
    const cuerpo = JSON.stringify(avisoMeta([{ from: TEL, id: 'wamid.S', type: 'text', text: { body: 'Hola' } }]));
    const sinFirma = await fetch(`${base}/webhook`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: cuerpo });
    assert.equal(sinFirma.status, 401);
    const firma = 'sha256=' + crypto.createHmac('sha256', 'secreto').update(cuerpo).digest('hex');
    const conFirma = await fetch(`${base}/webhook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Hub-Signature-256': firma },
      body: cuerpo,
    });
    assert.equal(conFirma.status, 200);
    await esperar();
    assert.equal(llamadasIA.length, 1);
  });
});

test('POST /resume/:phone exige ADMIN_API_KEY y reactiva el número', async () => {
  const { app, db } = armar();
  db.pausar(TEL);
  await conServidor(app, async (base) => {
    assert.equal((await fetch(`${base}/resume/${TEL}`, { method: 'POST' })).status, 401);
    assert.equal((await fetch(`${base}/resume/${TEL}`, { method: 'POST', headers: { 'x-api-key': 'mala' } })).status, 401);
    const ok = await fetch(`${base}/resume/+${TEL}`, { method: 'POST', headers: { Authorization: 'Bearer clave-admin' } });
    assert.equal(ok.status, 200);
    assert.equal((await ok.json()).estado, 'activo');
    assert.equal(db.estado(TEL), 'activo');
  });
});

test('utilidades: extraerMensajes, firmaValida, normalizarHistorial, dividirTexto', () => {
  assert.deepEqual(extraerMensajes({ object: 'otra_cosa' }), []);
  assert.equal(firmaValida('s', Buffer.from('x'), 'sha256=malo'), false);
  assert.deepEqual(
    normalizarHistorial([
      { role: 'assistant', content: 'a' },
      { role: 'user', content: 'u1' },
      { role: 'user', content: 'u2' },
      { role: 'assistant', content: 'b' },
    ]),
    [{ role: 'user', content: 'u1\nu2' }, { role: 'assistant', content: 'b' }]
  );
  const partes = dividirTexto('palabra '.repeat(1000), 4096);
  assert.ok(partes.length === 2 && partes.every((p) => p.length <= 4096));
});

test('si falla el envío a WhatsApp no se cae y el equipo igual recibe el aviso', async () => {
  const { avisos, db } = armar();
  const sinRed = { enviarTexto: async () => { throw new Error('sin red'); } };
  const otro = crearAgente({ db, ia: { responder: async () => 'Hola' }, whatsapp: sinRed, notificador: { notificar: async (e) => avisos.push(e) }, leerSystemPrompt: () => 'P', log: silencio });
  await assert.rejects(otro.manejarTexto(TEL, 'Hola'), /sin red/);
  const derivando = crearAgente({ db, ia: { responder: async () => { throw new Error('x'); } }, whatsapp: sinRed, notificador: { notificar: async (e) => avisos.push(e) }, leerSystemPrompt: () => 'P', log: silencio });
  const r = await derivando.manejarTexto('56955556666', 'Hola');
  assert.equal(r.accion, 'error');
  assert.equal(avisos.at(-1).telefono, '56955556666');
  // la cola sigue funcionando después de un error
  await assert.rejects(otro.manejarTexto(TEL, 'otra vez'), /sin red/);
});
