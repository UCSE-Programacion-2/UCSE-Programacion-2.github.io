---
title: "Express.js Cheatsheet"
shortTitle: "Express"
description: "Guía de referencia rápida de Express.js para crear APIs REST en Node.js: inicialización, middlewares integrados, Router, métodos de Application/Request/Response y rutas."
modules: ["Módulo 2"]
tags: ["Express", "Node.js", "API REST", "Backend", "Router", "Middleware", "HTTP"]
badge: "Backend & API REST"
icon: "EX"
accent: "mod-2"
order: 3
updatedAt: "2027"
sourceNote: "Adaptado de QuickRef.ME (Express) y alineado a Express 5 / Node.js LTS de la cátedra Programación II (con correcciones de sintaxis y descripciones en español)."
---

## Primeros Pasos

### Hola Mundo (API mínima)

1. Crear la carpeta del proyecto e inicializar `package.json`:

```bash
mkdir myapp
cd myapp
npm init -y
```

2. Instalar Express:

```bash
npm install express
```

3. Crear `index.js` con el servidor básico (si usás `import`, agregá `"type": "module"` en tu `package.json`; en CommonJS clásico se usa `const express = require("express")`):

```javascript
import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.send("¡Hola Mundo!");
});

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});
```

4. Ejecutar la aplicación (con `--watch` en Node.js moderno se reinicia al guardar cambios):

```bash
node --watch index.js
```

## Referencia de API

### Funciones y middlewares de `express()`

| Función | Descripción | Referencia |
| --- | --- | --- |
| `express.json()` | Parsea cuerpos entrantes con `Content-Type: application/json` y los deja en `req.body` | [Docs](https://expressjs.com/en/5x/api.html#express.json) |
| `express.urlencoded({ extended: true })` | Parsea cuerpos de formularios (`x-www-form-urlencoded`) | [Docs](https://expressjs.com/en/5x/api.html#express.urlencoded) |
| `express.static("public")` | Sirve archivos estáticos (HTML, CSS, JS, imágenes) | [Docs](https://expressjs.com/en/5x/api.html#express.static) |
| `express.Router()` | Crea un enrutador modular y montable | [Docs](https://expressjs.com/en/5x/api.html#express.router) |
| `express.raw()` | Parsea el cuerpo como un `Buffer` binario | [Docs](https://expressjs.com/en/5x/api.html#express.raw) |
| `express.text()` | Parsea el cuerpo como texto plano (`string`) | [Docs](https://expressjs.com/en/5x/api.html#express.text) |

### `Router`

| Método | Descripción | Referencia |
| --- | --- | --- |
| `router.use()` | Monta middlewares o sub-routers en el router | [Docs](https://expressjs.com/en/5x/api.html#router.use) |
| `router.METHOD()` | Define una ruta para un verbo HTTP (`get`, `post`, `put`, `patch`, `delete`, etc.) | [Docs](https://expressjs.com/en/5x/api.html#router.METHOD) |
| `router.all()` | Atiende cualquier verbo HTTP en la ruta indicada | [Docs](https://expressjs.com/en/5x/api.html#router.all) |
| `router.route(path)` | Encadena varios verbos HTTP sobre una misma ruta | [Docs](https://expressjs.com/en/5x/api.html#router.route) |
| `router.param(name, cb)` | Ejecuta un callback cuando aparece cierto parámetro en la URL | [Docs](https://expressjs.com/en/5x/api.html#router.param) |

### `Application` (`app`)

```javascript
import express from "express";

const app = express();
app.locals.title = "Mi App";
app.locals.email = "contacto@miapp.com";

console.log(app.locals.title); // "Mi App"
console.log(app.locals.email); // "contacto@miapp.com"
```

**Propiedades y eventos:**

| Elemento | Tipo | Descripción |
| --- | --- | --- |
| `app.locals` | Propiedad | Variables locales disponibles durante toda la vida de la app |
| `app.mountpath` | Propiedad | Patrón de ruta donde se monta una sub-aplicación |
| `mount` | Evento | Se dispara en la sub-app cuando se monta en una app padre |

**Métodos principales:**

| Método | Descripción |
| --- | --- |
| `app.use()` | Monta middlewares o routers en la app |
| `app.get(path, cb)` / `app.post()` / `app.put()` / `app.delete()` | Define handlers para verbos HTTP específicos |
| `app.all(path, cb)` | Atiende cualquier verbo HTTP en esa ruta |
| `app.route(path)` | Permite encadenar verbos HTTP sobre una misma ruta |
| `app.param(name, cb)` | Registra un callback para un parámetro de ruta |
| `app.listen(port, cb)` | Inicia el servidor HTTP escuchando en un puerto |
| `app.set(name, val)` / `app.get(name)` | Guarda o consulta configuraciones de la app |
| `app.enable(name)` / `app.disable(name)` | Activa o desactiva un ajuste booleano |
| `app.enabled(name)` / `app.disabled(name)` | Comprueba si un ajuste booleano está activo o inactivo |
| `app.path()` | Devuelve la ruta canónica de la app |

### `Request` (`req`)

**Propiedades más usadas:**

| Propiedad | Descripción |
| --- | --- |
| `req.body` | Datos enviados en el cuerpo (requiere `express.json()` o `express.urlencoded()`) |
| `req.params` | Parámetros dinámicos de la ruta (ej. `/users/:id` -> `req.params.id`) |
| `req.query` | Parámetros de consulta en la URL (ej. `?page=2` -> `req.query.page`) |
| `req.method` | Verbo HTTP (`GET`, `POST`, `PUT`, `DELETE`, etc.) |
| `req.path` | Parte de la ruta de la URL (sin *query string*) |
| `req.originalUrl` | URL original completa de la petición |
| `req.baseUrl` | Ruta base donde se montó el router |
| `req.hostname` | Nombre de host del header `Host` |
| `req.protocol` / `req.secure` | Protocolo (`http`/`https`) y booleano si es HTTPS |
| `req.ip` / `req.ips` | Dirección IP del cliente (o lista con `trust proxy`) |
| `req.cookies` / `req.signedCookies` | Cookies parseadas (requiere `cookie-parser`) |
| `req.subdomains` | Array de subdominios del host |
| `req.app` | Referencia a la instancia de la aplicación Express |
| `req.route` | Información de la ruta que coincidió |
| `req.fresh` / `req.stale` | Indica si la caché del cliente sigue vigente o expiró |
| `req.xhr` | `true` si la petición incluye `X-Requested-With: XMLHttpRequest` |

**Métodos principales:**

| Método | Descripción |
| --- | --- |
| `req.get(field)` | Lee el valor de una cabecera HTTP (insensible a mayúsculas) |
| `req.is(type)` | Comprueba si el `Content-Type` coincide con el tipo indicado |
| `req.accepts(types)` | Verifica qué tipos de respuesta acepta el cliente |
| `req.acceptsCharsets()` / `Encodings()` / `Languages()` | Negociación de codificación, compresión e idioma |
| `req.range(size)` | Parsea la cabecera HTTP `Range` |

> **Nota (Express 5):** El antiguo método `req.param()` fue eliminado en Express 5. Usá siempre `req.params`, `req.query` o `req.body` según corresponda.

### `Response` (`res`)

```javascript
app.get("/", (req, res) => {
    console.log(res.headersSent); // false
    res.send("OK");
    console.log(res.headersSent); // true
});
```

**Propiedades:**

| Propiedad | Descripción |
| --- | --- |
| `res.headersSent` | Booleano: indica si ya se enviaron las cabeceras HTTP |
| `res.locals` | Variables locales visibles solo durante el ciclo de esa respuesta |
| `res.app` | Referencia a la instancia de la aplicación Express |

**Métodos principales:**

| Método | Descripción |
| --- | --- |
| `res.status(code)` | Establece el código de estado HTTP (encadenable) |
| `res.send(body)` | Envía respuesta de varios tipos (texto, HTML, objeto, buffer) |
| `res.json(body)` | Envía una respuesta JSON con `Content-Type: application/json` |
| `res.jsonp(body)` | Envía respuesta JSON con soporte JSONP |
| `res.sendStatus(code)` | Establece el código HTTP y envía su mensaje estándar como cuerpo |
| `res.end()` | Finaliza el proceso de respuesta (sin enviar cuerpo adicional) |
| `res.redirect([status,] url)` | Redirige la petición hacia otra URL |
| `res.sendFile(path)` | Envía un archivo como respuesta |
| `res.download(path)` | Fuerza la descarga de un archivo en el cliente |
| `res.set(field, val)` / `res.get(field)` | Define o consulta cabeceras de respuesta |
| `res.append(field, val)` | Agrega un valor a una cabecera HTTP existente |
| `res.type(type)` | Establece el `Content-Type` según extensión o MIME |
| `res.cookie(name, val, opts)` / `res.clearCookie()` | Crea o elimina cookies |
| `res.attachment([file])` | Configura `Content-Disposition: attachment` |
| `res.format(obj)` | Responde distinto según el header `Accept` |
| `res.links()` / `res.location()` / `res.vary()` | Configura cabeceras `Link`, `Location` y `Vary` |

## Ejemplos Prácticos

### Rutas y verbos HTTP

```javascript
import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Petición GET a la página principal");
});

app.post("/", (req, res) => {
    res.status(201).json({ recibido: req.body });
});

app.delete("/", (req, res) => {
    res.send("Petición DELETE a la página principal");
});

app.all("/secret", (req, res, next) => {
    console.log("Accediendo a la sección secreta...");
    next(); // Pasa el control al siguiente handler
});
```

### `Router` modular

```javascript
import express from "express";

const router = express.Router();

// Middleware que se ejecuta en todas las rutas de este router
router.use((req, res, next) => {
    console.log("Pasó por el router:", req.method, req.originalUrl);
    next();
});

// Responderá a GET /api/events cuando se monte con app.use("/api", router)
router.get("/events", (req, res) => {
    res.json([]);
});

export default router;
```

### Parámetros de ruta (`req.params`) y `query` (`req.query`)

```javascript
// GET /users/42?activo=true
app.get("/users/:id", (req, res) => {
    const { id } = req.params;
    const { activo } = req.query;
    res.json({ user: id, activo: activo === "true" });
});
```

### Respuestas JSON y cierre con `res.end()`

```javascript
res.json(null);
res.json({ user: "tobi" });
res.status(500).json({ error: "Error interno del servidor" });

res.end();
res.status(404).end();
```

### Middlewares encadenados y manejo de errores

```javascript
function logOriginalUrl(req, res, next) {
    console.log("ReqURL:", req.originalUrl);
    next();
}

function logMethod(req, res, next) {
    console.log("Tipo de petición:", req.method);
    next();
}

const log = [logOriginalUrl, logMethod];

app.get("/user/:id", log, (req, res) => {
    res.send("Info del usuario");
});

// Middleware de manejo de errores (siempre lleva 4 parámetros)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: err.message || "Error inesperado" });
});
```

### Configuración booleana (`enable` / `disable` / `disabled`)

```javascript
app.disable("trust proxy");
app.get("trust proxy"); // false
app.disabled("trust proxy"); // true

app.enable("trust proxy");
app.disabled("trust proxy"); // false
```

### Arranque del servidor (`app.listen`)

```javascript
import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`API lista en http://localhost:${PORT}`);
});
```
