---
title: "JavaScript Cheatsheet"
shortTitle: "JavaScript"
description: "Referencia completa de fundamentos de JavaScript: variables, tipos de datos, operadores, métodos esenciales, funciones, clases, módulos, estructuras de datos, DOM, almacenamiento, Node.js (fs) y ecosistema npm."
modules: ["Módulo 2", "Módulo 3"]
tags: ["ES6+", "Variables", "Operadores", "Funciones", "Arrays", "DOM", "WebStorage", "Node.js", "fs", "Módulos"]
badge: "Fundamentos JS"
icon: "JS"
accent: "mod-3"
order: 1
updatedAt: "2027"
sourceNote: "Base de la cátedra (Frontend-JS/JS-Cheatsheet) ampliada con los fundamentos de JavaScript de la guía de mouredev.pro (con correcciones de sintaxis)."
---

## Variables

```javascript
let variableLet = "Hola"; // Variable de alcance de bloque que puede cambiar
const variableConst = "Mundo"; // Constante de alcance de bloque (no reasignable)
var variableVar = "JavaScript"; // Variable de alcance global o de función (uso heredado)
```

## Tipos de Datos

### Tipos Primitivos

```javascript
let numero = 42; // Number (también decimales como 3.14 o -0.5)
let cadena = "Hola"; // String
let booleano = true; // Boolean (true / false)
let indefinido; // Undefined (sin valor asignado)
let nulo = null; // Null (ausencia intencional de valor)
let simbolo = Symbol("id"); // Symbol (identificador único e inmutable)
let enteroGrande = 9007199254740993n; // BigInt (enteros de precisión arbitraria)
```

### Estructuras Integradas

```javascript
let arreglo = [1, 2, 3, 4]; // Array
let objeto = { clave1: "valor1", clave2: "valor2" }; // Object
let conjunto = new Set([1, 2, 3]); // Set (valores únicos)
let mapa = new Map([["clave", "valor"]]); // Map (pares clave-valor)
let conjuntoDebil = new WeakSet([objeto]); // WeakSet (referencias débiles a objetos)
let mapaDebil = new WeakMap([[objeto, "dato"]]); // WeakMap (claves objeto con referencia débil)
```

### Comprobación de Tipo e Instancia

```javascript
typeof 42; // "number"
typeof "Hola"; // "string"
typeof undefined; // "undefined"
typeof null; // "object" (peculiaridad histórica de JS)

arreglo instanceof Array; // true
conjunto instanceof Set; // true
```

## Operadores

### Operadores Aritméticos

```javascript
let suma = 5 + 3;
let resta = 5 - 3;
let multiplicacion = 5 * 3;
let division = 5 / 3;
let modulo = 5 % 3; // Residuo de la división
let exponenciacion = 5 ** 3;
```

> **Nota:** JavaScript **no** tiene operador `//` para división entera (en JS `//` inicia un comentario). Para obtener la parte entera de una división usá `Math.floor(a / b)` o `Math.trunc(a / b)`.

### Operadores de Comparación e Identidad

```javascript
5 == "5"; // true  — Igualdad (realiza coerción de tipo)
5 === "5"; // false — Igualdad estricta / Identidad (mismo valor y tipo)
5 != "5"; // false — Desigualdad
5 !== "5"; // true  — Desigualdad estricta / No es
a > b; // Mayor que
a < b; // Menor que
a >= b; // Mayor o igual que
a <= b; // Menor o igual que
```

### Operadores de Asignación

```javascript
let x = 10;
x += 5; // x = x + 5
x -= 3; // x = x - 3
x *= 2; // x = x * 2
x /= 2; // x = x / 2
x %= 2; // x = x % 2
x **= 2; // x = x ** 2

// Asignación con operadores bit a bit
x &= 3; // AND bit a bit
x |= 3; // OR bit a bit
x ^= 3; // XOR bit a bit
x <<= 2; // Desplazamiento a la izquierda
x >>= 2; // Desplazamiento a la derecha (con signo)
x >>>= 2; // Desplazamiento a la derecha sin signo
```

### Operadores Lógicos

```javascript
let y = true && false; // AND lógico
let o = true || false; // OR lógico
let no = !true; // NOT lógico
```

### Pertenencia y Propagación (Spread)

```javascript
"nombre" in { nombre: "Ana" }; // true — Comprueba si la propiedad existe en el objeto

const copia = [...[1, 2, 3], 4]; // [1, 2, 3, 4] — Spread en arrays
const fusion = { ...{ a: 1 }, ...{ b: 2 } }; // { a: 1, b: 2 } — Spread en objetos
```

### Operadores Bitwise (Bit a Bit)

| Operador | Nombre | Sintaxis |
| --- | --- | --- |
| `&` | AND bit a bit | `a & b` |
| `\|` | OR bit a bit | `a \| b` |
| `^` | XOR bit a bit | `a ^ b` |
| `~` | NOT bit a bit | `~a` |
| `<<` | Desplazamiento a la izquierda | `a << n` |
| `>>` | Desplazamiento a la derecha | `a >> n` |
| `>>>` | Desplazamiento a la derecha sin signo | `a >>> n` |

## Propiedades y Métodos Importantes

### String

```javascript
let texto = "JavaScript";

texto.length; // Longitud de la cadena (10)
texto.toUpperCase(); // Convierte a mayúsculas ("JAVASCRIPT")
texto.toLowerCase(); // Convierte a minúsculas ("javascript")
texto.charAt(0); // Carácter en el índice indicado ("J")
texto.concat(" ES6+"); // Une dos o más cadenas
texto.includes("Java"); // Verifica si incluye "Java" (true)
texto.indexOf("Script"); // Índice de la primera ocurrencia (4)
texto.replace("Java", "Type"); // Reemplaza la primera aparición ("TypeScript")
texto.split(" "); // Divide la cadena en un array
texto.substring(0, 4); // Subcadena del índice 0 al 4 ("Java")
texto.slice(-6); // Extrae una porción (acepta índices negativos: "Script")
```

### Number

```javascript
let numero = 123.456;

numero.toFixed(2); // Redondea a 2 decimales y devuelve String ("123.46")
numero.toString(); // Convierte a cadena ("123.456")
Number.isInteger(42); // Verifica si es un número entero (true)
Number.parseFloat("123.456"); // Convierte cadena a número decimal (123.456)
Number.parseInt("123.456"); // Convierte cadena a número entero (123)
isNaN("abc"); // Determina si el valor no es un número válido (true)
isFinite(100); // Determina si es un número finito (true)
```

### Math

```javascript
Math.PI; // Propiedad PI (3.14159...)
Math.round(4.7); // Redondea al entero más cercano (5)
Math.ceil(4.1); // Redondea hacia arriba (5)
Math.floor(4.9); // Redondea hacia abajo (4)
Math.trunc(4.9); // Elimina la parte decimal sin redondear (4)
Math.sqrt(16); // Raíz cuadrada (4)
Math.pow(2, 3); // Potencia de 2 elevado a 3 (8)
Math.random(); // Número aleatorio entre 0 (incl.) y 1 (excl.)
Math.abs(-5); // Valor absoluto (5)
Math.max(3, 9, 1); // Devuelve el valor máximo (9)
Math.min(3, 9, 1); // Devuelve el valor mínimo (1)
```

### Date y JSON

```javascript
Date.now(); // Marca de tiempo actual en milisegundos
Date.parse("2027-03-22"); // Convierte una cadena de fecha a milisegundos

const textoJson = JSON.stringify({ curso: "Programación II" }); // Objeto -> cadena JSON
const objetoJs = JSON.parse(textoJson); // Cadena JSON -> objeto JS
```

### Codificación de URIs

```javascript
encodeURI("https://ejemplo.com/hola mundo"); // Codifica una URI completa
decodeURI("https://ejemplo.com/hola%20mundo"); // Decodifica una URI completa
encodeURIComponent("a=1&b=hola mundo"); // Codifica un componente/parámetro de URI
decodeURIComponent("a%3D1%26b%3Dhola%20mundo"); // Decodifica un componente de URI
```

## Estructuras Condicionales

### If-Else / Else-If

```javascript
let a = 5;
if (a > 5) {
    console.log("a es mayor que 5");
} else if (a === 5) {
    console.log("a es igual a 5");
} else {
    console.log("a es menor que 5");
}
```

### Operador Ternario

```javascript
let edad = 18;
let puedeVotar = (edad >= 18) ? "Sí" : "No"; // Si edad >= 18 devuelve "Sí", si no "No"
```

### Switch

```javascript
let x = 2;
switch (x) {
    case 1:
        console.log("x es 1");
        break;
    case 2:
        console.log("x es 2");
        break;
    default:
        console.log("x no es 1 ni 2");
}
```

## Estructuras Repetitivas

### For

```javascript
for (let i = 0; i < 5; i++) {
    console.log(i); // Imprime los números del 0 al 4
}
```

### For...of y For...in

```javascript
// for...of recorre valores de un iterable (Array, String, Set, Map)
for (const item of ["HTML", "CSS", "JS"]) {
    console.log(item);
}

// for...in recorre las claves (propiedades enumerables) de un objeto
const alumno = { nombre: "Ana", comision: "A" };
for (const clave in alumno) {
    console.log(clave, alumno[clave]);
}
```

### While

```javascript
let i = 0;
while (i < 5) {
    console.log(i); // Imprime los números del 0 al 4
    i++;
}
```

### Do-While

```javascript
let i = 0;
do {
    console.log(i); // Imprime los números del 0 al 4 (se ejecuta al menos una vez)
    i++;
} while (i < 5);
```

### Break

```javascript
for (let i = 0; i < 10; i++) {
    if (i === 5) {
        break; // Sale del bucle cuando i es igual a 5
    }
    console.log(i);
}
```

### Continue

```javascript
for (let i = 0; i < 10; i++) {
    if (i === 5) {
        continue; // Salta a la siguiente iteración cuando i es igual a 5
    }
    console.log(i);
}
```

## Parseo de Datos

### Parseo de Cadenas a Números

```javascript
let cadenaNumerica = "123.45";
let numeroEntero = parseInt(cadenaNumerica); // 123
let numeroDecimal = parseFloat(cadenaNumerica); // 123.45
let numeroConNumber = Number(cadenaNumerica); // 123.45
```

### Parseo de Números a Cadenas

```javascript
let numero = 123;
let cadena = numero.toString(); // "123"
let cadenaConComillas = String(numero); // "123"
```

## Funciones y Asincronismo

### Declaración y Retorno

En JavaScript las funciones son ciudadanos de primera clase: se pueden asignar a variables, pasar como argumentos y retornar desde otras funciones.

```javascript
function saludar(nombre) {
    return `Hola, ${nombre}`;
}

const sumar = (a, b) => a + b; // Función flecha (arrow function)
```

### Enlace de `this` (`bind`, `call`, `apply`)

```javascript
function presentar(saludo, signo) {
    console.log(`${saludo}, soy ${this.nombre}${signo}`);
}

const persona = { nombre: "Lucas" };

const vinculada = presentar.bind(persona); // Crea una nueva función con `this` fijo
vinculada("Hola", "!");

presentar.call(persona, "Buenas", "."); // Invoca pasando argumentos separados
presentar.apply(persona, ["Hola", "!"]); // Invoca pasando un array de argumentos
```

### Temporizadores (`setTimeout`, `setInterval`)

```javascript
const idTimeout = setTimeout(() => {
    console.log("Ejecutado una vez tras 1 segundo");
}, 1000);
clearTimeout(idTimeout); // Cancela el timeout

const idInterval = setInterval(() => {
    console.log("Ejecutado cada 2 segundos");
}, 2000);
clearInterval(idInterval); // Cancela el intervalo
```

### Peticiones HTTP (`fetch`)

```javascript
const respuesta = await fetch("https://api.ejemplo.com/items");
const datos = await respuesta.json();
```

## Clases, Excepciones y Módulos

### Clases

```javascript
class Estudiante {
    constructor(nombre) {
        this.nombre = nombre;
    }

    saludar() {
        return `Hola, soy ${this.nombre}`;
    }
}

const e = new Estudiante("Sofía");
e instanceof Estudiante; // true
```

### Manejo de Excepciones (`try`, `catch`, `finally`, `throw`)

```javascript
try {
    throw new Error("Algo salió mal"); // Lanza una excepción personalizada
} catch (error) {
    console.error(error.message);
} finally {
    console.log("Se ejecuta siempre (haya error o no)");
}
```

### Módulos ES (`import` / `export`)

```javascript
// archivo: utilidades.js
export function duplicar(n) {
    return n * 2;
}
export default class Logger {}

// archivo: main.js
import Logger, { duplicar } from "./utilidades.js";
```

## Estructuras de Datos

### Arrays

```javascript
const arr = [1, 2, 3];

arr.length; // Cantidad de elementos (3)
arr.push(4); // Agrega al final -> [1, 2, 3, 4]
arr.pop(); // Elimina y retorna el último elemento
arr.shift(); // Elimina y retorna el primer elemento
arr.unshift(0); // Agrega al inicio
arr.indexOf(2); // Índice de la primera ocurrencia (-1 si no existe)
arr.includes(2); // true si el valor está presente
arr.slice(0, 2); // Nueva porción sin mutar el array original
arr.join(", "); // Une elementos en una cadena
arr.reverse(); // Invierte el orden (muta el array)

arr.forEach((el) => console.log(el)); // Ejecuta un callback por cada elemento
const dobles = arr.map((el) => el * 2); // Nuevo array transformado
const pares = arr.filter((el) => el % 2 === 0); // Nuevo array con los que cumplen la condición
const primero = arr.find((el) => el > 1); // Primer elemento que cumple la condición
const total = arr.reduce((acc, el) => acc + el, 0); // Valor acumulado
```

### Conjuntos (`Set`)

```javascript
const set = new Set([1, 2, 3]);

set.size; // Cantidad de elementos (3)
set.add(4); // Agrega un valor único
set.has(2); // true si existe el valor
set.delete(3); // Elimina un valor
set.keys(); // Iterador de los valores
set.values(); // Iterador de los valores
set.entries(); // Iterador de pares [valor, valor]
set.clear(); // Elimina todos los elementos
```

### Mapas (`Map`)

```javascript
const map = new Map([["clave", "valor"]]);

map.size; // Cantidad de pares (1)
map.set("curso", "Prog II"); // Asigna un valor a la clave
map.get("curso"); // Retorna el valor ("Prog II")
map.has("curso"); // true si existe la clave
map.delete("clave"); // Elimina el par de la clave
map.keys(); // Iterador de claves
map.values(); // Iterador de valores
map.entries(); // Iterador de pares [clave, valor]
map.clear(); // Elimina todos los pares
```

### Objetos (`Object`)

```javascript
const obj = { nombre: "Juan", edad: 22 };

obj.nombre; // Acceso con notación de punto
obj["edad"]; // Acceso con corchetes
obj.carrera = "Ing. Informática"; // Agregar propiedad
obj.edad = 23; // Modificar propiedad
delete obj.carrera; // Eliminar propiedad

"nombre" in obj; // true (incluye cadena de prototipos)
Object.hasOwn(obj, "nombre"); // true (recomendado; también existe obj.hasOwnProperty("nombre"))

Object.keys(obj); // Array de claves: ["nombre", "edad"]
Object.values(obj); // Array de valores: ["Juan", 23]
Object.entries(obj); // Array de pares: [["nombre", "Juan"], ["edad", 23]]
Object.assign({}, obj, { activo: true }); // Copia/combina propiedades en un destino
const heredado = Object.create(obj); // Crea un objeto con `obj` como prototipo
Object.freeze(obj); // Impide agregar, borrar o modificar propiedades

const combinado = { ...obj, comision: "2027" }; // Copia y combina usando spread
```

## Navegador: DOM, Eventos y Diálogos

### Consola y Selección en el DOM

```javascript
console.log("Mensaje de depuración"); // Imprime en consola

const porId = document.getElementById("titulo"); // Elemento por ID
const primero = document.querySelector(".tarjeta"); // Primer elemento que coincide con el selector CSS
const todos = document.querySelectorAll("li.item"); // NodeList con todos los que coinciden
```

### Eventos

```javascript
function manejarClick(evento) {
    console.log("Click en:", evento.target);
}

primero.addEventListener("click", manejarClick); // Registrar manejador
primero.removeEventListener("click", manejarClick); // Quitar manejador (requiere la misma referencia)
```

### Diálogos Nativos

```javascript
alert("Aviso al usuario"); // Ventana de alerta bloqueante
const nombre = prompt("¿Tu nombre?"); // Solicita una entrada de texto
const ok = confirm("¿Confirmás la acción?"); // Devuelve true o false
```

## Manejo de Archivos y Almacenamiento

### Navegador: File API (`input`, `FileReader`, `Blob`)

Por seguridad, el navegador no puede acceder libremente al sistema de archivos; trabaja solo con archivos elegidos por el usuario o datos binarios en memoria.

```javascript
// HTML: <input type="file" id="archivo" />
const input = document.getElementById("archivo");
const archivo = input.files[0];

const lector = new FileReader();
lector.readAsText(archivo, "UTF-8"); // Lee como texto
// lector.readAsDataURL(archivo);      // Lee como Data URL (Base64)
// lector.readAsArrayBuffer(archivo);  // Lee como bytes en ArrayBuffer

const blob = new Blob(["Hola mundo"], { type: "text/plain" }); // Objeto de datos binarios
```

### Navegador: Web Storage (`localStorage` y `sessionStorage`)

```javascript
// localStorage persiste aunque se cierre el navegador
localStorage.setItem("tema", "oscuro");
const tema = localStorage.getItem("tema");
localStorage.removeItem("tema");
localStorage.clear();

// sessionStorage dura solo mientras la pestaña esté abierta
sessionStorage.setItem("tokenTemp", "abc");
const token = sessionStorage.getItem("tokenTemp");
sessionStorage.removeItem("tokenTemp");
sessionStorage.clear();
```

### Node.js: File System (`fs` y `fs/promises`)

En Node.js podés importar `node:fs` con `import fs from "node:fs"` (ES Modules) o `const fs = require("fs")` (CommonJS).

**Modos de apertura habituales (`open()`):**

| Modo | Comportamiento |
| --- | --- |
| `"r"` | Lectura (por defecto) |
| `"w"` | Escritura (sobrescribe / borra contenido previo) |
| `"a"` | Agregar contenido al final (*append*) |
| `"r+"` | Lectura y escritura |

**Operaciones principales (callbacks y variantes síncronas `*Sync`):**

| Operación | Asíncrono (callback) | Síncrono |
| --- | --- | --- |
| Leer archivo | `fs.readFile("a.txt", "utf8", (err, data) => {})` | `fs.readFileSync("a.txt", "utf8")` |
| Escribir archivo | `fs.writeFile("a.txt", data, "utf8", (err) => {})` | `fs.writeFileSync("a.txt", data, "utf8")` |
| Agregar contenido | `fs.appendFile("a.txt", data, "utf8", (err) => {})` | `fs.appendFileSync("a.txt", data, "utf8")` |
| Renombrar | `fs.rename("old.txt", "new.txt", (err) => {})` | `fs.renameSync("old.txt", "new.txt")` |
| Eliminar archivo | `fs.unlink("a.txt", (err) => {})` | `fs.unlinkSync("a.txt")` |
| Copiar archivo | `fs.copyFile("origen.txt", "destino.txt", (err) => {})` | `fs.copyFileSync("origen.txt", "destino.txt")` |
| Listar directorio | `fs.readdir("./", (err, files) => {})` | `fs.readdirSync("./")` |
| Crear directorio | `fs.mkdir("dir", { recursive: true }, (err) => {})` | `fs.mkdirSync("dir", { recursive: true })` |
| Estadísticas | `fs.stat("a.txt", (err, stats) => {})` | `fs.statSync("a.txt")` |

**Streams y API moderna con promesas (`fs/promises`):**

```javascript
import fs from "node:fs";
import fsp from "node:fs/promises";

// Streams (eficiente para archivos grandes)
const lectura = fs.createReadStream("a.txt", { encoding: "utf8" });
const escritura = fs.createWriteStream("b.txt", { encoding: "utf8" });

// API moderna con async/await (recomendada en la cursada)
const contenido = await fsp.readFile("a.txt", "utf8");
```

## Módulos Estándar y de Node.js

### Estándar ECMAScript (sin importación)

| Módulo / Objeto | Descripción |
| --- | --- |
| `Math` | Funciones y constantes matemáticas |
| `Date` | Manejo y formateo de fechas y horas |
| `RegExp` | Definición y uso de expresiones regulares |
| `Promise` | Manejo de operaciones asíncronas |
| `JSON` | Parseo y serialización de datos JSON |
| `Intl` | Internacionalización (formatos numéricos, fechas, moneda) |

### Módulos integrados de Node.js (requieren importación)

| Módulo | Descripción |
| --- | --- |
| `os` | Información y utilidades del sistema operativo |
| `fs` | Manejo del sistema de archivos |
| `path` | Utilidades para rutas de archivos y directorios |
| `http` / `https` | Creación de servidores y clientes HTTP/HTTPS |
| `events` | Emisor para trabajar con eventos (`EventEmitter`) |
| `util` | Funciones auxiliares y utilidades varias |
| `stream` | Manejo de flujos (*streams*) de datos |
| `url` | Parseo y manipulación de URLs |
| `crypto` | Funciones de criptografía y generación de hashes |

## Ecosistema y Módulos Externos (npm)

Dependencias y entornos populares del ecosistema JavaScript. Se instalan en un proyecto con `npm install nombre_del_modulo`.

| Nombre | Descripción |
| --- | --- |
| `React` | Biblioteca declarativa para construir interfaces con componentes reutilizables |
| `Angular` | Framework integral para aplicaciones web de gran escala |
| `Vue` | Framework progresivo para interfaces y aplicaciones web reactivas |
| `Express` | Framework minimalista para APIs y aplicaciones web en Node.js |
| `Node.js` | Entorno de ejecución de JavaScript del lado del servidor basado en V8 |
| `Next.js` | Framework sobre React con renderizado en servidor (SSR) y sitios estáticos |
| `Nuxt` | Framework sobre Vue.js para aplicaciones universales y estáticas |
| `Svelte` | Framework que compila componentes en código optimizado para UIs reactivas |
| `jQuery` | Biblioteca clásica para manipulación del DOM y eventos |
| `Redux` | Gestión centralizada y predecible del estado (muy usada con React) |
| `Astro` | Framework para sitios orientados a contenido con hidratación parcial |
| `Lodash` | Utilidades para manipular arrays, objetos y funciones |
| `Moment` | Herramienta clásica para manejo y formateo de fechas y horas |
| `RxJS` | Biblioteca para programación reactiva basada en observables |
| `Chart.js` | Generación sencilla de gráficos y visualizaciones interactivas |
| `Three.js` | Gráficos 3D en el navegador usando WebGL |
| `Electron` | Aplicaciones de escritorio multiplataforma con tecnologías web |
| `Jest` | Framework de testing con assertions, mocks y cobertura |
| `Mocha` | Framework de testing flexible para pruebas unitarias e integración |
| `Webpack` | Empaquetador de módulos y optimización de recursos |
| `Deno` / `Bun` | Entornos de ejecución modernos alternativos a Node.js |
| `Socket.IO` | Comunicación en tiempo real basada en WebSockets |
