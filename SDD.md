# Software Design Document (SDD) — Portal Web Cátedra Programación II (Ciclo 2027)

* **Proyecto:** Portal de Presentación y Guía Académica Interactiva — *Programación II (2027)*
* **Institución:** Universidad Católica de Santiago del Estero (UCSE) — Departamento Académico San Salvador (DASS)
* **Carrera:** Ingeniería en Informática (Plan 2022 — 3.º Año, Régimen Anual)
* **Fuentes de Verdad:**
  * `c:\Universidad\Programación II\Planificación 2027 - Programación II.md`
  * `c:\Universidad\Programación II\cronograma - 2027.csv`
  * `c:\Universidad\Programación II\web\planillas\Cronograma.html` y `Evaluaciones.html`
  * `c:\Universidad\Programación II\web\data\cronograma-2027-scraped.json` (dataset enriquecido vía scraping de las 36 clases en Google Sites)
  * `c:\Universidad\Programación II\proyecto-integrador-2027`

---

## 1. Visión y Objetivos del Sistema

Diseñar y construir un portal web moderno, rápido, accesible y orientado al estudiante ingresante a la cohorte **2027** de **Programación II**. El sitio actúa como *Single Source of Truth* (fuente única de consulta) desde el Día 1 de cursada para que el alumno comprenda con total transparencia:

1. **Qué va a aprender y construir:** el recorrido por los **4 Módulos** (y sus 8 Unidades oficiales) hacia el desarrollo Full-Stack MERN y el **Proyecto Integrador Anual** bajo Scrum.
2. **El día a día clase por clase:** un **cronograma interactivo 2027** con buscador, filtros y vista desplegable con el detalle real de subtemas y ejercicios de cada clase (extraídos de las páginas de Google Sites de la cátedra) más accesos directos al material.
3. **Las reglas de juego sin sorpresas:** cómo funciona la gamificación por **Puntos de Ritmo**, el flujo de entregas y autograding en **Classmoji.io + GitHub Classroom**, el sistema condicional **Threshold** en exámenes parciales, la política ética de **IA Generativa (CG8 / RA9)** y el régimen de **Examen Final Regular** (explicitando que **a partir de la cohorte 2027 no existe instancia de Examen Final Libre**).
4. **Su ecosistema de apoyo:** bibliografía y recursos externos curados **por módulo**, **Talleres de Especialización**, créditos extracurriculares (*Buffer Cap* y comodines) y kit de herramientas iniciales.

---

## 2. Arquitectura Técnica y Estándares Web Modernos

### 2.1. Stack Confirmado: Astro SSG + GitHub Pages (`UCSE-Programacion-2.github.io`)

El sitio se construye con **Astro 5 (Static Site Generation — `output: 'static'`)** en `c:\Universidad\Programación II\web`, pensado para desplegarse directamente como sitio raíz de la organización en **`https://ucse-programacion-2.github.io`** mediante GitHub Actions (`withastro/action` + `actions/deploy-pages`):

* **Framework:** **Astro** (`site: 'https://ucse-programacion-2.github.io'`, `base: '/'`), generando HTML estático ultra-rápido sin JavaScript innecesario por defecto y usando scripts modulares ligeros para los componentes interactivos (buscador del cronograma, simulador de Puntos de Ritmo y calculadora Threshold).
* **Plataformas Oficiales Integradas:**
  * **GitHub Organization:** `https://github.com/UCSE-Programacion-2`
  * **Classmoji.io (Reemplazo oficial de GitHub Classroom):** enlace directo de invitación `https://app.classmoji.io/join/-UzFuwUd_cad5Igk`
  * *(Sin enlace fijo a Campus Virtual ya que se instancia anualmente con URL compartida).*
* **Estilos:** CSS3 moderno nativo con **Custom Properties (Design Tokens)**, `@layer`, **CSS Grid / Flexbox**, **Container Queries (`@container`)** y tipografía fluida (`clamp()`).
* **Activos Visuales:** Imágenes institucionales en `public/imgs/` (`UCSE large.jpg`, `UCSE square.jpg`, `prog2.jpg`) + íconos SVG limpios de interfaz y del stack tecnológico (HTML5, CSS3, Tailwind, JS, Node.js, Express, MongoDB, React, Vite, Git, GitHub, OBS).

### 2.2. Patrones UI Modernos y Accesibilidad (WCAG 2.2 Nivel AA)

Siguiendo lineamientos modernos de la plataforma web:

1. **Navbar Responsiva Inteligente (`navbar`):**
   * Un único árbol semántico `<nav aria-label="Principal">` dentro de `<header class="site-header">`.
   * En pantallas anchas se muestra inline; cuando los ítems no entran en una fila, colapsa automáticamente a un menú nativo con **Popover API** (`popover="auto"`, `popovertarget`) posicionado con CSS Anchor Positioning (`anchor()`) y fallback de offset fijo (`inset-block-start: 4.5rem`).
   * Indicador de sección activa mediante `aria-current` con subrayado geométrico de contraste ≥ 3:1 (nunca solo color).
2. **Pestañas de Módulos y Bibliografía Buscables (`tabs` + `search-hidden-content`):**
   * Los paneles de módulos y bibliografía utilizan `role="tabpanel"` y ocultan los paneles inactivos mediante `hidden="until-found"` + listener `beforematch` (con wrapper interno para paddings/bordes y estado inicial renderizado en HTML).
   * Beneficio clave para el alumno: si presiona `Ctrl+F` buscando por ejemplo *"Mongoose"*, *"useEffect"* o *"Eloquent JavaScript"*, el navegador abre y enfoca automáticamente el tab correspondiente.
   * En móvil, la lista de tabs usa scroll horizontal suave en una sola fila (`overflow-x: auto`, `scroll-snap-type: inline proximity`) sin romper filas.
3. **Acordeones Nativos para Subtemas de Clases y FAQs (`accordion`):**
   * Uso de elementos `<details>` y `<summary>` nativos (no exclusivos, para permitir comparar varias clases a la vez, con botón opcional *"Expandir / Contraer todas"*).
   * Sin etiquetas `<h3>/<h4>` dentro de `<summary>` para preservar navegación por encabezados en lectores de pantalla.
   * Marcador chevron SVG con máscara CSS ubicado *antes* del título y animación progresiva en `details::details-content` (`interpolate-size: allow-keywords` + `transition-behavior: allow-discrete` bajo `@media (prefers-reduced-motion: no-preference)`).
4. **Tabla de Cronograma Adaptativa (`responsive-table`):**
   * Contenedor `.table-wrapper` con `role="region"`, `tabindex="0"` y `container-type: inline-size`.
   * En escritorio: `<thead>` fijo (`position: sticky; inset-block-start: 0`).
   * En contenedores angostos (`@container (width < 680px)`): transformación limpia a tarjetas apiladas inyectando etiquetas de columna vía pseudo-elementos `::before` y variables CSS.

---

## 3. Sistema de Diseño y Paleta Institucional UCSE

Extraída directamente de `http://ucse.edu.ar/` y de los activos en `web/imgs/` (`UCSE large.jpg` y `prog2.jpg`):

### 3.1. Paleta de Colores (CSS Custom Properties)

| Token CSS | Hexadecimal | Rol Visual / Origen |
| :--- | :---: | :--- |
| `--ucse-navy-950` | `#04194E` | Fondo hero profundo / cabeceras oscuras (`ucse.edu.ar`) |
| `--ucse-navy-900` | `#01305B` | Azul institucional primario UCSE (`ucse.edu.ar`) |
| `--ucse-royal-700` | `#1E3D80` | Azul heráldico del escudo oficial (`UCSE large.jpg`) |
| `--ucse-sky-600` | `#1890D7` | Botones primarios, enlaces activos y foco interactivo |
| `--ucse-sky-400` | `#4594E1` | Acentos luminosos, badges y bordes activos (`ucse.edu.ar`) |
| `--ucse-gold-400` | `#E5C158` | Acento dorado (órbita del escudo UCSE y anillos de `prog2.jpg`) |
| `--surface-bg` | `#F8FAFC` | Fondo general limpio de alta legibilidad |
| `--surface-card` | `#FFFFFF` | Superficie de tarjetas y tablas |
| `--text-primary` | `#0F172A` | Texto principal (contraste > 14:1 sobre blanco) |
| `--text-secondary` | `#475569` | Texto secundario / metadatos |

### 3.2. Acentos Semánticos por Módulo y Estado

* **Módulo 1 (HTML5 + CSS3 + Tailwind):** `--mod-1: #0284C7` (Sky/Cyan Diseño Web)
* **Módulo 2 (Node.js + Express + MongoDB):** `--mod-2: #059669` (Emerald Backend/NoSQL)
* **Módulo 3 (JavaScript Cliente + Fetch/DOM):** `--mod-3: #D97706` (Amber JS Interactivo)
* **Módulo 4 (React + SPA + Cloud Deploy):** `--mod-4: #4F46E5` (Indigo React/Cloud)
* **Estados de Evaluación / IA:**
  * Permitido / Promoción: `#16A34A`
  * Advertencia / Regular / Condicional: `#CA8A04`
  * Prohibido / Eliminatorio / Sin Examen Libre: `#DC2626`

### 3.3. Tipografía

* **Títulos y UI:** `'Plus Jakarta Sans'`, `'Inter'`, `system-ui`, `sans-serif` (moderna, geométrica y académica).
* **Código, Fechas, Comandos y Puntajes:** `'JetBrains Mono'`, `ui-monospace`, `monospace`.

---

## 4. Arquitectura de Información y Especificación de Secciones

### Estructura de Navegación Principal (Sticky Header)
`Inicio` · `Módulos` · `Cronograma 2027` · `Puntos de Ritmo & Classmoji` · `Exámenes & Reglas IA` · `Proyecto Integrador` · `Talleres & Créditos` · `Bibliografía`

---

### Sección 1: Hero & Presentación de la Materia (`#inicio`)
* **Propósito:** Dar la bienvenida a la cohorte 2027 y transmitir de un vistazo la identidad técnica y metodológica de la cátedra.
* **Contenido y Componentes:**
  * Logos institucionales (`UCSE large.jpg` / `UCSE square.jpg`) + emblema visual `prog2.jpg` estilizado.
  * **Propuesta de valor:** *"De algoritmos en consola a Aplicaciones Web Full-Stack (MERN) en producción trabajando con metodologías ágiles reales"*.
  * **Ficha rápida (Bento Grid):**
    * **Ubicación:** 3.º Año — Anual — Obligatoria (Plan 2022).
    * **Cursada 2027:** Lunes y Jueves (5 hs semanales — 140 hs presenciales).
    * **Equipo de Cátedra 2027:** Ing. Fabio D. Argañaraz Azua (Prof. Adjunto — Responsable), Ing. Fernando D. Sánchez (JTP), Ing. Jorge A. Zoto (JTP).
    * **Mapa de Correlatividades visual:**
      * *Para cursar (Anteriores):* Programación I y Base de Datos I (*Débiles*), Estructura de Datos (*Fuerte*).
      * *Qué destraba (Posteriores):* IA, Sistemas de Información II, Ing. de Software II, Lenguajes Formales, Modelos y Simulación (*Débiles*) y **Trabajo Final** (*Fuerte*).
  * **CTAs rápidos:** `"Explorar Cronograma 2027"` y `"Conocer Reglas de Cursada"`.

---

### Sección 2: Los 4 Módulos del Recorrido Full-Stack (`#modulos`)
* **Propósito:** Alinear el lenguaje del aula (4 Módulos prácticos/evaluativos) con el programa oficial (8 Unidades, 2 por módulo) para evitar cualquier confusión en los estudiantes.
* **Componente:** Stepper / Grid de 4 tarjetas interactivas con logos de tecnologías:
  1. **Módulo 1 — Maquetación y Diseño Web Adaptativo** (`22/03` al `06/05`)
     * *Unidades oficiales:* U1 (Arquitectura Web y HTML5 Semántico) + U2 (CSS3, Box Model, Flexbox, Grid, Responsive y Tailwind CSS).
     * *Cierre del Módulo:* **Sprint 1** (`03/05`) + **1.º Examen Parcial** (`10/05`).
  2. **Módulo 2 — Desarrollo Backend, API REST y Persistencia NoSQL** (`13/05` al `01/07`)
     * *Unidades oficiales:* U3 (JS Core/ES6+, Node.js, HTTP, Express, Middlewares) + U4 (MongoDB Atlas, Mongoose ODM, CRUD, Validaciones, Bcrypt, JWT, OWASP y Swagger).
     * *Cierre del Módulo:* **Sprint 2** (`17/06`) + **2.º Examen Parcial** (`28/06`).
  3. **Módulo 3 — Programación del Cliente (JavaScript) y Asincronismo** (`05/08` al `02/09`)
     * *Unidades oficiales:* U5 (DOM, Eventos, Formularios Dinámicos, WebStorage) + U6 (Asincronismo, Promesas, `async/await`, Fetch API, CORS, Librerías y Vite).
     * *Cierre del Módulo:* **Sprint 3** (`09/08`–`06/09`) + **3.º Examen Parcial** (`06/09`).
  4. **Módulo 4 — Interfaces Modernas (React/SPA) e Integración Full-Stack** (`09/09` al `28/10`)
     * *Unidades oficiales:* U7 (Arquitectura SPA, Componentes, JSX, Props, `useState`, `useEffect`) + U8 (Custom Hooks, React Router, Context API / `useReducer`, Seguridad e Integración Cloud en Render + Vercel).
     * *Cierre del Módulo:* **Sprint 4 & Demo Day** (`25/10`) + **4.º Examen Parcial** (`01/11`).

---

### Sección 3: Cronograma Interactivo 2027 Clase por Clase (`#cronograma`)
* **Propósito:** Brindar un panorama hiper-detallado de las **67 fechas del ciclo 2027**, conectando cada fecha con su material de estudio y el desglose exacto de subtemas recolectados por scraping.
* **Fuente de datos:** `web/data/cronograma-2027-scraped.json` (generado a partir de `cronograma - 2027.csv` + los enlaces de `Cronograma.html` + los encabezados internos extraídos de las 36 aulas de Google Sites).
* **Funcionalidades interactivas:**
  * **Barra de búsqueda en tiempo real:** filtra por tema o subtema interno (ej.: escribir `"JWT"`, `"Flexbox"`, `"CORS"`, `"useReducer"`, `"Swagger"` muestra exactamente en qué fecha se dicta).
  * **Chips de filtro rápido:** `Todos` · `Módulo 1` · `Módulo 2` · `Módulo 3` · `Módulo 4` · `Parciales y Recup.` · `Hitos Proyecto Integrador` · `Feriados / Receso`.
  * **Fila expandible (`<details>`):** al desplegar cualquier clase teórica/práctica, el estudiante visualiza:
    1. Lista de **subtemas y ejercitaciones** que se verán ese día (ej. el `12/04` muestra *Margin vs Padding, Posiciones, Ejercitación del gatito, La Tarjeta de Perfil Rota, Position Fixed, Z-index, Super Heroes*).
    2. Botón directo **"Abrir Clase en Google Sites ↗"** (`urlClase`).
    3. Badge y enlace directo al `README.md` / carpeta correspondiente dentro del repositorio plantilla oficial `UCSE-Programacion-2/proyecto-integrador-2027` en GitHub (`urlHitoPI`).

---

### Sección 4: Puntos de Ritmo & Ecosistema Classmoji (`#ritmo-classmoji`)
* **Propósito:** Explicar la evaluación continua gamificada y el flujo técnico semanal en **Classmoji.io + GitHub Classroom**.
* **Subsecciones y Widgets:**
  1. **Cómo funciona tu Capital de Ritmo:**
     * Todos arrancan con una base de **100 Puntos de Ritmo** (*Efecto de Dotación*), y quienes aprueban los dos Talleres internos suman **`+5 pts` directos y `+5` de techo (*Buffer Cap*) por cada taller**, arrancando habitualmente con **110 / 110 Puntos de Ritmo**.
     * **45 micro-desafíos anuales** evaluados bajo *Specifications Grading* (Cumple / No Cumple).
     * Tabla visual de impacto por ventana de entrega (**Regla simétrica 3 + 1 + 2**, siempre hasta las `23:59`):
       * **Anticipada — Primeros 3 días (Lun–Mié para TP de Lunes / Jue–Sáb para TP de Jueves):** `+2 pts` *(Nudging positivo)*
       * **En tiempo — Día 4 (Jueves para TP de Lunes, permitiendo consulta en clase / Domingo para TP de Jueves):** `0 pts` *(Mantiene ritmo)*
       * **Tardía — Días 5 y 6 (Vie–Sáb para TP de Lunes / Lun–Mar para TP de Jueves):** `-5 pts`
       * **No entrega — Día 7+ (Domingo+ para TP de Lunes / Miércoles+ para TP de Jueves):** `-10 pts`
       * **Re-entrega aprobada (+7 días desde el cierre en tiempo: Jueves sig. o Domingo sig. + video de 3–5 min):** `-3 pts` *(reemplaza penalización previa; sin video equivale a No Entrega `-10 pts`)*
       * **Falta de Token Personal de Autoría:** `-2 pts` adicionales.
  2. **Widget Interactivo — Simulador de Puntos de Ritmo:**
     * Sliders sencillos (*TPs anticipados*, *TPs tardíos*, *Re-entregas con video*, *No entregados*, *Talleres aprobados para Buffer Cap*) que calculan en vivo el puntaje final (con tope en `100` o `110` si activó *Buffer Cap*) e indican el estado: **Habilitado a Promoción (≥ 80)**, **Regular (60–79)** o **Libre / Recursante (< 60)**.
  3. **Guía Visual de Actividades en Classmoji.io (sucesor de GitHub Classroom):**
     * Enlace directo de incorporación a la cohorte: `https://app.classmoji.io/join/-UzFuwUd_cad5Igk` vinculado a `https://github.com/UCSE-Programacion-2`.
     * Paso a paso ilustrado del flujo semanal del estudiante:
       1. **Unirse y aceptar tarea en Classmoji.io:** clonación automática del repositorio plantilla en la organización `UCSE-Programacion-2` con *Issues* precreadas automáticamente (`setup-issues.yml`).
       2. **Andamiaje Tecnológico (`Configuration-Files`):** entorno preconfigurado con `ESLint`, `Prettier` y `Stylelint` para feedback inmediato en VS Code sin pelear con configuraciones.
       3. **Autoevaluación Local antes de entregar:** ejecución de `npm test` / `bash scripts/classroom-check.sh` y revisión en navegador/consola (`F12`) o Jest/RestClient en Backend.
       4. **Push & Autograding en Classmoji:** al hacer `git push` referenciando `Closes #N` e incluyendo el *Token de Autoría*, **Classmoji.io** corre las pruebas granulares automáticamente y muestra en su dashboard qué puntos pasaron (`CORRECTO`) y cuáles requieren corrección antes del cierre.

---

### Sección 5: Exámenes, Regla Threshold, Política de IA y Condición Regular (`#examenes`)
* **Propósito:** Dar claridad absoluta sobre cómo se aprueba la materia, dónde está el límite en el uso de IA y por qué desde 2027 no existe mesa de examen libre.
* **Componentes clave:**
  1. **Ponderación General de la Materia, Calendario de Lunes y Material Oficial de Repaso:**
     * Barra visual: Parcial 1 (`15%` — `10/05`), Parcial 2 (`20%` — `28/06`), Parcial 3 (`15%` — `06/09`), Parcial 4 (`20%` — `01/11`) y Proyecto Integrador (`30%` — Demo Day `25/10`, evaluado internamente en **5 etapas/dimensiones de 20% cada una**), más fechas de recuperatorios (`02/08`, `13/09`, `08/11`).
     * **Subsección de Repaso para Exámenes (4 portales oficiales):**
       1. Repaso Módulo 1 (HTML + CSS): `https://sites.google.com/fi.unju.edu.ar/repaso-examen-html-css`
       2. Repaso Módulo 2 (Backend & API): `https://sites.google.com/fi.unju.edu.ar/repaso-examen-backend`
       3. Repaso Módulo 3 (JavaScript Frontend): `https://sites.google.com/fi.unju.edu.ar/repaso-examen-js-front`
       4. Repaso Módulo 4 (React & SPA): `https://sites.google.com/fi.unju.edu.ar/repaso-examen-react`
  2. **Explicador + Mini-Calculadora del Sistema Condicional *Threshold*:**
     * Práctica = **70 pts** | Teoría (Quizizz) = **30 pts**.
     * **Regla de Desbloqueo:** se requiere al menos el **50% de la práctica (35/70 pts)** y código que compile/ejecute sin *crash* para sumar los puntos de teoría. Incluye sliders interactivos para probar los escenarios (*El Ideal*, *El Justo*, *El Teórico bloqueado*).
  3. **Modalidad Presencial en Equipo Propio (OBS), Privacidad (Ley 25.326) y Semáforo de Herramientas e IA (CG8 / RA9):**
     * Todos los exámenes son **presenciales**. Como beneficio, el alumno puede rendir en la **comodidad de su propia computadora y entorno**, grabando únicamente escritorio completo en **OBS Studio** (720p+, **sin cámara ni micrófono** y cerrando previamente apps con datos personales/sensibles). La grabación se entrega **el mismo día del examen**, debe **mostrar y coincidir con el último commit de envío**, es supervisada solo por los profesores de la cátedra y se elimina al finalizar el ciclo de cursado / cierre de cuatrimestre. Si decide no grabar pantalla, avisa 48 hs antes y rinde presencialmente en una **computadora de la facultad en modalidad offline**. La falta de entrega en el día, cualquier manipulación del video o intento de fraude **anula el examen (nota 0)** y conlleva la **pérdida del beneficio de usar su propia PC y del derecho a la Promoción durante el ciclo lectivo en curso**.
     * Tabla comparativa cristalina **"En Examen Parcial vs. En Proyecto Integrador"**:
       * **Permitido en Parciales:** Documentación oficial (MDN, React, Express, Mongoose), Google/StackOverflow para errores puntuales y **autocompletado *inline* sin chat ni prompt (ej. *Gemini Code Assist* `Google.geminicodeassist`)**.
       * **Prohibido en Parciales (Nota 0):** Chats/agentes de IA (ChatGPT, Claude, Copilot Chat, Cursor Agent), **apuntes propios, TPs anteriores, modelos de examen resueltos y guías paso a paso (*playbooks*)**, y mensajería con terceros.
       * **En Proyecto Integrador:** IA Generativa **permitida** como acelerador profesional, exigiendo declaración en cada PR (`## Uso de IA`), registro en `DEVLOG.md` y defensa oral individual.
  4. **Régimen de Acreditación: Promoción, Examen Final Regular y Fin del Examen Libre (Cohorte 2027+):**
     * Comparativa de requisitos para **Promocionar** (Ritmo ≥ 80, Parciales ≥ 7, Demo Day ≥ 7) vs. **Regularizar** (Ritmo ≥ 60, Parciales ≥ 6, Sprints 1–4 aprobados).
     * **Cómo es el Examen Final Regular:** evaluación teórica integradora sobre los fundamentos conceptuales de la materia, pudiendo incluir defensa oral de decisiones técnicas del Proyecto Integrador.
     * **Aviso Institucional Destacado (Sin Examen Libre desde 2027):** callout informativo explicando que, conforme al **Art. 25.º inc. a) del Reglamento General de Alumnos**, quienes cursen a partir de **2027** no cuentan con instancia de Examen Final Libre (debiendo recursar si quedan con Ritmo < 60 o desaprueban parciales), fundamentado en que el trabajo colaborativo en células Scrum, Git Flow, *Sprint Reviews* y los 45 desafíos continuos no son replicables ni equitativos frente a una mesa individual aislada.

---

### Sección 6: Proyecto Integrador Anual, Bitácora y Sprint Reviews (`#proyecto-integrador`) *(Sección sugerida de alto valor)*
* **Propósito:** Como el Proyecto Integrador vale el **30% de la materia** y articula todos los módulos, merece una sección dedicada.
* **Contenido:**
  * Comercio o emprendimiento real de **Jujuy** (con anonimización obligatoria según **Ley 25.326**).
  * Las 6 reglas de juego: *Ticket-Driven Development* ("sin Issue no existe el código"), `main` protegida + Git Flow, PRs con 2 *Code Reviews*, Uso Ético de IA declarado en PR, **Bitácora Técnica (`DEVLOG.md` + ADRs)** y **Sprint Review en video** al cierre de cada Sprint (0 a 4).
  * Línea de tiempo de los **5 Sprints** (`19/04`, `03/05`, `17/06`, `09/08`, `27/09` → **Demo Day `25/10`**) y enlace a la plantilla oficial `proyecto-integrador-2027`.

---

### Sección 7: Talleres de Especialización, Extensión y Créditos (`#talleres`)
* **Propósito:** Motivar la participación en actividades que profesionalizan el perfil y otorgan beneficios reales en Puntos de Ritmo.
* **Contenido:**
  * **Taller I:** *Domina la Terminal Inteligente: CLI y Control de Versiones potenciados con IA* (6 hs — 2 jornadas: CLI + Git asistido por IA + GitHub & CV en GitHub Pages) → **`+5 pts` directos al total y `+5` al Buffer Cap**.
  * **Taller II:** *Desarrollo Ágil con IA: Maximizando el Potencial de Scrum con Herramientas Inteligentes* (6 hs — 2 jornadas: Scrum/Kanban en GitHub Projects + User Stories, Code Reviews y documentación ética con IA) → **`+5 pts` directos al total y `+5` al Buffer Cap** (permitiendo arrancar y sostener hasta **110 Puntos de Ritmo** como "seguro de regularidad/promoción").
  * **Ecosistema de Extensión y Comodines:** Hackathon de Desarrollo Ágil (*Codefest*), Proyectos de Impacto Social / Aprendizaje-Servicio (*Pase Libre en Sprint 1*), Visitas a *Software Factories* y participación en Congresos IT (CACIC, JAIIO, Ekoparty, Jornadas UCSE → **`+10 pts` directos al Ritmo**, equivalente a recuperar un TP completo).

---

### Sección 8: Bibliografía y Recursos Externos por Módulo (`#bibliografia`)
* **Propósito:** Entregar una biblioteca accionable dividida por cada etapa del año (usando pestañas buscables con `hidden="until-found"`).
* **Curaduría por Pestaña:**
  * **Módulo 1 (Maquetación, CSS y Accesibilidad):**
    * *Libros / Guías:* *Refactoring UI* (Wathan & Schoger), MDN HTML5 & CSS3 Docs, Guía rápida WCAG 2.2 AA.
    * *Documentación & Playgrounds:* Tailwind CSS Docs, CSS-Tricks Complete Guide to Flexbox & Grid, Flexy Boxes / Flexbox Froggy / Grid Garden, Generadores de paletas y contraste, Modelo de práctica HTML+CSS (`Evaluaciones.html`).
  * **Módulo 2 (Backend, Node/Express, NoSQL y Seguridad):**
    * *Libros:* *Eloquent JavaScript — 4ta Ed.* (Haverbeke, caps. lenguaje y Node), *Clean Code in JavaScript* (Padolsey).
    * *Documentación & Herramientas:* Node.js Docs, Express.js Guide, Mongoose ODM Docs, MongoDB Atlas & Compass Docs, JWT.io, Swagger / OpenAPI Specification, OWASP API Security Top 10, Repo modelo `UCSE-Examen-Backend`.
  * **Módulo 3 (JavaScript Cliente, DOM y Consumo de APIs):**
    * *Libros:* *Eloquent JavaScript* (caps. Navegador, DOM, Eventos y HTTP), *You Don't Know JS Yet* (Kyle Simpson).
    * *Documentación & Práctica:* MDN DOM & Fetch API, WebStorage Guide, SweetAlert2 Docs, Vite Guide, Repositorios de práctica (`Repaso-Examen-JS-Trivia`, `Examen-JS-Pokemon`, `Examen-JS-Billetera-Virtual`).
  * **Módulo 4 (React, SPA, Estado Global y Despliegue Cloud):**
    * *Libros:* *Learning React — 2da Ed.* (Banks & Porcello), Documentación Oficial `react.dev` (Hooks, Thinking in React, Context & `useReducer`).
    * *Documentación & Deploy:* React Router Docs, Guías de despliegue en Render/Railway (Backend) y Vercel/Netlify (Frontend).
  * **Transversal (Git, Scrum, Ingeniería y Entorno):**
    * *Libros y Normas:* *Pro Git — 2da Ed.* (Chacon & Straub), *Clean Code* (Robert C. Martin), *La Guía de Scrum* (Schwaber & Sutherland).
    * *Repositorios Oficiales de Cátedra:* Andamiaje Tecnológico (`FabioDrizZt/Configuration-Files`) y Plantilla `proyecto-integrador-2027`.

---

### Sección 9 (Sugerida): Kit de Onboarding Día 1 & FAQ Rápido (`#onboarding-faq`)
* **Checklist interactivo "Listo para la Clase 1 (`22/03`)":** Cuenta en GitHub con perfil profesional, VS Code instalado, Node.js LTS, Git, OBS Studio probado, extensión *Gemini Code Assist* (`Google.geminicodeassist`) configurada (modo inline, sin chat) y acceso a Classmoji.
* **Preguntas Frecuentes (`<details>`):** respuestas directas a dudas recurrentes (re-entregas con video, causas de fuerza mayor, diferencia entre *Gemini Code Assist* inline y Copilot Chat, pérdida de promoción por ritmo, funcionamiento del recuperatorio integrado `1º xor 2º`).

---

## 5. Estructura de Archivos Astro en `c:\Universidad\Programación II\web`

```text
web/
├── SDD.md                                 # Este documento de especificación
├── astro.config.mjs                       # Configurado para https://ucse-programacion-2.github.io
├── package.json                           # Scripts dev / build / preview con Astro 5
├── .github/workflows/deploy.yml           # Despliegue automático a GitHub Pages
├── public/
│   └── imgs/                              # UCSE large.jpg, UCSE square.jpg, prog2.jpg
├── src/
│   ├── layouts/BaseLayout.astro           # Head SEO, tokens CSS UCSE, Navbar Popover y Footer
│   ├── components/
│   │   ├── HeroSection.astro              # Presentación 2027, equipo docente, correlativas y CTAs
│   │   ├── ModulesSection.astro           # Los 4 Módulos (8 Unidades) y stack tecnológico
│   │   ├── ScheduleSection.astro          # Cronograma interactivo 2027 + subtemas scrapeados
│   │   ├── RhythmClassmojiSection.astro   # Puntos de Ritmo + Simulador + flujo Classmoji.io
│   │   ├── ExamsSection.astro             # Parciales, Calculadora Threshold, Repasos, IA y Sin Libre
│   │   ├── ProjectSection.astro           # Proyecto Integrador (5x20%), DEVLOG/ADR y Sprint Reviews
│   │   ├── WorkshopsSection.astro         # Talleres I y II, Buffer Cap, Hackathon y Extensión
│   │   ├── ResourcesSection.astro         # Bibliografía por Módulo con tabs buscables
│   │   └── OnboardingFaqSection.astro     # Kit Día 1 (22/03) + FAQ con acordeones <details>
│   ├── data/
│   │   ├── cronograma-2027-scraped.json   # 60 hitos + URLs + subtemas de Google Sites
│   │   └── course-data.ts                 # Módulos, exámenes, repasos, talleres y bibliografía
│   ├── pages/
│   │   └── index.astro                    # Composición principal del portal 2027
│   └── styles/
│       └── global.css                     # Tokens UCSE, @container tables, tabs, accordions y widgets
└── planillas/                             # Insumos originales de referencia
```

---

## 6. Criterios de Calidad y Aceptación (Definition of Done)

1. **Fidelidad Curricular 100%:** Todas las fechas, porcentajes, umbrales y reglas coinciden exactamente con `Planificación 2027 - Programación II.md` y `cronograma - 2027.csv`.
2. **Búsqueda Profunda Funcional:** El buscador del cronograma encuentra tanto títulos de clases como subtemas internos scrapeados (ej. *"Bcrypt"*, *"Box Model"*, *"Outlet"*, *"SweetAlert2"*), y `Ctrl+F` del navegador revela contenido dentro de pestañas inactivas.
3. **Responsividad Real (320px a 1920px+):** Cero desbordamiento horizontal; tablas convertidas en cards legibles en celular y navegación colapsable accesible por teclado.
4. **Performance & Accesibilidad:** Carga instantánea sin dependencias pesadas de runtime, contraste WCAG 2.2 AA verificado sobre la paleta UCSE, soporte de navegación por teclado (`:focus-visible`) y respeto por `prefers-reduced-motion`.
