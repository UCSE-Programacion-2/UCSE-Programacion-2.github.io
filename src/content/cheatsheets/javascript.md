---
title: "JavaScript Cheatsheet"
shortTitle: "JavaScript"
description: "Referencia completa de fundamentos de JavaScript: variables, tipos de datos, operadores, scope, funciones, callbacks, clases, módulos, promesas, async/await, fetch, estructuras de datos, DOM, almacenamiento, Node.js (fs) y ecosistema npm."
modules: ["Módulo 2", "Módulo 3"]
tags: ["ES6+", "Variables", "Operadores", "Scope", "Funciones", "Desestructuración", "Clases", "Promesas", "Async/Await", "Fetch", "Arrays", "Objetos", "DOM", "WebStorage", "Node.js", "fs", "Módulos"]
badge: "Fundamentos JS"
icon: "JS"
accent: "mod-3"
order: 1
updatedAt: "2027"
sourceNote: "Base de la cátedra (Frontend-JS/JS-Cheatsheet) ampliada con mouredev.pro y QuickRef.ME, con enlaces de lectura complementaria a aprendejavascript.dev (con ejemplos corregidos y sin XMLHttpRequest)."
---

## Variables

```javascript
let variableLet = "Hola"; // Variable de alcance de bloque que puede cambiar
variableLet = "Chau"; // Reasignación válida

const variableConst = "Mundo"; // Constante de alcance de bloque (no reasignable)
// variableConst = "Otro"; // TypeError: Assignment to constant variable.

var variableVar = "JavaScript"; // Variable de alcance global o de función (uso heredado)
let sinValor; // undefined hasta que se le asigne un valor
```

**Referencia en español:** [¿Qué es JavaScript?](https://www.aprendejavascript.dev/clase/introduccion/que-es-javascript) · [Variables](https://www.aprendejavascript.dev/clase/introduccion/variables)

### Comentarios

```javascript
// Comentario de una sola línea

/*
  Comentario
  de múltiples líneas
*/
```

**Referencia en español:** [Comentarios](https://www.aprendejavascript.dev/clase/introduccion/comentarios)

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

**Referencia en español:** [Tipos de datos](https://www.aprendejavascript.dev/clase/introduccion/tipos-de-datos) · [`null` y `undefined`](https://www.aprendejavascript.dev/clase/introduccion/null-y-undefined) · [Métodos en primitivos](https://www.aprendejavascript.dev/clase/tipos-de-datos-primitivos/metodos-en-tipos-primitivos) · [BigInt](https://www.aprendejavascript.dev/clase/tipos-de-datos-primitivos/bigint) · [Symbol](https://www.aprendejavascript.dev/clase/tipos-de-datos-primitivos/symbol)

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

**Referencia en español:** [Operador `typeof`](https://www.aprendejavascript.dev/clase/introduccion/operador-typeof)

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
5 == "5"; // true  — Igualdad (realiza coerción automática de tipo)
5 === "5"; // false — Igualdad estricta / Identidad (mismo valor y tipo)
5 != "5"; // false — Desigualdad
5 !== "5"; // true  — Desigualdad estricta / No es
a > b; // Mayor que
a < b; // Menor que
a >= b; // Mayor o igual que
a <= b; // Menor o igual que

// Casos clásicos de coerción con == vs ===
0 == false; // true
0 === false; // false
"0" == false; // true
"0" === false; // false
null == undefined; // true
null === undefined; // false
```

> **Recomendación:** Preferí siempre `===` y `!==` para evitar conversiones implícitas inesperadas.

**Referencia en español:** [Operadores de comparación](https://www.aprendejavascript.dev/clase/introduccion/operadores-de-comparacion)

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

**Referencia en español:** [Operadores lógicos](https://www.aprendejavascript.dev/clase/introduccion/operadores-logicos)

### Nullish Coalescing (`??`)

Devuelve el operando derecho **solo** si el izquierdo es `null` o `undefined` (a diferencia de `||`, preserva valores *falsy* válidos como `false`, `0` o `""`).

```javascript
null ?? "valor por defecto"; // "valor por defecto"
undefined ?? "alternativa"; // "alternativa"

false ?? "no se usa"; // false
0 ?? "no se usa"; // 0
"" ?? "no se usa"; // ""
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
let texto = "JavaScript"; // Admite comillas dobles o simples ('JavaScript')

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
texto.repeat(2); // Repite la cadena ("JavaScriptJavaScript")
texto.startsWith("Java"); // Verifica si empieza con "Java" (true)
texto.endsWith("Script"); // Verifica si termina con "Script" (true)
"hola".padStart(8); // Rellena al inicio hasta longitud 8 ("    hola")
"hola".padEnd(8, "!"); // Rellena al final hasta longitud 8 ("hola!!!!")
"\u1E9B\u0323".normalize("NFC"); // Normaliza caracteres Unicode
```

**Referencia en español:** [String](https://www.aprendejavascript.dev/clase/tipos-de-datos-primitivos/string)

### Template Literals (Interpolación y Multilínea)

```javascript
const edad = 20;

// Concatenación tradicional
const msg1 = "Tiene " + edad + " años.";

// Interpolación con backticks (`)
const msg2 = `Tiene ${edad} años.`;

// String multilínea (respeta los saltos de línea)
const multilinea = `
Línea 1
Línea 2
`;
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

**Referencia en español:** [Number](https://www.aprendejavascript.dev/clase/tipos-de-datos-primitivos/number)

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

**Referencia en español:** [Condicional `if`](https://www.aprendejavascript.dev/clase/estructuras-de-control/condicional-if) · [Expresiones y Declaraciones](https://www.aprendejavascript.dev/clase/estructuras-de-control/expresiones-y-declaraciones)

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

**Referencia en español:** [Condiciones con `switch`](https://www.aprendejavascript.dev/clase/estructuras-de-control/switch)

## Estructuras Repetitivas

### For

```javascript
for (let i = 0; i < 5; i++) {
    console.log(i); // Imprime los números del 0 al 4
}
```

**Referencia en español:** [Bucles con `for`](https://www.aprendejavascript.dev/clase/estructuras-de-control/bucles-con-for)

### For...of y For...in

```javascript
// for...of recorre valores de un iterable (Array, String, Set, Map)
for (const item of ["HTML", "CSS", "JS"]) {
    console.log(item);
}

// for...in recorre las claves (propiedades enumerables) de un objeto
// (En arrays devuelve los índices como string: "0", "1", ...; preferí for...of para arrays)
const alumno = { nombre: "Ana", comision: "A" };
for (const clave in alumno) {
    console.log(clave, alumno[clave]);
}
```

### Bucle Inverso y Bucles Anidados

```javascript
const frutas = ["manzana", "naranja", "banana"];

// Recorrido inverso
for (let i = frutas.length - 1; i >= 0; i--) {
    console.log(`${i}. ${frutas[i]}`);
}

// Bucles anidados
for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 3; j++) {
        console.log(`${i}-${j}`);
    }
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

**Referencia en español:** [Bucles con `while`](https://www.aprendejavascript.dev/clase/estructuras-de-control/bucles-con-while)

### Do-While

```javascript
let i = 0;
do {
    console.log(i); // Imprime los números del 0 al 4 (se ejecuta al menos una vez)
    i++;
} while (i < 5);
```

**Referencia en español:** [Bucles con `do while`](https://www.aprendejavascript.dev/clase/estructuras-de-control/bucles-con-do-while)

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

## Funciones y Callbacks

### Declaración, Expresión y Funciones Anónimas

En JavaScript las funciones son ciudadanos de primera clase: se pueden asignar a variables, pasar como argumentos y retornar desde otras funciones. Si una función no ejecuta `return`, devuelve `undefined`.

```javascript
// Declaración de función (nombrada)
function sumar(num1, num2) {
    return num1 + num2;
}
sumar(3, 6); // 9

// Expresión de función (anónima asignada a una constante)
const saludar = function (nombre) {
    return `Hola, ${nombre}`;
};

// Sin `return` explícito devuelve `undefined`
function sinRetorno(a, b) {
    a + b;
}
sinRetorno(2, 3); // undefined
```

**Referencia en español:** [Tu primera función](https://www.aprendejavascript.dev/clase/funciones/tu-primera-funcion) · [Function Expression](https://www.aprendejavascript.dev/clase/funciones/function-expression) · [Recursividad](https://www.aprendejavascript.dev/clase/funciones/recursividad)

### Funciones Flecha (Arrow Functions — ES6)

A diferencia de las funciones tradicionales, las *arrow functions* **preservan el `this` léxico** (heredan el `this` del contexto donde se definen).

```javascript
const imprimirHola = () => {
    console.log("Hola"); // Sin parámetros
};

const duplicar = (n) => {
    return n * 2; // Con bloque (requiere `return`)
};
const mostrarPeso = peso => console.log(`Peso: ${peso}`); // 1 parámetro: paréntesis opcionales

const multiplicar = (a, b) => a * b; // Retorno implícito conciso
multiplicar(2, 30); // 60

// Para retornar un objeto de forma implícita hay que envolverlo entre paréntesis
const envolver = (n) => ({ resultado: n * 2 });
envolver(5); // { resultado: 10 }
```

**Referencia en español:** [Funciones flecha](https://www.aprendejavascript.dev/clase/funciones/flecha)

### Parámetros por Defecto, Rest y Spread

```javascript
// Parámetro por defecto
function saludarUsuario(nombre = "Invitado") {
    return `Hola, ${nombre}`;
}
saludarUsuario(); // "Hola, Invitado"

// Rest parameters (...): agrupa argumentos restantes en un array
function multiplicarPrimero(x, ...resto) {
    return x * resto.length;
}
multiplicarPrimero(10, 2, 3, 4); // 30

// Spread en llamadas: expande un array como argumentos sueltos
multiplicarPrimero(...[10, 2, 3]); // 20

// Parámetros por defecto combinados con desestructuración
function mostrarPerfil({ nombre = "Anónimo", rol = "alumno" } = {}) {
    console.log(`${nombre} (${rol})`);
}
mostrarPerfil(); // "Anónimo (alumno)"
```

**Referencia en español:** [Parámetros](https://www.aprendejavascript.dev/clase/funciones/parametros)

### Funciones en Variables y Callbacks

```javascript
const sumarCinco = (n) => n + 5;
const f = sumarCinco; // Se asigna la referencia, no el resultado
f(9); // 14

// Callback: pasar una función como argumento a otra
const esPar = (n) => n % 2 === 0;

const informarParidad = (funcionValidadora, numero) => {
    const resultado = funcionValidadora(numero);
    console.log(`${numero} es par: ${resultado}`);
};

informarParidad(esPar, 4); // "4 es par: true"
```

**Referencia en español:** [Callbacks](https://www.aprendejavascript.dev/clase/programacion-asincrona/callbacks)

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

## Scope y Closures

### Scope Global, de Función y de Bloque

```javascript
const color = "azul"; // Scope global (visible en todo el archivo)

function ejemploFuncion() {
    const pizza = "Margarita"; // Scope de función
    console.log(color, pizza);
}
// console.log(pizza); // ReferenceError: pizza is not defined

if (true) {
    const mensaje = "Sesión iniciada"; // Scope de bloque (`let` y `const`)
}
// console.log(mensaje); // ReferenceError: mensaje is not defined
```

**Referencia en español:** [Scope (Ámbito)](https://www.aprendejavascript.dev/clase/funciones/scope)

### `let` vs `var` en Bloques

```javascript
for (let i = 0; i < 3; i++) {
    // `i` solo existe dentro del bloque
}
// console.log(i); // ReferenceError

for (var j = 0; j < 3; j++) {
    // `j` tiene alcance de función (o global), escapa del `for`
}
console.log(j); // 3
```

### Bucles con Closures (`setTimeout`)

```javascript
// Con `var` comparten la misma variable -> imprime 3, 3, 3
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 10);
}

// Con `let` cada iteración tiene su propia copia -> imprime 0, 1, 2
for (let j = 0; j < 3; j++) {
    setTimeout(() => console.log(j), 10);
}
```

**Referencia en español:** [Closures (Clausuras)](https://www.aprendejavascript.dev/clase/funciones/closures)

## Asincronismo: Promesas, Async/Await y Fetch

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

### Promesas (`new Promise`, `.then()`, `.catch()`)

Una `Promise` tiene tres estados: *pending* (pendiente), *fulfilled* (cumplida con `resolve`) o *rejected* (rechazada con `reject`).

```javascript
const promesa = new Promise((resolve, reject) => {
    const exito = true; // Operación asíncrona simulada
    setTimeout(() => {
        if (exito) {
            resolve("Operación resuelta");
        } else {
            reject(new Error("Falló la operación"));
        }
    }, 300);
});

promesa
    .then((resultado) => console.log(resultado))
    .catch((error) => console.error(error.message))
    .finally(() => {
        // Se ejecuta siempre al resolverse o rechazarse (ej. apagar un spinner)
        console.log("Operación finalizada");
    });
```

**Referencia en español:** [Promises — Básico](https://www.aprendejavascript.dev/clase/programacion-asincrona/promises-basico)

### Encadenamiento, `Promise.all()` y `Promise.race()`

```javascript
// Encadenar .then() evita anidar promesas
Promise.resolve("*")
    .then((s) => s + s)
    .then((s) => s + ".")
    .then((val) => console.log(val)); // "**."

// Promise.all(): espera a que todas se cumplan (o falla si una rechaza)
const p1 = Promise.resolve(5);
const p2 = 44;
const p3 = new Promise((resolve) => setTimeout(() => resolve("listo"), 100));

Promise.all([p1, p2, p3])
    .then((valores) => console.log(valores)); // [5, 44, "listo"]

// Promise.race(): resuelve o rechaza con la primera promesa que termine
Promise.race([p3, Promise.resolve("ganó primero")])
    .then((primero) => console.log(primero)); // "ganó primero"
```

**Referencia en español:** [Promises — Avanzado](https://www.aprendejavascript.dev/clase/programacion-asincrona/promises-avanzado)

### `async` / `await` y Manejo de Errores

```javascript
function simularPeticion(ok = true, ms = 500) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (ok) resolve({ status: 200, mensaje: "Hola async!" });
            else reject(new Error("Error de servidor"));
        }, ms);
    });
}

// Declaración async, expresión async o arrow async
async function ejecutar() {
    try {
        const res = await simularPeticion(true, 500);
        console.log(res.mensaje);
    } catch (error) {
        console.error(error.message);
    }
}
ejecutar();
```

**Referencia en español:** [`async` / `await`](https://www.aprendejavascript.dev/clase/programacion-asincrona/async-await)

### Fetch API (`GET`, `POST`, Headers y Validación)

```javascript
// GET con async/await y validación de response.ok
const obtenerItems = async (url) => {
    try {
        const response = await fetch(url, { cache: "no-cache" });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const datos = await response.json();
        console.log(datos);
    } catch (error) {
        console.error("Error de red o API:", error.message);
    }
};

// POST enviando JSON con headers y body serializado
const crearItem = async (url, payload, apiKey) => {
    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) throw new Error("Request fallida");
    return response.json();
};

// Variante con .then() / .catch()
fetch("https://api.ejemplo.com/items")
    .then((res) => {
        if (!res.ok) throw new Error("Request fallida");
        return res.json();
    })
    .then((json) => console.log(json))
    .catch((err) => console.error(err.message));
```

**Referencia en español:** [Fetch API](https://www.aprendejavascript.dev/clase/programacion-asincrona/fetch)

## Clases, Excepciones y Módulos

### Clases, Constructor y Métodos de Instancia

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
e.saludar(); // "Hola, soy Sofía"
e instanceof Estudiante; // true
```

**Referencia en español:** [Prototipos](https://www.aprendejavascript.dev/clase/referencia-prototipo/prototipos) · [Funciones constructoras e instancias](https://www.aprendejavascript.dev/clase/referencia-prototipo/funciones-constructoras-instancias) · [Clases](https://www.aprendejavascript.dev/clase/referencia-prototipo/clases)

### Métodos Estáticos (`static`) y Herencia (`extends` / `super`)

```javascript
class Media {
    constructor(titulo, anio) {
        this.titulo = titulo;
        this.anio = anio;
    }

    static describir() {
        return "Recurso multimedia genérico";
    }
}

class Cancion extends Media {
    constructor(titulo, anio, artista) {
        super(titulo, anio); // Llama al constructor de la clase padre
        this.artista = artista;
    }
}

Media.describir(); // Se invoca sobre la clase, no sobre la instancia
const tema = new Cancion("Bohemian Rhapsody", 1975, "Queen");
```

**Referencia en español:** [Herencia en Clases](https://www.aprendejavascript.dev/clase/referencia-prototipo/herencia-en-clases)

### Manejo de Excepciones (`try`, `catch`, `finally`, `throw`)

```javascript
try {
    throw new Error("Algo salió mal"); // Lanza una excepción personalizada
} catch (error) {
    console.error(error.message);
} finally {
    console.log("Se ejecuta siempre (haya error o no)");
}

// Ejemplo práctico al parsear JSON inválido
try {
    const usuario = JSON.parse('{ nombre: "Ana" }'); // Claves sin comillas -> SyntaxError
    console.log(usuario.nombre);
} catch (error) {
    console.error("JSON inválido:", error.message);
}
```

**Referencia en español:** [`try` / `catch`](https://www.aprendejavascript.dev/clase/manejo-de-errores/try-catch) · [`finally`](https://www.aprendejavascript.dev/clase/manejo-de-errores/finally) · [Errores Personalizados](https://www.aprendejavascript.dev/clase/manejo-de-errores/custom-errors)

### Módulos ES (`import` / `export`)

```javascript
// archivo: utilidades.js
export const PI = 3.14159;
export default function sumar(a, b) {
    return a + b;
}
export function restar(a, b) {
    return a - b;
}
function multiplicar(a, b) {
    return a * b;
}
function duplicar(x) {
    return x * 2;
}
export { multiplicar, duplicar }; // Exportación agrupada

// archivo: main.js
import sumar, { PI, restar, multiplicar, duplicar } from "./utilidades.js";
```

En el navegador, activá módulos ES agregando `type="module"` en el script HTML:

```html
<script type="module" src="main.js"></script>
```

**Referencia en español:** [¿Qué son los Módulos?](https://www.aprendejavascript.dev/clase/modulos/que-son-los-modulos) · [Export e Import](https://www.aprendejavascript.dev/clase/modulos/export-e-import)

### Módulos ES Avanzados (alias, re-export, `import()` dinámico e `import.meta`)

```javascript
// Import solo por efecto secundario (ej. hojas de estilo en Vite)
import "./estilos.css";

// Import de namespace (todo el módulo en un objeto)
import * as Utils from "./utilidades.js";

// Renombrar con `as` al importar y exportar
import { apellido as surname } from "./perfil.js";
export { restar as sub, sumar as default };

// Re-exportar todo desde otro módulo (útil en archivos index.js / barrel)
export * from "./matematica.js";

// Importación dinámica (carga bajo demanda; devuelve una Promesa)
const modulo = await import(`./modulos/${nombreModulo}.js`);
modulo.iniciar();

// Metadatos del módulo actual (base de import.meta.env en Vite)
const rutaArchivo = new URL("datos.txt", import.meta.url);

// Importar JSON moderno con Import Attributes (`with`, reemplaza al obsoleto `assert`)
import pkg from "./package.json" with { type: "json" };
const pkgDinamico = await import("./package.json", { with: { type: "json" } });
```

**Referencia en español:** [Importaciones Dinámicas](https://www.aprendejavascript.dev/clase/modulos/importaciones-dinamicas) · [Patrones y Buenas Prácticas](https://www.aprendejavascript.dev/clase/modulos/patrones-y-buenas-practicas)

### Módulos CommonJS (Node.js: `module.exports` / `require`)

```javascript
// archivo: matematica.js
function sumar(a, b) {
    return a + b;
}
function restar(a, b) {
    return a - b;
}
module.exports = { sumar, restar };

// archivo: app.js
const matematica = require("./matematica.js");
matematica.sumar(6, 2); // 8
```

## Estructuras de Datos

### Arrays

```javascript
const mixto = [1, "pollo", false]; // Pueden mezclar distintos tipos de datos
const arr = [1, 2, 3];

arr[0]; // Acceso por índice (1)
arr.length; // Cantidad de elementos (3)

arr.push(4); // Agrega al final y devuelve la nueva longitud (4)
arr.pop(); // Elimina y devuelve el último elemento (4)
arr.shift(); // Elimina y devuelve el primer elemento (1)
arr.unshift(0); // Agrega al inicio y devuelve la nueva longitud

arr.indexOf(2); // Índice de la primera ocurrencia (-1 si no existe)
arr.includes(2); // true si el valor está presente
arr.slice(0, 2); // Nueva porción sin mutar el array original
arr.concat([10, 20]); // Devuelve un nuevo array concatenado (inmutable)
arr.join(", "); // Une elementos en una cadena
arr.reverse(); // Invierte el orden (muta el array)

arr.forEach((el) => console.log(el)); // Ejecuta un callback por cada elemento
const dobles = arr.map((el) => el * 2); // Nuevo array transformado
const pares = arr.filter((el) => el % 2 === 0); // Nuevo array con los que cumplen la condición
const primero = arr.find((el) => el > 1); // Primer elemento que cumple la condición
const total = arr.reduce((acc, el) => acc + el, 0); // Valor acumulado (0 como valor inicial)

// Crear arrays a partir de iterables (ej. NodeList del DOM) o valores sueltos
const nodos = Array.from(document.querySelectorAll("li")); // Array real con .map(), .filter(), etc.
const lista = Array.of(1, 2, 3); // [1, 2, 3] — Array.of(3) crea [3], no 3 huecos vacíos
```

**Resumen rápido de mutación en los extremos:**

| Método | Agrega | Elimina | Inicio | Fin | Valor que retorna |
| --- | :---: | :---: | :---: | :---: | --- |
| `push()` | ✔ | | | ✔ | Nueva longitud |
| `pop()` | | ✔ | | ✔ | Elemento eliminado |
| `unshift()` | ✔ | | ✔ | | Nueva longitud |
| `shift()` | | ✔ | ✔ | | Elemento eliminado |

**Referencia en español:** [¿Qué son los Arrays?](https://www.aprendejavascript.dev/clase/arrays/arrays-que-son) · [Métodos](https://www.aprendejavascript.dev/clase/arrays/metodos) · [Iteración](https://www.aprendejavascript.dev/clase/arrays/iteracion) · [Buscar](https://www.aprendejavascript.dev/clase/arrays/buscar) · [Ordenar](https://www.aprendejavascript.dev/clase/arrays/ordenar) · [Transformar](https://www.aprendejavascript.dev/clase/arrays/transformacion) · [Matrices](https://www.aprendejavascript.dev/clase/arrays/matrices) · [Algoritmos](https://www.aprendejavascript.dev/clase/arrays/algoritmos)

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

**Referencia en español:** [¿Qué son `Set` y `Map`?](https://www.aprendejavascript.dev/clase/sets-y-maps/introduccion) · [Set](https://www.aprendejavascript.dev/clase/sets-y-maps/set) · [Operaciones con Sets](https://www.aprendejavascript.dev/clase/sets-y-maps/operaciones) · [`WeakSet` y `WeakMap`](https://www.aprendejavascript.dev/clase/sets-y-maps/weak)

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

**Referencia en español:** [Map](https://www.aprendejavascript.dev/clase/sets-y-maps/map)

### Objetos (`Object`)

```javascript
const obj = {
    nombre: "Juan",
    edad: 22,
    "clave con espacio": true, // Claves con espacios o símbolos (+, -) deben ir entre comillas
};

obj.nombre; // Acceso con notación de punto ("Juan")
obj["edad"]; // Acceso con corchetes (22)
obj["clave con espacio"]; // Obligatorio usar corchetes si no es identificador válido
obj.inexistente; // undefined

obj.carrera = "Ing. Informática"; // Agregar propiedad
obj.edad = 23; // Modificar propiedad (permitido aunque sea `const`)
delete obj.carrera; // Eliminar propiedad (también delete obj["carrera"])
// obj = {}; // TypeError: no se puede reasignar la referencia `const`

"nombre" in obj; // true (incluye cadena de prototipos)
Object.hasOwn(obj, "nombre"); // true (recomendado; también existe obj.hasOwnProperty("nombre"))

Object.keys(obj); // Array de claves
Object.values(obj); // Array de valores
Object.entries(obj); // Array de pares [clave, valor]
Object.assign({}, obj, { activo: true }); // Copia/combina propiedades en un destino
const heredado = Object.create(obj); // Crea un objeto con `obj` como prototipo
Object.freeze(obj); // Impide agregar, borrar o modificar propiedades

const combinado = { ...obj, comision: "2027" }; // Copia y combina usando spread
```

**Propiedades computadas, atajos, `this`, getters/setters y factory functions:**

```javascript
// Propiedades computadas (muy usadas en formularios de React: [e.target.name]: e.target.value)
const evento = "click";
const handlers = {
    [`on${evento}`]: true, // { onclick: true }
};

// Propiedades abreviadas (shorthand)
const actividad = "Surf";
const playa = { actividad }; // { actividad: "Surf" }

// Métodos abreviados, `this` y getters/setters
const gato = {
    _nombre: "Michi",
    get nombre() {
        return this._nombre;
    },
    set nombre(nuevo) {
        this._nombre = nuevo;
    },
    maullar(veces) {
        return "Miau ".repeat(veces).trim();
    },
};
gato.nombre; // "Michi" (invoca getter)
gato.nombre = "Luna"; // Invoca setter

// Factory function (retorna un objeto nuevo en cada llamada)
const crearPerro = (nombre, raza) => ({
    nombre,
    raza,
    ladrar() {
        console.log("Guau!");
    },
});
```

### Desestructuración (Objetos, Arrays, Defaults, Rest y Bucles)

```javascript
// Arrays y valores por defecto
const [primero, segundo] = ["Nikola", "Tesla"];
const [mate = 50, lengua = 50, arte = 50] = [22, 33]; // mate=22, lengua=33, arte=50

// Objetos, renombrado de claves y operador rest (...)
const { titulo, autor } = { titulo: "El Hobbit", autor: "Tolkien" };
const { left: x, top: y } = { left: 25, top: 90 }; // Renombra left -> x, top -> y
const { id, ...detalle } = { id: 1, titulo: "JS", nivel: "base" }; // detalle = { titulo, nivel }

// En parámetros de función (ideal para props en React)
function saludar({ nombre = "Invitado", saludo = "Hola" } = {}) {
    console.log(`${saludo}, ${nombre}!`);
}
saludar(); // "Hola, Invitado!"

// En bucles for...of
const canciones = [{ titulo: "A", artista: "X" }];
for (const { titulo, artista } of canciones) {
    console.log(`${titulo} - ${artista}`);
}
```

**Paso por valor (primitivos) vs por referencia (objetos):**

```javascript
const numeroOriginal = 8;
const objetoOriginal = { color: "azul" };

const cambiar = (num, obj) => {
    num = 7; // Solo cambia la copia local
    obj.color = "rojo"; // Muta el objeto original por referencia
};

cambiar(numeroOriginal, objetoOriginal);
console.log(numeroOriginal); // 8
console.log(objetoOriginal.color); // "rojo"
```

**Referencia en español:** [Objetos](https://www.aprendejavascript.dev/clase/objetos/introduccion) · [Atajos y propiedades computadas](https://www.aprendejavascript.dev/clase/objetos/atajos) · [Transformación a Array e iteración](https://www.aprendejavascript.dev/clase/objetos/iterar) · [Encadenamiento opcional (`?.`)](https://www.aprendejavascript.dev/clase/objetos/optional-chaining) · [Valor y Referencia](https://www.aprendejavascript.dev/clase/referencia-prototipo/objetos-referencia)

## Navegador: DOM, Eventos y Diálogos

### Consola y Selección en el DOM

```javascript
console.log("Mensaje de depuración"); // Imprime en consola
console.warn("Hola %s", "Programación II"); // Advertencia con placeholder %s
console.error(new Error("Ups!")); // Mensaje de error en stderr / consola

const porId = document.getElementById("titulo"); // Elemento por ID
const primero = document.querySelector(".tarjeta"); // Primer elemento que coincide con el selector CSS
const todos = document.querySelectorAll("li.item"); // NodeList con todos los que coinciden
```

**Referencia en español:** [La consola del navegador](https://www.aprendejavascript.dev/clase/introduccion/la-consola-del-navegador) · [`console.log`](https://www.aprendejavascript.dev/clase/introduccion/console-log) · [Selección de Elementos](https://www.aprendejavascript.dev/clase/dom-y-eventos/seleccion-elementos) · [Manipulación del DOM](https://www.aprendejavascript.dev/clase/dom-y-eventos/manipulacion-dom)

### Eventos

```javascript
function manejarClick(evento) {
    console.log("Click en:", evento.target);
}

primero.addEventListener("click", manejarClick); // Registrar manejador
primero.removeEventListener("click", manejarClick); // Quitar manejador (requiere la misma referencia)
```

**Referencia en español:** [Eventos y Event Listeners](https://www.aprendejavascript.dev/clase/dom-y-eventos/eventos)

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
