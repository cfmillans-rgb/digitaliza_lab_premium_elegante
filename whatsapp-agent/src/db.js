// Memoria en SQLite: últimos 10 mensajes por número, estado activo/pausado y mensajes ya procesados.
import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';

export const MAX_MENSAJES = 10;

export function crearBaseDeDatos(rutaArchivo) {
  if (rutaArchivo !== ':memory:') fs.mkdirSync(path.dirname(rutaArchivo), { recursive: true });
  const db = new Database(rutaArchivo);
  db.pragma('journal_mode = WAL');

  db.exec(`
    CREATE TABLE IF NOT EXISTS mensajes (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      telefono   TEXT NOT NULL,
      rol        TEXT NOT NULL CHECK (rol IN ('user', 'assistant')),
      contenido  TEXT NOT NULL,
      creado_en  TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_mensajes_telefono ON mensajes (telefono, id);

    CREATE TABLE IF NOT EXISTS contactos (
      telefono       TEXT PRIMARY KEY,
      estado         TEXT NOT NULL DEFAULT 'activo' CHECK (estado IN ('activo', 'pausado')),
      actualizado_en TEXT NOT NULL DEFAULT (datetime('now'))
    );

    -- Meta puede reenviar el mismo aviso: guardamos el id (wamid) para no responder dos veces.
    CREATE TABLE IF NOT EXISTS procesados (
      wamid     TEXT PRIMARY KEY,
      creado_en TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  const insertar = db.prepare('INSERT INTO mensajes (telefono, rol, contenido) VALUES (?, ?, ?)');
  const recortar = db.prepare(`
    DELETE FROM mensajes
    WHERE telefono = ? AND id NOT IN (
      SELECT id FROM mensajes WHERE telefono = ? ORDER BY id DESC LIMIT ${MAX_MENSAJES}
    )`);
  const leerHistorial = db.prepare(
    `SELECT rol, contenido FROM mensajes WHERE telefono = ? ORDER BY id DESC LIMIT ${MAX_MENSAJES}`
  );
  const leerEstado = db.prepare('SELECT estado, actualizado_en FROM contactos WHERE telefono = ?');
  const guardarEstado = db.prepare(`
    INSERT INTO contactos (telefono, estado, actualizado_en) VALUES (?, ?, datetime('now'))
    ON CONFLICT (telefono) DO UPDATE SET estado = excluded.estado, actualizado_en = excluded.actualizado_en`);
  const marcar = db.prepare('INSERT OR IGNORE INTO procesados (wamid) VALUES (?)');
  const limpiarProcesados = db.prepare("DELETE FROM procesados WHERE creado_en < datetime('now', '-7 days')");

  const guardarMensaje = db.transaction((telefono, rol, contenido) => {
    insertar.run(telefono, rol, contenido);
    recortar.run(telefono, telefono);
  });

  return {
    guardarMensaje(telefono, rol, contenido) {
      guardarMensaje(telefono, rol, contenido);
    },
    historial(telefono) {
      return leerHistorial.all(telefono).reverse().map((f) => ({ role: f.rol, content: f.contenido }));
    },
    estado(telefono) {
      return leerEstado.get(telefono)?.estado ?? 'activo';
    },
    detalle(telefono) {
      const fila = leerEstado.get(telefono);
      return {
        telefono,
        estado: fila?.estado ?? 'activo',
        actualizadoEn: fila?.actualizado_en ?? null,
        mensajes: leerHistorial.all(telefono).length,
      };
    },
    estaPausado(telefono) {
      return this.estado(telefono) === 'pausado';
    },
    pausar(telefono) {
      guardarEstado.run(telefono, 'pausado');
    },
    reanudar(telefono) {
      guardarEstado.run(telefono, 'activo');
    },
    // Devuelve true si el mensaje es nuevo; false si ya se había procesado.
    marcarProcesado(wamid) {
      if (Math.random() < 0.01) limpiarProcesados.run();
      return marcar.run(wamid).changes === 1;
    },
    cerrar() {
      db.close();
    },
  };
}
