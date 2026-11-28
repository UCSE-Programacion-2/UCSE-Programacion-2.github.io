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
    sprintDate: '17/06/2027',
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
    period: '09/09 al 28/10',
    examDate: 'Lunes 01/11/2027',
    examWeight: '20%',
    sprintLabel: 'Sprint 4: React, Deploy & Demo Day',
    sprintDate: '27/09 → Demo Day 25/10',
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

export const BIBLIOGRAPHY_BY_MODULE = [
  {
    id: 'bib-mod-1',
    label: 'Módulo 1 · HTML/CSS',
    items: [
      {
        type: 'Libro de Consulta',
        title: 'Refactoring UI',
        author: 'Adam Wathan & Steve Schoger (2018)',
        desc: 'Guía práctica de jerarquía visual, espaciado, tipografía y sistemas de color para desarrolladores.',
        url: 'https://www.refactoringui.com/',
      },
      {
        type: 'Documentación Oficial',
        title: 'MDN Web Docs — HTML5 & CSS3',
        author: 'Mozilla Developer Network',
        desc: 'Referencia primaria de la cátedra para etiquetas semánticas, Box Model, Flexbox, Grid y Media Queries.',
        url: 'https://developer.mozilla.org/es/docs/Web',
      },
      {
        type: 'Framework Oficial',
        title: 'Tailwind CSS Documentation',
        author: 'Tailwind Labs',
        desc: 'Guía oficial de utilidades Mobile-First, configuración responsive y diseño basado en tokens.',
        url: 'https://tailwindcss.com/docs',
      },
      {
        type: 'Estándar de Accesibilidad',
        title: 'WCAG 2.2 (Web Content Accessibility Guidelines)',
        author: 'W3C WAI',
        desc: 'Criterios de contraste Nivel AA, navegación por teclado y etiquetas accesibles exigidos en el Sprint 1.',
        url: 'https://www.w3.org/TR/WCAG22/',
      },
    ],
  },
  {
    id: 'bib-mod-2',
    label: 'Módulo 2 · Backend & NoSQL',
    items: [
      {
        type: 'Bibliografía Obligatoria (UCSE)',
        title: 'Eloquent JavaScript (4ta Edición)',
        author: 'Marijn Haverbeke (2024) — No Starch Press',
        desc: 'Fundamentos profundos del lenguaje JavaScript moderno, funciones de orden superior, asincronismo y Node.js.',
        url: 'https://eloquentjavascript.net/',
      },
      {
        type: 'Documentación Oficial',
        title: 'Node.js & Express.js Docs',
        author: 'OpenJS Foundation',
        desc: 'Manual técnico de módulos nativos (fs, path, process), enrutamiento HTTP y arquitectura de middlewares.',
        url: 'https://expressjs.com/es/',
      },
      {
        type: 'Persistencia NoSQL',
        title: 'Mongoose ODM Documentation',
        author: 'Automattic / MongoDB',
        desc: 'Definición de Schemas, validaciones estrictas, middlewares y consultas CRUD sobre MongoDB Atlas.',
        url: 'https://mongoosejs.com/docs/',
      },
      {
        type: 'Seguridad & Contratos API',
        title: 'JWT.io + OpenAPI / Swagger + OWASP API Top 10',
        author: 'Estándares de Industria',
        desc: 'Depuración de JSON Web Tokens, especificación interactiva de endpoints con Swagger y mitigación de riesgos.',
        url: 'https://swagger.io/docs/',
      },
    ],
  },
  {
    id: 'bib-mod-3',
    label: 'Módulo 3 · JS Cliente',
    items: [
      {
        type: 'Libro de Consulta',
        title: "You Don't Know JS Yet (Book Series)",
        author: 'Kyle Simpson (2020) — O’Reilly / Leanpub',
        desc: 'Inmersión en Scope, Closures, Prototipos y comportamiento interno del motor JavaScript.',
        url: 'https://github.com/getify/You-Dont-Know-JS',
      },
      {
        type: 'Libro de Consulta',
        title: 'Clean Code in JavaScript',
        author: 'James Padolsey (2020) — Packt',
        desc: 'Patrones de legibilidad, modularidad, manejo limpio de eventos y prevención de deuda técnica en el cliente.',
        url: 'https://developer.mozilla.org/es/docs/Web/JavaScript',
      },
      {
        type: 'Documentación Oficial',
        title: 'MDN — Manipulación del DOM, Fetch API y WebStorage',
        author: 'Mozilla Developer Network',
        desc: 'Guías oficiales de eventos, formularios dinámicos, peticiones HTTP asíncronas, CORS y LocalStorage.',
        url: 'https://developer.mozilla.org/es/docs/Web/API/Fetch_API',
      },
      {
        type: 'Tooling Moderno',
        title: 'Vite — Next Generation Frontend Tooling',
        author: 'Evan You & Vite Team',
        desc: 'Empaquetador moderno y servidor de desarrollo ultrarrápido para proyectos JS y React.',
        url: 'https://vite.dev/guide/',
      },
    ],
  },
  {
    id: 'bib-mod-4',
    label: 'Módulo 4 · React & Cloud',
    items: [
      {
        type: 'Bibliografía Obligatoria (UCSE)',
        title: 'Learning React: Modern Patterns for Developing React Apps (2da Ed.)',
        author: 'Alex Banks & Eve Porcello (2020) — O’Reilly',
        desc: 'Componentes funcionales, Hooks, gestión de estado y patrones reactivos disponibles en Biblioteca UCSE.',
        url: 'https://react.dev/',
      },
      {
        type: 'Documentación Oficial',
        title: 'React Documentation (react.dev)',
        author: 'React Core Team',
        desc: 'Guía interactiva oficial: Thinking in React, useState, useEffect, Custom Hooks, useContext y useReducer.',
        url: 'https://es.react.dev/learn',
      },
      {
        type: 'Enrutamiento SPA',
        title: 'React Router Documentation',
        author: 'Remix / React Router Team',
        desc: 'Navegación declarativa en cliente, rutas anidadas con <Outlet>, parámetros dinámicos y rutas protegidas.',
        url: 'https://reactrouter.com/',
      },
      {
        type: 'Infraestructura & Deploy',
        title: 'Documentación de Vercel y Render',
        author: 'Cloud Providers',
        desc: 'Guías paso a paso para desplegar SPAs con rewrites y APIs Node/Express con variables de entorno seguras.',
        url: 'https://vercel.com/docs',
      },
    ],
  },
  {
    id: 'bib-transversal',
    label: 'Transversal · Git, Scrum & IA',
    items: [
      {
        type: 'Bibliografía Obligatoria (UCSE)',
        title: 'Pro Git (2da Edición)',
        author: 'Scott Chacon & Ben Straub — Apress',
        desc: 'Manual de referencia completo sobre ramas, resolución de conflictos, Git Flow y flujos remotos.',
        url: 'https://git-scm.com/book/es/v2',
      },
      {
        type: 'Bibliografía Obligatoria (UCSE)',
        title: 'Clean Code & La Guía Oficial de Scrum',
        author: 'Robert C. Martin (2008) / K. Schwaber & J. Sutherland (2020)',
        desc: 'Estándares de artesanía de software limpio y marco oficial de roles, eventos y artefactos Scrum.',
        url: 'https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Spanish-Latin-South-American.pdf',
      },
      {
        type: 'Repositorio Oficial de Cátedra',
        title: 'Andamiaje Tecnológico (Configuration-Files)',
        author: 'Cátedra Programación II — UCSE',
        desc: 'Configuraciones estandarizadas de ESLint, Prettier y Stylelint por nivel para evitar errores de formato.',
        url: 'https://github.com/FabioDrizZt/Configuration-Files',
      },
      {
        type: 'Organización & Plataforma 2027',
        title: 'GitHub UCSE-Programacion-2 + Classmoji.io',
        author: 'Ecosistema Oficial 2027',
        desc: 'Organización donde viven tus TPs y el Proyecto Integrador, conectada con el autograding de Classmoji.',
        url: 'https://github.com/UCSE-Programacion-2',
      },
    ],
  },
];
