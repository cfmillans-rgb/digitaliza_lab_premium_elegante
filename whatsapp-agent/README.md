# Agente de WhatsApp de Digitaliza Lab

Bot que contesta los WhatsApp de Digitaliza Lab con IA y deriva a una persona cuando hace falta.

- **Node.js + Express**, en módulos separados.
- **WhatsApp Cloud API de Meta**, conectada directo (sin ManyChat ni Twilio).
- **IA intercambiable** desde el `.env`: Gemini (`gemini-2.5-flash`) u OpenAI (`gpt-4o-mini`).
- **SQLite**: guarda los últimos 10 mensajes de cada número y si el bot está **activo** o **pausado** para ese número.
- **Derivación a humano**: cuando la IA responde con `[DERIVAR_HUMANO]`, el bot quita la etiqueta, envía el mensaje al cliente, pausa ese número y avisa al equipo.

> Esta carpeta es independiente del sitio web: el sitio (Eleventy, carpeta `src/`) no la usa ni la publica. Tiene su propio `package.json`.

## Cómo funciona

```
Cliente escribe por WhatsApp
        │
        ▼
Meta ──POST /webhook──► servidor responde 200 al tiro
                            │
                            ├─ ¿es un estado (enviado, leído)? → se ignora
                            ├─ ¿es imagen, audio o documento? → no pasa por la IA; se avisa al equipo
                            ├─ ¿el número está en pausa? → se guarda el mensaje y no se responde
                            └─ texto → IA (system prompt + últimos 10 mensajes)
                                          │
                                          ├─ respuesta normal → se envía al cliente
                                          └─ trae [DERIVAR_HUMANO] → se quita la etiqueta, se envía,
                                                                     se pausa el número y se avisa al equipo
```

Si la IA falla (sin saldo, clave mala, caída), el bot le dice al cliente que el equipo le escribirá, pausa el número y avisa.

## Estructura

```
whatsapp-agent/
  prompts/systemPrompt.txt     instrucciones del bot (se leen en cada mensaje: se editan sin reiniciar)
  src/
    index.js                   arranque del servidor
    app.js                     Express y rutas
    config.js                  lee el .env
    db.js                      SQLite: historial, pausa y mensajes ya procesados
    routes/webhook.js          GET y POST /webhook
    routes/admin.js            /resume, /pause, /status y /send (con ADMIN_API_KEY)
    services/agente.js         lógica: memoria, IA, [DERIVAR_HUMANO] y pausa
    services/whatsapp.js       envío de mensajes por la Cloud API
    services/notificaciones.js avisos al equipo
    services/ai/               gemini.js, openai.js e index.js (elige según AI_PROVIDER)
  scripts/simular-mensaje.js   simula un mensaje de Meta en local
  test/                        pruebas (npm test)
  .env.example                 variables de entorno (copiar como .env)
```

## 1. Instalar y probar en tu computador

Necesitas **Node.js 20 o superior**.

```bash
cd whatsapp-agent
npm install
cp .env.example .env      # en Windows: copy .env.example .env
npm test                  # pruebas automáticas, no usan Meta ni la IA
```

Completa el `.env` (ver el punto 3 para sacar los datos de Meta):

| Variable | Qué es |
| --- | --- |
| `WHATSAPP_TOKEN` | Token de acceso de la Cloud API |
| `WHATSAPP_PHONE_NUMBER_ID` | Identificador del número de teléfono (no el número) |
| `WHATSAPP_VERIFY_TOKEN` | Una palabra que tú inventas; la misma que pondrás en Meta |
| `WHATSAPP_APP_SECRET` | Clave secreta de la app: comprueba que los avisos vienen de Meta |
| `AI_PROVIDER` | `gemini` u `openai` |
| `GEMINI_API_KEY` / `OPENAI_API_KEY` | La clave del proveedor que elegiste ([Google AI Studio](https://aistudio.google.com/apikey) o [OpenAI](https://platform.openai.com/api-keys)) |
| `ADMIN_API_KEY` | Clave larga para las rutas de administración |
| `ADMIN_WHATSAPP` | Tu número (569XXXXXXXX) para recibir los avisos de derivación |
| `NOTIFY_WEBHOOK_URL` | Opcional: recibe cada aviso por POST (Make, Zapier, Slack…) |

Arranca el servidor:

```bash
npm run dev      # se reinicia solo al guardar
```

Prueba rápida sin WhatsApp, en otra terminal:

```bash
npm run simular -- "Hola, ¿qué incluye la auditoría?" 56912345678
curl -H "x-api-key: TU_ADMIN_API_KEY" http://localhost:3000/status/56912345678
```

El servidor intentará responder por WhatsApp; si el token o el número no son reales, verás el error en la consola, pero la respuesta de la IA queda en el historial de `/status`.

### Probar con WhatsApp de verdad usando ngrok

Meta necesita una dirección pública con HTTPS. [ngrok](https://ngrok.com/download) crea una que apunta a tu computador:

```bash
ngrok http 3000
```

Copia la dirección `https://….ngrok-free.app` que te muestra y úsala en el punto 3 como `https://….ngrok-free.app/webhook`. La dirección cambia cada vez que reinicias ngrok (en el plan gratis): si cambia, actualízala en Meta.

## 2. Publicar el servidor (Render o Railway)

El bot tiene que estar encendido siempre para recibir mensajes. En los dos servicios, el proyecto se publica desde este repositorio de GitHub.

**Importante sobre SQLite:** el archivo de la base de datos debe guardarse en un **disco persistente**; si no, el historial y las pausas se borran en cada publicación o reinicio.

### Render

1. En [render.com](https://render.com): **New › Web Service** y elige este repositorio.
2. **Root Directory:** `whatsapp-agent`
3. **Build Command:** `npm install` · **Start Command:** `npm start`
4. **Instance type:** uno pagado (Starter). El gratis se apaga tras un rato sin visitas y tarda en despertar, y no permite disco persistente.
5. **Disks › Add disk:** ruta de montaje `/var/data`, 1 GB.
6. **Environment:** carga todas las variables del `.env` y además `DB_PATH=/var/data/agente.db`. No hace falta `PORT`: Render lo pone solo.
7. Publica. Tu webhook queda en `https://TU-SERVICIO.onrender.com/webhook`.

### Railway

1. En [railway.app](https://railway.app): **New Project › Deploy from GitHub repo** y elige este repositorio.
2. En **Settings › Root Directory:** `whatsapp-agent`. Railway detecta Node y usa `npm start`.
3. **Add Volume** al servicio, con ruta de montaje `/data`.
4. En **Variables**, carga las del `.env` y además `DB_PATH=/data/agente.db`.
5. En **Settings › Networking › Generate Domain** para tener una dirección pública. Tu webhook queda en `https://TU-DOMINIO.up.railway.app/webhook`.

Revisa que funcione abriendo `https://TU-DIRECCION/health`: debe decir `{"ok":true}`.

## 3. Conectar el webhook en Meta for Developers

1. Entra a [developers.facebook.com](https://developers.facebook.com/apps) › **Crear app**, con el caso de uso de **WhatsApp** (conectar con clientes por WhatsApp), y asóciala al portfolio comercial de Digitaliza Lab.
2. En **WhatsApp › Configuración de la API** verás:
   - un **número de prueba** de Meta y su **Identificador del número de teléfono** → `WHATSAPP_PHONE_NUMBER_ID`;
   - un **token de acceso temporal** (dura 24 horas) → `WHATSAPP_TOKEN`, solo para probar;
   - la lista **Para**: agrega ahí tu celular para poder escribirle al número de prueba.
3. En **Configuración de la app › Básica**, copia la **Clave secreta de la app** → `WHATSAPP_APP_SECRET`.
4. En **WhatsApp › Configuración › Webhook**:
   - **URL de devolución de llamada:** `https://TU-DIRECCION/webhook`
   - **Token de verificación:** el mismo valor de `WHATSAPP_VERIFY_TOKEN`
   - Pulsa **Verificar y guardar**. El servidor tiene que estar encendido: responde el desafío de Meta solo si el token coincide.
   - En **Campos del webhook**, suscríbete a **messages**.
5. Escribe desde tu celular al número de prueba: el bot debería contestar.

### Pasar a producción

- **Token permanente:** en [business.facebook.com](https://business.facebook.com) › Configuración › **Usuarios del sistema**, crea un usuario del sistema (administrador), asígnale la app y la cuenta de WhatsApp, y genera un token con los permisos `whatsapp_business_messaging` y `whatsapp_business_management`. Ese token va en `WHATSAPP_TOKEN` y no vence.
- **Número real:** en WhatsApp › Configuración de la API › **Agregar número de teléfono**, registra el número de la empresa, con el nombre visible y la verificación que pida Meta. Cambia `WHATSAPP_PHONE_NUMBER_ID` por el del número nuevo.
- Agrega un método de pago en la cuenta de WhatsApp si Meta lo pide.
- Antes de mover el **+56 9 8286 7164**: si hoy está en la app WhatsApp Business, al pasarlo a la Cloud API puede dejar de funcionar en la app (salvo que Meta te ofrezca la opción de "coexistencia" para ese número). Lee las condiciones en Meta antes de hacerlo, o prueba primero con un número distinto.

## 4. Atender a mano y reactivar el bot

Cuando el bot deriva, ese número queda **en pausa**: el bot guarda los mensajes, pero no contesta. Todas estas rutas piden la clave `ADMIN_API_KEY` en el encabezado `x-api-key` (o `Authorization: Bearer …`). El número va con código de país, sin `+`.

```bash
# Reactivar el bot para un número
curl -X POST -H "x-api-key: TU_ADMIN_API_KEY" https://TU-DIRECCION/resume/56912345678

# Pausarlo a mano
curl -X POST -H "x-api-key: TU_ADMIN_API_KEY" https://TU-DIRECCION/pause/56912345678

# Ver estado y últimos mensajes
curl -H "x-api-key: TU_ADMIN_API_KEY" https://TU-DIRECCION/status/56912345678

# Responder tú, como persona del equipo (el número sigue en pausa)
curl -X POST -H "x-api-key: TU_ADMIN_API_KEY" -H "Content-Type: application/json" \
  -d '{"texto":"Hola, soy Cami de Digitaliza Lab. Ya confirmé tu pago."}' \
  https://TU-DIRECCION/send/56912345678
```

Con la Cloud API no hay bandeja de entrada como la de la app: para conversar a mano usa `/send`, o conecta una herramienta de atención que trabaje con la Cloud API.

### Avisos de derivación

- **Por WhatsApp a `ADMIN_WHATSAPP`.** WhatsApp solo deja que la empresa envíe un texto libre a alguien que le escribió en las últimas 24 horas. Si tu número no le ha escrito al bot en ese plazo, el aviso no llega (queda el error en el registro). Para avisos siempre disponibles habría que crear una plantilla aprobada en Meta, o usar la opción siguiente.
- **Por `NOTIFY_WEBHOOK_URL`.** Cada aviso se envía como JSON (`tipo`, `telefono`, `mensaje`, `texto`, `fecha`). Sirve para Make, Zapier, Slack o Discord, sin la regla de las 24 horas.
- Siempre quedan en el registro (Logs) de Render o Railway.

## 5. Cambiar la IA o el texto del bot

- **IA:** cambia `AI_PROVIDER` a `gemini` u `openai` (con su clave) y reinicia. El modelo se cambia con `GEMINI_MODEL` u `OPENAI_MODEL`.
- **Texto e información:** edita `prompts/systemPrompt.txt`. Tiene los servicios, precios, plazos, links de pago, cuenta para transferir, reembolsos y asesoría tal como están en el sitio. Si cambian en el sitio (`src/_data/precios.json`, `pagos.json`, `empresa.json`, `terminos.html` o `entrega-y-reembolso.html`), cámbialos aquí también: el bot no los lee del sitio.
- La etiqueta `[DERIVAR_HUMANO]` debe seguir escrita igual en el prompt, porque el código la busca así.

## Seguridad

- Los tokens y claves van solo en el `.env` (o en el panel de Render/Railway). El `.env` está en `.gitignore`: no lo subas.
- Con `WHATSAPP_APP_SECRET` el servidor rechaza los avisos que no vienen firmados por Meta. Déjalo vacío solo en pruebas locales.
- Meta a veces reenvía el mismo aviso: el bot guarda el id de cada mensaje y no contesta dos veces.
- El bot no lee imágenes ni documentos (por ejemplo, comprobantes de transferencia): avisa al equipo para que los revise.
