---
title: "Markdown Cheatsheet"
shortTitle: "Markdown"
description: "Guía práctica de Markdown clásico (CommonMark) y extendido de GitHub (GFM) para documentar README, bitácoras técnicas (DEVLOG/ADR), issues y pull requests en los Proyectos Integradores."
modules: ["Transversal", "Proyecto Integrador"]
tags: ["Markdown", "CommonMark", "GFM", "GitHub", "README", "Tablas", "Mermaid", "LaTeX"]
badge: "Documentación .md"
icon: "MD"
accent: "mod-1"
order: 2
updatedAt: "2027"
sourceNote: "Basado en la Guía rápida de Markdown de mouredev.pro (CommonMark y GitHub Flavored Markdown), con correcciones de sintaxis y ejemplo aplicado al Proyecto Integrador."
---

## Introducción

Markdown es un lenguaje de marcado ligero que permite dar formato a **texto plano** (archivos con extensión `.md`) de forma simple y legible, convirtiéndose fácilmente en HTML.

Se usa ampliamente en **GitHub** (`README.md`, issues, pull requests, wikis), documentación técnica, bitácoras (`DEVLOG`/`ADR`), blogs, notas personales y para estructurar prompts con IA.

- Especificación clásica: [CommonMark](https://commonmark.org)
- Especificación de GitHub: [Writing on GitHub (GFM)](https://docs.github.com/get-started/writing-on-github)

> **Tip:** Esta misma guía está escrita en `.md`, así que podés usarla como referencia visual y copiar cada bloque para tus entregables del Proyecto Integrador.

## Sintaxis Básica (CommonMark)

La sintaxis clásica formalizada por **CommonMark** cubre el formato esencial de cualquier documento `.md`: encabezados, párrafos, énfasis, listas, enlaces, imágenes, citas y código.

### Encabezados

Se admiten **6 niveles** de encabezado. La cantidad de almohadillas (`#`) define la jerarquía (dejá siempre un espacio después del `#`).

```markdown
# Título de nivel 1
## Título de nivel 2
### Título de nivel 3
#### Título de nivel 4
##### Título de nivel 5
###### Título de nivel 6
```

### Párrafos y saltos de línea

- Para **separar párrafos**, dejá una **línea en blanco** entre ellos. Sin esa línea, Markdown los une en el mismo párrafo.
- Para forzar un **salto de línea** dentro del mismo párrafo, terminá la línea con **dos espacios en blanco** y pulsá `Enter` (o usá `<br>` si tu visor lo permite).

```markdown
Este es el primer párrafo.

Este es el segundo párrafo.
Esta línea sigue siendo parte del segundo párrafo.

Línea con salto forzado··
Siguiente renglón del mismo párrafo.
```

*(Los puntos `··` representan dos espacios en blanco al final de la línea.)*

### Reglas horizontales

Crean una línea divisoria visual. Todas estas combinaciones producen el mismo resultado:

```markdown
---
***
___
- - -
* * *
_ _ _
```

Resultado visual:

---

### Énfasis: negrita y cursiva

```markdown
**texto en negrita**
*texto en cursiva*
***negrita y cursiva***
```

Resultado visual: **texto en negrita**, *texto en cursiva* y ***negrita y cursiva***.

### Listas no ordenadas (viñetas)

Cada ítem empieza con `-`, `*` o `+` seguido de un espacio. Para anidar sub-listas, indentá con tabulación o espacios (2 o 4 espacios).

```markdown
- Elemento 1
- Elemento 2
- Elemento 3
    - Sub-elemento 3.1
    - Sub-elemento 3.2
        - Sub-sub-elemento 3.2.1
- Elemento 4
* Elemento 5
+ Elemento 6
```

Resultado visual:

- Elemento 1
- Elemento 2
- Elemento 3
    - Sub-elemento 3.1
    - Sub-elemento 3.2
        - Sub-sub-elemento 3.2.1
- Elemento 4

### Listas ordenadas (numeradas)

Empiezan por un número seguido de punto y espacio. También permiten anidar sub-listas.

```markdown
1. Elemento 1
2. Elemento 2
    1. Elemento 2.1
    2. Elemento 2.2
        1. Elemento 2.2.1
3. Elemento 3
```

Resultado visual:

1. Elemento 1
2. Elemento 2
    1. Elemento 2.1
    2. Elemento 2.2
        1. Elemento 2.2.1
3. Elemento 3

### Enlaces (hipervínculos)

```markdown
[Ir a Google](https://google.com)
<https://google.com>
```

Resultado visual: [Ir a Google](https://google.com) — <https://google.com>

### Imágenes

Igual que un enlace, pero anteponiendo `!`. La ruta puede ser una URL absoluta o una ruta relativa dentro de tu repositorio (por ejemplo `./docs/captura.png`).

```markdown
![Texto alternativo](https://moure.dev/logo.svg "Título opcional")
![Captura del proyecto](./imgs/home.png)
```

### Citas (blockquotes)

Sirven para resaltar notas, referencias o comentarios y pueden anidarse con múltiples `>`.

```markdown
> Cita de primer nivel
>> Cita de segundo nivel dentro de la anterior
>>> Cita de tercer nivel
```

Resultado visual:

> Cita de primer nivel
>> Cita de segundo nivel dentro de la anterior
>>> Cita de tercer nivel

### Código y fragmentos de código

Podés escribir código **en línea** usando acentos graves simples (`` ` ``) o **bloques multilínea** usando tres acentos graves (```` ``` ````) y opcionalmente el nombre del lenguaje para activar el resaltado de sintaxis.

````markdown
Ejecutá `git status` para revisar los cambios.

```html
<html>
  <head>
    <title>Ejemplo</title>
  </head>
  <body>
    <h1>Hola Mundo</h1>
  </body>
</html>
```
````

Ejemplo renderizado:

```html
<html>
  <head>
    <title>Ejemplo</title>
  </head>
  <body>
    <h1>Hola Mundo</h1>
  </body>
</html>
```

### Escapado de caracteres especiales

Si necesitás escribir un carácter reservado de Markdown (`#`, `*`, `_`, `` ` ``, `[`, `]`, etc.) sin que se interprete como formato, anteponé una barra invertida `\`.

```markdown
\# No se interpretará como un título de nivel 1
\*No es cursiva\*
```

Resultado visual: \# No se interpretará como un título de nivel 1 · \*No es cursiva\*

### HTML en Markdown

Markdown permite incrustar etiquetas HTML cuando necesitás algo que la sintaxis básica no ofrece (por ejemplo, alineaciones, videos o secciones desplegables `<details>`).

```html
<p style="text-align: center; color: red;">
  Este texto estará centrado y en rojo.
</p>
```

> **Nota:** No todos los visores permiten cualquier etiqueta o estilo por seguridad (por ejemplo, GitHub sanitiza atributos `style` y etiquetas `<script>`).

### Emojis

Podés incluir emojis Unicode directamente en el texto plano:

```markdown
Documentación lista 😁 🚀 💻
```

## Sintaxis Extendida de GitHub (GFM)

**GitHub Flavored Markdown (GFM)** extiende CommonMark agregando tablas, tachado, listas de tareas, referencias automáticas, notas al pie y alertas visuales muy útiles en repositorios de desarrollo.

### Tablas

Se arman con barras verticales `|` para columnas y guiones `-` para separar el encabezado. Agregando dos puntos `:` definís la alineación de cada columna (`:---` izquierda, `:---:` centro, `---:` derecha).

```markdown
| Encabezado 1 | Encabezado 2 | Encabezado 3 |
| ------------ | ------------ | ------------ |
| Dato A1      | Dato A2      | Dato A3      |
| Dato B1      | Dato B2      | Dato B3      |

| Izquierda | Centrado | Derecha |
| :---      | :---:    | ---:    |
| Dato 1    | Dato 2   | Dato 3  |
| Texto     | Más texto | Final  |
```

Resultado visual:

| Izquierda | Centrado | Derecha |
| :--- | :---: | ---: |
| Dato 1 | Dato 2 | Dato 3 |
| Texto | Más texto | Final |

### Tachado

Envolvé el texto entre dobles virgulillas `~~`.

```markdown
~~este texto está tachado~~
```

Resultado visual: ~~este texto está tachado~~

### Listas de tareas

Muy útiles en issues, pull requests y seguimiento de sprints en GitHub. Usá `[x]` para marcar completado y `[ ]` para pendiente.

```markdown
- [x] Tarea 1
- [ ] Tarea 2
- [ ] Tarea 3
```

Resultado visual:

- [x] Tarea 1
- [ ] Tarea 2
- [ ] Tarea 3

### Referencias y menciones en GitHub

En issues, commits, PRs y comentarios dentro de GitHub, GFM convierte automáticamente estas referencias en enlaces:

| Sintaxis | Qué referencia |
| --- | --- |
| `@usuario` | Mención a un usuario o integrante del equipo |
| `#123` | Issue o Pull Request número 123 del mismo repositorio |
| `propietario/repositorio#123` | Issue o PR de otro repositorio |
| `a1b2c3d` (SHA del commit) | Enlace directo al commit correspondiente |
| `https://ejemplo.com` | Autolink automático sin necesidad de `[texto](url)` |

### Notas a pie de página

Permiten agregar aclaraciones o fuentes bibliográficas sin interrumpir la lectura principal.

```markdown
Markdown es un lenguaje de marcado ligero.[^1] Fue creado en 2004 por John Gruber.

[^1]: Su objetivo principal es permitir crear texto rico mediante texto plano fácilmente convertible a HTML.
```

> **Recordá:** `[^1]` es la **referencia** dentro del párrafo y `[^1]: texto` es la **definición** al pie.

### Alertas de GitHub

GitHub renderiza bloques `blockquote` especiales con color e ícono según el nivel de importancia:

```markdown
> [!NOTE]
> Información útil que conviene tener en cuenta.

> [!TIP]
> Consejo práctico para resolver una tarea mejor o más rápido.

> [!IMPORTANT]
> Requisito clave o paso indispensable.

> [!WARNING]
> Advertencia ante un comportamiento riesgoso o cambio importante.

> [!CAUTION]
> Alerta crítica por posible pérdida de datos o falla grave.
```

## Contenido Avanzado

### Fórmulas matemáticas con LaTeX

GitHub y muchos editores Markdown renderizan ecuaciones matemáticas escritas en **LaTeX** encerradas entre `$$` (bloque) o `$` (en línea):

```latex
$$3^{4^5} + \frac{1}{2}$$

$$\int_{0}^{\infty} e^{-x^2} \, dx = \frac{\sqrt{\pi}}{2}$$
```

### Diagramas con Mermaid

GitHub integra **Mermaid.js**, lo que te permite versionar diagramas de flujo, arquitectura o secuencia directamente dentro de un bloque ```` ```mermaid ```` en tu `README.md`:

````markdown
```mermaid
flowchart TD
    A[Inicio] --> B{¿Está logueado?}
    B -->|Sí| C[Página Principal]
    B -->|No| D[Pantalla de Login]
    D --> E[Verificar Credenciales]
    E -->|Correctas| C
    E -->|Incorrectas| D
    C --> F[Fin]
```
````

## Hoja de Trucos (Markdown + GFM)

### Resumen rápido CommonMark

| Elemento | Sintaxis |
| --- | --- |
| Encabezados | `# Título 1` hasta `###### Título 6` |
| Regla horizontal | `---` / `***` / `___` / `- - -` / `* * *` / `_ _ _` |
| Negrita y cursiva | `**negrita**` y `*cursiva*` |
| Listas | `-`, `*` o `+` (y `1.` para ordenadas), indentadas para sub-listas |
| Enlaces | `[Texto](url)` o `<url>` |
| Imágenes | `![Texto alternativo](url_imagen)` |
| Citas | `> Primer nivel`, `>> Segundo nivel`, `>>> Tercer nivel` |
| Código | `` `en línea` `` y bloques con triple acento grave ```` ``` ```` |
| Escapado | `\#`, `\*`, `\_` con barra invertida `\` |
| HTML | Soporta HTML incrustado (según soporte del visor) |

### Resumen rápido GitHub (GFM)

| Elemento | Sintaxis |
| --- | --- |
| Tablas | `\| Col \|` + alineación `:---` / `:---:` / `---:` |
| Tachado | `~~texto tachado~~` |
| Listas de tareas | `- [x] Completada` / `- [ ] Pendiente` |
| Referencias | `@usuario`, `#id_issue_pr`, `owner/repo#id`, autolink URL |
| Notas al pie | Referencia `[^1]` y definición `[^1]: texto` |
| Alertas | `> [!NOTE]`, `TIP`, `IMPORTANT`, `WARNING`, `CAUTION` |
| Avanzado | Fórmulas `LaTeX` (`$$...$$`) y diagramas ```` ```mermaid ```` |

## Ejemplo para tu Proyecto Integrador

Podés copiar esta base como punto de partida para el `README.md` del repositorio de tu equipo y adaptarla con tus endpoints, capturas y pasos reales:

````markdown
# Nombre del Proyecto

Breve descripción del problema que resuelve la aplicación y sus funcionalidades principales.

## Tecnologías

- **Frontend:** React + Vite
- **Backend:** Node.js + Express
- **Base de datos:** MongoDB Atlas + Mongoose

## Instalación y ejecución local

```bash
git clone https://github.com/usuario/proyecto.git
cd proyecto
npm install
npm run dev
```

## Endpoints principales

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/items` | Lista los registros |
| `POST` | `/api/items` | Crea un nuevo registro |

## Estado del Sprint

- [x] Maquetación responsiva (Sprint 1)
- [x] API REST y persistencia en MongoDB (Sprint 2)
- [ ] Integración Frontend + Deploy (Sprint 3/4)

## Equipo

- @integrante-1 — Rol
- @integrante-2 — Rol
````

## Herramientas Recomendadas

| Herramienta | Sitio oficial |
| --- | --- |
| Visual Studio Code (con vista previa integrada) | [code.visualstudio.com](https://code.visualstudio.com) |
| Ghostwriter | [ghostwriter.kde.org](https://ghostwriter.kde.org) |
| Obsidian | [obsidian.md](https://obsidian.md) |
| iA Writer | [ia.net/writer](https://ia.net/writer) |
