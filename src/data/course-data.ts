export const LINKS = {
  githubOrg: 'https://github.com/UCSE-Programacion-2',
  projectTemplateRepo: 'https://github.com/UCSE-Programacion-2/proyecto-integrador-2027',
  classmojiInvite: 'https://app.classmoji.io/join/-UzFuwUd_cad5Igk',
  configFilesRepo: 'https://github.com/FabioDrizZt/Configuration-Files',
  ucseSite: 'http://ucse.edu.ar/',
};

export interface ModuleInfo {
  id: string;
  num: number;
  title: string;
  subtitle: string;
  period: string;
  examDate: string;
  examWeight: string;
  sprintLabel: string;
  sprintDate: string;
  accentVar: string;
  badgeClass: string;
  units: { code: string; name: string; topics: string[] }[];
  techStack: string[];
  repasoUrl: string;
  repasoLabel: string;
}

export const MODULES: ModuleInfo[] = [
  {
    id: 'mod-1',
    num: 1,
    title: 'Maquetación y Diseño Web Adaptativo',
    subtitle: 'De cero al prototipo web semántico, accesible y responsivo',
    period: '22/03 al 06/05',
    examDate: 'Lunes 10/05/2027',
    examWeight: '15%',
    sprintLabel: 'Sprint 1: UI / Frontend Estático',
    sprintDate: '03/05/2027',
    accentVar: 'var(--mod-1)',
    badgeClass: 'badge-mod-1',
    units: [
      {
        code: 'Unidad 1',
        name: 'Fundamentos de Arquitectura Web y Estructura Semántica',
        topics: [
          'Arquitectura Cliente-Servidor y herramientas de desarrollo (VS Code, DevTools).',
          'HTML5 semántico, rutas, multimedia, tablas, formularios y accesibilidad WCAG 2.2 AA.',
          'Prototipado estático y control de versiones inicial con Git.',
        ],
      },
      {
        code: 'Unidad 2',
        name: 'Maquetación, Estilos y Diseño Adaptativo',
        topics: [
          'CSS3 moderno: cascada, especificidad, Custom Properties, Nesting y Box Model.',
          'Sistemas de layout: Flexbox y CSS Grid Layout (fr, minmax, áreas).',
          'Responsive Design (Mobile First, Media Queries), animaciones y Tailwind CSS.',
        ],
      },
    ],
    techStack: ['HTML5', 'CSS3', 'Flexbox', 'CSS Grid', 'Tailwind CSS', 'WCAG 2.2', 'Git'],
    repasoUrl: 'https://sites.google.com/fi.unju.edu.ar/repaso-examen-html-css',
    repasoLabel: 'Repaso Examen Módulo 1 (HTML + CSS)',
  },
  {
    id: 'mod-2',
    num: 2,
    title: 'Desarrollo Backend, API REST y NoSQL',
    subtitle: 'Lógica de servidor, persistencia documental y seguridad de APIs',
    period: '13/05 al 01/07',
    examDate: 'Lunes 28/06/2027',
    examWeight: '20%',
    sprintLabel: 'Sprint 2: Backend Core & API REST',
    sprintDate: '10/06/2027',
    accentVar: 'var(--mod-2)',
    badgeClass: 'badge-mod-2',
    units: [
      {
        code: 'Unidad 3',
        name: 'Entorno de Ejecución y Arquitectura de Servidores (BackEnd)',
        topics: [
          'Fundamentos de JavaScript moderno (ECMAScript / ES6+): funciones, arrays, objetos y módulos.',
          'Entorno Node.js, FileSystem API, variables de entorno y protocolo HTTP.',
          'Framework Express.js: arquitectura en capas/MVC, enrutamiento, params/queries y middlewares.',
        ],
      },
      {
        code: 'Unidad 4',
        name: 'Persistencia de Datos y Bases de Datos NoSQL',
        topics: [
          'Bases de datos NoSQL orientadas a documentos: MongoDB Atlas, Compass y BSON.',
          'Modelado de esquemas, validaciones y operaciones CRUD con Mongoose ODM.',
          'Autenticación con Bcrypt + JWT, seguridad OWASP API Top 10 y documentación Swagger/OpenAPI.',
        ],
      },
    ],
    techStack: ['JavaScript ES6+', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT & Bcrypt', 'Swagger'],
    repasoUrl: 'https://sites.google.com/fi.unju.edu.ar/repaso-examen-backend',
    repasoLabel: 'Repaso Examen Módulo 2 (Backend & API)',
  },
  {
    id: 'mod-3',
    num: 3,
    title: 'Programación del Cliente (JS) y Asincronismo',
    subtitle: 'Interactividad en el navegador y conexión real con el servidor',
    period: '05/08 al 02/09',
    examDate: 'Lunes 06/09/2027',
    examWeight: '15%',
    sprintLabel: 'Sprint 3: Integración JS Vanilla',
    sprintDate: '09/08/2027',
    accentVar: 'var(--mod-3)',
    badgeClass: 'badge-mod-3',
    units: [
      {
        code: 'Unidad 5',
        name: 'Programación del Cliente y Manipulación del DOM',
        topics: [
          'Selección y renderizado dinámico del Document Object Model (DOM) y classList.',
          'Manejo de eventos de ratón/teclado y validación dinámica de formularios.',
          'Persistencia en navegador con WebStorage (LocalStorage y SessionStorage) y JSON.',
        ],
      },
      {
        code: 'Unidad 6',
        name: 'Asincronismo y Comunicación Externa',
        topics: [
          'Event Loop, Callbacks, Promesas y sintaxis moderna async/await.',
          'Consumo de APIs REST con Fetch API (GET, POST, PUT, DELETE) y configuración de CORS.',
          'Integración de librerías externas (SweetAlert2) e introducción al bundler Vite.',
        ],
      },
    ],
    techStack: ['DOM API', 'Fetch API', 'Async/Await', 'WebStorage', 'CORS', 'SweetAlert2', 'Vite'],
    repasoUrl: 'https://sites.google.com/fi.unju.edu.ar/repaso-examen-js-front',
    repasoLabel: 'Repaso Examen Módulo 3 (JavaScript Cliente)',
  },
  {
    id: 'mod-4',
    num: 4,
    title: 'Interfaces Modernas (React/SPA) y Deploy',
    subtitle: 'Arquitectura de componentes reactivos y puesta en producción Cloud',
    period: '09/09 al 04/11',
    examDate: 'Jueves 04/11/2027',
    examWeight: '20%',
    sprintLabel: 'Sprint 4: React, Deploy & Demo Day',
    sprintDate: '27/09 → Demo Day 28/10',
    accentVar: 'var(--mod-4)',
    badgeClass: 'badge-mod-4',
    units: [
      {
        code: 'Unidad 7',
        name: 'Desarrollo de Interfaces de Usuario Modernas (SPA)',
        topics: [
          'Pensando en React: arquitectura SPA, Virtual DOM, JSX, componentes puros y composición.',
          'Comunicación mediante Props y Children; estilos dinámicos.',
          'Reactividad y ciclo de vida con Hooks esenciales (useState, useEffect) y Custom Hooks.',
        ],
      },
      {
        code: 'Unidad 8',
        name: 'Integración Full-Stack, Enrutamiento y Despliegue',
        topics: [
          'Enrutamiento declarativo en cliente con React Router (<Routes>, <Outlet>, rutas protegidas).',
          'Gestión de Estado Global con Context API, useReducer y sincronización con Storage.',
          'Despliegue Full-Stack en la nube (Render/Railway + Vercel/Netlify), variables de entorno y seguridad.',
        ],
      },
    ],
    techStack: ['React 19', 'JSX & Hooks', 'React Router', 'Context + useReducer', 'Render / Railway', 'Vercel'],
    repasoUrl: 'https://sites.google.com/fi.unju.edu.ar/repaso-examen-react',
    repasoLabel: 'Repaso Examen Módulo 4 (React & SPA)',
  },
];

export const EXAM_REVIEWS = MODULES.map((m) => ({
  modNum: m.num,
  title: m.repasoLabel,
  examDate: m.examDate,
  weight: m.examWeight,
  url: m.repasoUrl,
  badgeClass: m.badgeClass,
  topicsSummary: m.units.map((u) => u.name).join(' + '),
}));

export interface MandatoryBook {
  title: string;
  author: string;
  year: string;
  publisher: string;
  isbn: string;
  scope: string;
  availability: string;
  url?: string;
}

export const MANDATORY_BIBLIOGRAPHY_UCSE: MandatoryBook[] = [
  {
    title: 'Eloquent JavaScript (4ta Edición)',
    author: 'Marijn Haverbeke',
    year: '2024',
    publisher: 'No Starch Press',
    isbn: '978-1593279509',
    scope: 'Módulos 2 y 3 (JS ES6+, Asincronismo, DOM, HTTP y Node.js)',
    availability: 'Repositorio Digital / Biblioteca UCSE (Acceso libre online)',
    url: 'https://eloquentjavascript.net/',
  },
  {
    title: 'Learning React: Modern Patterns for Developing React Apps (2da Ed.)',
    author: 'Alex Banks & Eve Porcello',
    year: '2020',
    publisher: "O'Reilly Media",
    isbn: '978-1492051208',
    scope: 'Módulo 4 (Componentes Funcionales, JSX, Hooks y Patrones SPA)',
    availability: 'Repositorio Digital / Biblioteca UCSE',
  },
  {
    title: 'Pro Git (2da Edición)',
    author: 'Scott Chacon & Ben Straub',
    year: '2014',
    publisher: 'Apress',
    isbn: '978-1484200773',
    scope: 'Transversal (Control de Versiones, Ramas, Conflictos y Git Flow)',
    availability: 'Repositorio Digital / Biblioteca UCSE (Edición en español online)',
    url: 'https://git-scm.com/book/es/v2',
  },
  {
    title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    author: 'Robert C. Martin',
    year: '2008',
    publisher: 'Prentice Hall',
    isbn: '978-0132350884',
    scope: 'Transversal (Legibilidad, Funciones Limpias, Refactorización y Calidad)',
    availability: 'Biblioteca Central UCSE',
  },
  {
    title: 'La Guía Oficial de Scrum',
    author: 'Ken Schwaber & Jeff Sutherland',
    year: '2020',
    publisher: 'Scrum.org',
    isbn: 'Norma Oficial',
    scope: 'Transversal · Proyecto Integrador (Roles PO/SM/Dev, Sprints y Reviews)',
    availability: 'Repositorio Digital UCSE (PDF Oficial en Español)',
    url: 'https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Spanish-Latin-South-American.pdf',
  },
];

export type BibCategory = 'obligatoria' | 'consulta' | 'doc-oficial' | 'estandar' | 'practica';

export interface BibItem {
  category: BibCategory;
  type: string;
  title: string;
  author: string;
  isbn?: string;
  examAllowed?: boolean;
  desc: string;
  url: string;
  ctaLabel?: string;
}

export interface BibGroup {
  id: string;
  label: string;
  summary: string;
  items: BibItem[];
}

export const BIBLIOGRAPHY_BY_MODULE: BibGroup[] = [
  {
    id: 'bib-mod-1',
    label: 'Módulo 1 · HTML/CSS',
    summary: 'Unidades 1 y 2 · Estructura semántica HTML5, CSS3 moderno, Flexbox, Grid, Tailwind CSS y accesibilidad WCAG 2.2 AA.',
    items: [
      {
        category: 'consulta',
        type: 'Libro de Consulta',
        title: 'Refactoring UI',
        author: 'Adam Wathan & Steve Schoger (2018)',
        desc: 'Guía práctica de jerarquía visual, sistemas de espaciado, tipografía, sombras y paletas de color pensada para desarrolladores.',
        url: 'https://www.refactoringui.com/',
        ctaLabel: 'Ver referencia del libro',
      },
      {
        category: 'doc-oficial',
        type: 'Documentación Oficial',
        title: 'MDN Web Docs — HTML5 Semántico & Formularios',
        author: 'Mozilla Developer Network (2027 Act.)',
        examAllowed: true,
        desc: 'Fuente primaria para etiquetas semánticas, tablas accesibles, atributos nativos de validación en formularios, multimedia y rutas.',
        url: 'https://developer.mozilla.org/es/docs/Web/HTML',
        ctaLabel: 'Abrir MDN HTML',
      },
      {
        category: 'doc-oficial',
        type: 'Documentación Oficial',
        title: 'MDN Web Docs — CSS3, Box Model & Responsive Design',
        author: 'Mozilla Developer Network (2027 Act.)',
        examAllowed: true,
        desc: 'Referencia completa de cascada, especificidad, Custom Properties (--variables), Nesting nativo, posicionamiento, unidades relativas y Media Queries.',
        url: 'https://developer.mozilla.org/es/docs/Web/CSS',
        ctaLabel: 'Abrir MDN CSS',
      },
      {
        category: 'doc-oficial',
        type: 'Framework Oficial',
        title: 'Tailwind CSS Documentation',
        author: 'Tailwind Labs',
        examAllowed: true,
        desc: 'Documentación oficial de utilidades Mobile-First, breakpoints responsivos, estados hover/focus y personalización de tokens de diseño (TP 09).',
        url: 'https://tailwindcss.com/docs',
        ctaLabel: 'Abrir Tailwind Docs',
      },
      {
        category: 'estandar',
        type: 'Estándar de Accesibilidad',
        title: 'WCAG 2.2 (Web Content Accessibility Guidelines)',
        author: 'W3C Web Accessibility Initiative (WAI)',
        examAllowed: true,
        desc: 'Estándar internacional exigido en el Parcial 1 y Sprint 1: contraste mínimo Nivel AA (4.5:1), navegación por teclado y etiquetas semánticas.',
        url: 'https://www.w3.org/TR/WCAG22/',
        ctaLabel: 'Consultar norma W3C',
      },
      {
        category: 'consulta',
        type: 'Guía Visual de Referencia',
        title: 'Complete Guide to Flexbox & CSS Grid (CSS-Tricks)',
        author: 'CSS-Tricks / DigitalOcean',
        examAllowed: true,
        desc: 'Láminas visuales comparativas de propiedades del contenedor e ítems para dominar ejes en Flexbox, áreas de cuadrícula, fr y minmax().',
        url: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/',
        ctaLabel: 'Abrir guía visual',
      },
      {
        category: 'practica',
        type: 'Playgrounds Interactivos',
        title: 'Flexbox Froggy & CSS Grid Garden (En Español)',
        author: 'Codepip Interactive Learning',
        desc: 'Entrenamiento gamificado paso a paso utilizado en la cátedra para afianzar alineación flexible y maquetación bidimensional con Grid.',
        url: 'https://flexboxfroggy.com/#es',
        ctaLabel: 'Practicar en Playground',
      },
      {
        category: 'practica',
        type: 'Herramienta de Auditoría AA',
        title: 'WebAIM Contrast Checker',
        author: 'WebAIM — Institute for Disability Research',
        examAllowed: true,
        desc: 'Verificador instantáneo de relación de contraste para validar tus paletas HEX del Sprint 0/1 contra los umbrales WCAG 2.2 AA y AAA.',
        url: 'https://webaim.org/resources/contrastchecker/',
        ctaLabel: 'Probar contraste HEX',
      },
      {
        category: 'practica',
        type: 'Modelos Reales de Evaluación',
        title: 'Modelos Históricos de Parcial y Recuperatorio HTML + CSS',
        author: 'Cátedra Programación II — UCSE',
        desc: 'Consignas reales de maquetación adaptativa con mockups desktop/mobile y criterios de corrección para entrenar antes del 1.º Parcial.',
        url: 'https://sites.google.com/fi.unju.edu.ar/programacion2-html-css-2025',
        ctaLabel: 'Practicar modelo real',
      },
    ],
  },
  {
    id: 'bib-mod-2',
    label: 'Módulo 2 · Backend & NoSQL',
    summary: 'Unidades 3 y 4 · JavaScript ES6+, Node.js LTS, Express 5, MongoDB Atlas, Mongoose ODM, JWT/Bcrypt, OWASP y Swagger.',
    items: [
      {
        category: 'obligatoria',
        type: 'Bibliografía Obligatoria UCSE',
        title: 'Eloquent JavaScript (4ta Ed.) — Parte I (Lenguaje) y Parte III (Node.js)',
        author: 'Marijn Haverbeke (2024) — No Starch Press',
        isbn: 'ISBN 978-1593279509 · Biblioteca UCSE',
        desc: 'Lectura troncal sobre funciones de orden superior, objetos, módulos ES, programación asíncrona, sistema de archivos (fs) y servidores HTTP en Node.',
        url: 'https://eloquentjavascript.net/',
        ctaLabel: 'Leer libro completo',
      },
      {
        category: 'doc-oficial',
        type: 'Documentación Oficial',
        title: 'Node.js Official Documentation (LTS)',
        author: 'OpenJS Foundation',
        examAllowed: true,
        desc: 'Manual técnico oficial de módulos nativos (node:fs/promises, path, process), flags nativos (--watch, --env-file) y arquitectura Event Loop.',
        url: 'https://nodejs.org/es/docs/',
        ctaLabel: 'Abrir Node.js Docs',
      },
      {
        category: 'doc-oficial',
        type: 'Documentación Oficial',
        title: 'Express.js Documentation (v5)',
        author: 'OpenJS Foundation',
        examAllowed: true,
        desc: 'Guía oficial de creación de servidores web, Express Router, req.params / req.query, arquitectura por capas (MVC) y middlewares de manejo de errores.',
        url: 'https://expressjs.com/es/',
        ctaLabel: 'Abrir Express Docs',
      },
      {
        category: 'doc-oficial',
        type: 'Documentación Oficial NoSQL',
        title: 'MongoDB Manual, Atlas Cloud & Compass GUI',
        author: 'MongoDB, Inc.',
        examAllowed: true,
        desc: 'Conceptos de bases orientadas a documentos, formato BSON, despliegue de clústeres gratuitos en Atlas, conexión por URI e inspección con Compass.',
        url: 'https://www.mongodb.com/es/docs/',
        ctaLabel: 'Abrir MongoDB Docs',
      },
      {
        category: 'doc-oficial',
        type: 'Documentación Oficial ODM',
        title: 'Mongoose ODM Documentation (v8)',
        author: 'Automattic / MongoDB',
        examAllowed: true,
        desc: 'Modelado de Schemas tipados, validadores integrados y personalizados, referencias (populate), hooks y consultas CRUD asíncronas.',
        url: 'https://mongoosejs.com/docs/',
        ctaLabel: 'Abrir Mongoose Docs',
      },
      {
        category: 'estandar',
        type: 'Estándar de Autenticación',
        title: 'JWT.io — JSON Web Tokens Introduction & Debugger',
        author: 'Auth0 / IETF RFC 7519',
        examAllowed: true,
        desc: 'Estructura de tokens firmados (Header, Payload, Signature), flujo de autenticación stateless con Bearer Token y depurador interactivo (TP 21).',
        url: 'https://jwt.io/introduction',
        ctaLabel: 'Abrir guía JWT.io',
      },
      {
        category: 'estandar',
        type: 'Estándar de Seguridad API',
        title: 'OWASP API Security Top 10',
        author: 'OWASP Foundation',
        examAllowed: true,
        desc: 'Catálogo de vulnerabilidades críticas en APIs REST (autorización rota a nivel objeto/función, exposición excesiva de datos, inyección NoSQL) exigido en U4 y U8.',
        url: 'https://owasp.org/API-Security/',
        ctaLabel: 'Consultar OWASP API',
      },
      {
        category: 'estandar',
        type: 'Documentación de Contratos API',
        title: 'OpenAPI Specification & Swagger UI',
        author: 'SmartBear / OpenAPI Initiative',
        examAllowed: true,
        desc: 'Estándar de la industria para documentar endpoints, esquemas JSON, códigos de estado HTTP y pruebas interactivas con swagger-jsdoc y swagger-ui-express (TP 22).',
        url: 'https://swagger.io/docs/',
        ctaLabel: 'Abrir Swagger Docs',
      },
      {
        category: 'practica',
        type: 'Práctica Oficial de Cátedra',
        title: 'Portal Integrador de Repaso Backend & Contrato API Sprint 2',
        author: 'Cátedra Programación II — UCSE',
        desc: 'Ejercitación guiada de servidor MVC con filtros combinados, validaciones y códigos HTTP semánticos para preparar el 2.º Examen Parcial.',
        url: 'https://sites.google.com/fi.unju.edu.ar/repaso-examen-backend',
        ctaLabel: 'Practicar Backend',
      },
    ],
  },
  {
    id: 'bib-mod-3',
    label: 'Módulo 3 · JS Cliente',
    summary: 'Unidades 5 y 6 · Manipulación del DOM, Eventos, Formularios dinámicos, WebStorage, Promesas, Async/Await, Fetch API y CORS.',
    items: [
      {
        category: 'obligatoria',
        type: 'Bibliografía Obligatoria UCSE',
        title: 'Eloquent JavaScript (4ta Ed.) — Parte II: El Navegador (Caps. 13–18)',
        author: 'Marijn Haverbeke (2024) — No Starch Press',
        isbn: 'ISBN 978-1593279509 · Biblioteca UCSE',
        desc: 'Capítulos específicos sobre el árbol DOM, propagación de eventos, formularios HTML desde JS, protocolo HTTP y peticiones asíncronas con fetch.',
        url: 'https://eloquentjavascript.net/',
        ctaLabel: 'Leer Parte II (Browser)',
      },
      {
        category: 'consulta',
        type: 'Libro de Consulta',
        title: "You Don't Know JS Yet (Book Series — 2da Ed.)",
        author: "Kyle Simpson (2020) — O'Reilly / Leanpub",
        desc: 'Profundización conceptual en Scope, Closures, Hoisting, el sistema de tipos y el modelo de ejecución de JavaScript evaluados en la teoría del 3.º Parcial.',
        url: 'https://github.com/getify/You-Dont-Know-JS',
        ctaLabel: 'Leer serie en GitHub',
      },
      {
        category: 'consulta',
        type: 'Libro de Consulta',
        title: 'Clean Code in JavaScript',
        author: 'James Padolsey (2020) — Packt Publishing',
        desc: 'Buenas prácticas de modularización en archivos separados, nombres expresivos, manejo limpio de eventos/asincronismo y prevención de deuda técnica en el cliente.',
        url: 'https://github.com/ryanmcdermott/clean-code-javascript',
        ctaLabel: 'Ver guía de patrones',
      },
      {
        category: 'doc-oficial',
        type: 'Documentación Oficial',
        title: 'MDN — Manipulación del DOM, Eventos y Formularios',
        author: 'Mozilla Developer Network (2027 Act.)',
        examAllowed: true,
        desc: 'Referencia de querySelector, creación e iteración segura de nodos, classList, delegación de eventos (click, input, submit) y FormData.',
        url: 'https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting',
        ctaLabel: 'Abrir MDN DOM & Eventos',
      },
      {
        category: 'doc-oficial',
        type: 'Documentación Oficial',
        title: 'MDN — Fetch API, Promesas, Async/Await y CORS',
        author: 'Mozilla Developer Network (2027 Act.)',
        examAllowed: true,
        desc: 'Consumo asíncrono de APIs REST (GET, POST, PUT, DELETE), cabeceras Authorization Bearer, manejo de errores HTTP y diagnóstico de políticas CORS.',
        url: 'https://developer.mozilla.org/es/docs/Web/API/Fetch_API',
        ctaLabel: 'Abrir MDN Fetch API',
      },
      {
        category: 'doc-oficial',
        type: 'Documentación Oficial',
        title: 'MDN — Web Storage API (localStorage & sessionStorage) y JSON',
        author: 'Mozilla Developer Network (2027 Act.)',
        examAllowed: true,
        desc: 'Persistencia en el navegador para carritos de compra y sesiones de usuario combinando JSON.stringify() y JSON.parse() de forma segura (TP 26 y TP 27).',
        url: 'https://developer.mozilla.org/es/docs/Web/API/Web_Storage_API',
        ctaLabel: 'Abrir MDN WebStorage',
      },
      {
        category: 'doc-oficial',
        type: 'Librería & Bundler Oficial',
        title: 'SweetAlert2 & Vite Frontend Tooling',
        author: 'SweetAlert2 Team / Vite Team',
        examAllowed: true,
        desc: 'Documentación de modales y alertas accesibles sin usar alert() bloqueante, junto con la guía de inicio del empaquetador moderno Vite (Clase 02/09).',
        url: 'https://sweetalert2.github.io/',
        ctaLabel: 'Abrir SweetAlert2 Docs',
      },
      {
        category: 'practica',
        type: 'Repositorio Oficial de Práctica',
        title: 'Práctica de Examen JS #1: App de Trivia Interactiva',
        author: 'Cátedra Programación II — GitHub',
        desc: 'Simulacro completo con consumo de datos, renderizado dinámico del DOM, manejo de estados de juego y puntaje persistente.',
        url: 'https://github.com/FabioDrizZt/Repaso-Examen-JS-Trivia',
        ctaLabel: 'Ver repo Trivia',
      },
      {
        category: 'practica',
        type: 'Repositorio Oficial de Práctica',
        title: 'Práctica de Examen JS #2: Pokédex Asíncrona (Fetch API)',
        author: 'Cátedra Programación II — GitHub',
        desc: 'Modelo real de parcial enfocado en peticiones asíncronas, filtros dinámicos, tarjetas generadas por código y manejo de estados de carga/error.',
        url: 'https://github.com/FabioDrizZt/Examen-JS-Pokemon',
        ctaLabel: 'Ver repo Pokémon',
      },
      {
        category: 'practica',
        type: 'Repositorio Oficial de Práctica',
        title: 'Práctica de Examen JS #3: Billetera Virtual (DOM + LocalStorage)',
        author: 'Cátedra Programación II — GitHub',
        desc: 'Modelo real de parcial centrado en validación de formularios, historial de transacciones dinámicas, cálculo de saldos y persistencia en LocalStorage.',
        url: 'https://github.com/FabioDrizZt/Examen-JS-Billetera-Virtual',
        ctaLabel: 'Ver repo Billetera',
      },
    ],
  },
  {
    id: 'bib-mod-4',
    label: 'Módulo 4 · React & Cloud',
    summary: 'Unidades 7 y 8 · Arquitectura SPA con React 19, JSX, Hooks, Custom Hooks, React Router, Context + useReducer y Deploy Cloud.',
    items: [
      {
        category: 'obligatoria',
        type: 'Bibliografía Obligatoria UCSE',
        title: 'Learning React: Modern Patterns for Developing React Apps (2da Ed.)',
        author: "Alex Banks & Eve Porcello (2020) — O'Reilly Media",
        isbn: 'ISBN 978-1492051208 · Biblioteca UCSE',
        desc: 'Fundamentos de programación funcional para UI, anatomía de componentes, JSX, flujo unidireccional de datos con Props y gestión reactiva con Hooks.',
        url: 'https://es.react.dev/learn',
        ctaLabel: 'Complementar en react.dev',
      },
      {
        category: 'doc-oficial',
        type: 'Documentación Oficial',
        title: 'React Documentation (es.react.dev) — Pensar en React y Hooks',
        author: 'React Core Team (2027 Act.)',
        examAllowed: true,
        desc: 'Guía interactiva oficial en español: componentes puros, Props y children, renderizado condicional/listas, useState, useEffect y creación de Custom Hooks.',
        url: 'https://es.react.dev/learn',
        ctaLabel: 'Abrir React Docs (ES)',
      },
      {
        category: 'doc-oficial',
        type: 'Documentación Oficial',
        title: 'React Docs — Escalar Estado Global con Context API y useReducer',
        author: 'React Core Team (2027 Act.)',
        examAllowed: true,
        desc: 'Patrón oficial para evitar el Prop Drilling combinando createContext, useContext y useReducer (Carrito global y Autenticación en TP 40 y Sprint 4).',
        url: 'https://es.react.dev/learn/scaling-up-with-reducer-and-context',
        ctaLabel: 'Abrir guía Context + Reducer',
      },
      {
        category: 'doc-oficial',
        type: 'Enrutamiento SPA Oficial',
        title: 'React Router Documentation',
        author: 'Remix / React Router Team',
        examAllowed: true,
        desc: 'Navegación declarativa sin recarga de página (<BrowserRouter>, <Routes>, <Route>, <Link>, layouts anidados con <Outlet>, useParams y rutas protegidas).',
        url: 'https://reactrouter.com/',
        ctaLabel: 'Abrir React Router Docs',
      },
      {
        category: 'doc-oficial',
        type: 'Empaquetador & Entornos',
        title: 'Vite Guide — Proyectos React, Build y Variables VITE_',
        author: 'Evan You & Vite Team',
        examAllowed: true,
        desc: 'Configuración del servidor HMR, compilación optimizada para producción (npm run build) y uso seguro de import.meta.env.VITE_API_URL.',
        url: 'https://es.vite.dev/guide/',
        ctaLabel: 'Abrir Vite Guide (ES)',
      },
      {
        category: 'doc-oficial',
        type: 'Infraestructura Cloud (Frontend)',
        title: 'Vercel Documentation — Despliegue de SPAs con Vite/React',
        author: 'Vercel Inc.',
        desc: 'Publicación continua desde GitHub, configuración de variables de entorno en la nube y reglas de rewrites para evitar errores 404 al recargar rutas.',
        url: 'https://vercel.com/docs',
        ctaLabel: 'Abrir Vercel Docs',
      },
      {
        category: 'doc-oficial',
        type: 'Infraestructura Cloud (Backend)',
        title: 'Render Documentation — Deploy de Web Services Node.js & Express',
        author: 'Render',
        desc: 'Guía paso a paso para publicar tu API REST del Proyecto Integrador en producción, configurar secretos y conectar con MongoDB Atlas.',
        url: 'https://render.com/docs/web-services',
        ctaLabel: 'Abrir Render Docs',
      },
      {
        category: 'practica',
        type: 'Práctica Oficial de Cátedra',
        title: 'Portal de Prácticas Integradoras para el Examen de React + Checklist Deploy',
        author: 'Cátedra Programación II — UCSE',
        desc: 'Ejercicios integradores tipo parcial (componentes, Hooks, Router y Context) para preparar la 4.ª Evaluación del Jueves 04/11/2027.',
        url: 'https://sites.google.com/fi.unju.edu.ar/repaso-examen-react',
        ctaLabel: 'Practicar React',
      },
    ],
  },
  {
    id: 'bib-transversal',
    label: 'Transversal · Git, Scrum & IA',
    summary: 'Ingeniería colaborativa anual · Control de versiones con Git Flow, marco ágil Scrum, código limpio, commits semánticos y Ley 25.326.',
    items: [
      {
        category: 'obligatoria',
        type: 'Bibliografía Obligatoria UCSE',
        title: 'Pro Git (2da Edición — Libro Completo en Español)',
        author: 'Scott Chacon & Ben Straub (2014) — Apress',
        isbn: 'ISBN 978-1484200773 · Biblioteca UCSE',
        desc: 'Manual de cabecera sobre commits atómicos, modelo de ramificación, resolución de conflictos de merge, Git Flow y Pull Requests colaborativos.',
        url: 'https://git-scm.com/book/es/v2',
        ctaLabel: 'Leer Pro Git en español',
      },
      {
        category: 'obligatoria',
        type: 'Bibliografía Obligatoria UCSE',
        title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
        author: 'Robert C. Martin (2008) — Prentice Hall',
        isbn: 'ISBN 978-0132350884 · Biblioteca Central UCSE',
        desc: 'Principios fundamentales de artesanía de software: nombres con intención, funciones pequeñas con una única responsabilidad, manejo de errores y refactorización.',
        url: 'https://github.com/ryanmcdermott/clean-code-javascript',
        ctaLabel: 'Ver adaptación práctica a JS',
      },
      {
        category: 'obligatoria',
        type: 'Bibliografía Obligatoria UCSE',
        title: 'La Guía Oficial de Scrum (Edición Vigente en Español)',
        author: 'Ken Schwaber & Jeff Sutherland (2020) — Scrum.org',
        isbn: 'Norma Oficial · Repositorio Digital UCSE',
        desc: 'Definición oficial de los roles (Product Owner, Scrum Master y Developers), artefactos (Product/Sprint Backlog, Incremento) y ceremonias (Sprint Review y Retrospectiva).',
        url: 'https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Spanish-Latin-South-American.pdf',
        ctaLabel: 'Descargar PDF oficial',
      },
      {
        category: 'estandar',
        type: 'Convención de Ingeniería',
        title: 'Conventional Commits v1.0.0 (En Español)',
        author: 'Conventional Commits Specification',
        desc: 'Especificación obligatoria para mensajes de commit en la cátedra (feat:, fix:, docs:, chore:, refactor:) validada automáticamente por los git hooks del proyecto.',
        url: 'https://www.conventionalcommits.org/es/v1.0.0/',
        ctaLabel: 'Leer especificación',
      },
      {
        category: 'estandar',
        type: 'Marco Legal & Ética Profesional (CG8)',
        title: 'Ley Nacional N.º 25.326 — Protección de los Datos Personales',
        author: 'InfoLEG — República Argentina',
        desc: 'Normativa aplicable tanto a la anonimización obligatoria de datos y servidores Cloud en el Proyecto Integrador como al resguardo de grabaciones de examen.',
        url: 'https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm',
        ctaLabel: 'Consultar texto InfoLEG',
      },
      {
        category: 'doc-oficial',
        type: 'Comunidad Técnica (Permitida en Parcial)',
        title: 'Stack Overflow',
        author: 'Stack Exchange Network',
        examAllowed: true,
        desc: 'Base de conocimiento colaborativa permitida durante los parciales únicamente para consulta puntual de mensajes de error o sintaxis específica.',
        url: 'https://stackoverflow.com/',
        ctaLabel: 'Abrir Stack Overflow',
      },
      {
        category: 'practica',
        type: 'Repositorio Oficial de Cátedra',
        title: 'Andamiaje Tecnológico 2027 (Configuration-Files)',
        author: 'Cátedra Programación II — UCSE',
        desc: 'Configuraciones listas por módulo con ESLint 10 (Flat Config), Prettier 3, Stylelint 18, axe Accessibility Linter, REST Client y normalización Git LF.',
        url: 'https://github.com/FabioDrizZt/Configuration-Files',
        ctaLabel: 'Abrir Configuration-Files',
      },
      {
        category: 'practica',
        type: 'Plantilla Oficial 2027',
        title: 'Plantilla Proyecto Integrador MERN 2027 + Organización GitHub',
        author: 'UCSE-Programacion-2',
        desc: 'Repositorio base con consignas completas de Sprints 0 a 4, plantilla de Bitácora Técnica (DEVLOG/ADR), rúbricas de Sprint Review y workflows de PR.',
        url: 'https://github.com/UCSE-Programacion-2/proyecto-integrador-2027',
        ctaLabel: 'Abrir plantilla 2027',
      },
    ],
  },
];
