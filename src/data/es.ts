import type { Copy } from './en';

export const es: Copy = {
  meta: {
    title: 'Néstor Larrea, desarrollador junior de backend y QA',
    description:
      'Desarrollador junior en Las Palmas de Gran Canaria. Backends en Java, tests con Playwright y StoryTest AI, un agente de QA que escribe y ejecuta sus propios tests.',
  },
  ui: {
    skip: 'Saltar al contenido',
    language: 'Idioma',
    theme: 'Cambiar tema',
    files: 'Archivos',
    done: 'Terminado',
    progress: 'En desarrollo',
    totalDone: 'terminados',
    totalProgress: 'en desarrollo',
  },
  about: {
    tagline: 'Hago backends y los tests que intentan romperlos.',
    intro:
      'Desarrollador junior en Las Palmas de Gran Canaria. Busco trabajo de backend o QA, aquí o en remoto.',
    cv: 'Descargar CV',
    email: 'Escríbeme',
  },
  dice: { label: 'Dos dados', rolled: 'Has sacado', again: 'Tirar otra vez' },
  storytest: {
    summary:
      'Le das una URL y una historia de usuario. Escribe los tests de Playwright, los ejecuta y te entrega un informe.',
    published: 'Publicado en GitHub',
    code: 'Ver el código',
    stack: 'TypeScript, Playwright y la API de Claude',
    video:
      'StoryTest AI en la terminal y después su informe: tres bugs, cada uno con sus pasos y su captura.',
    result:
      'En esta ejecución, sobre una tienda de prueba con fallos puestos a propósito, encontró los tres que tenía que comprobar.',
    howTitle: 'Cómo funciona',
    how: [
      'Abre la página y elige la forma más estable de localizar cada elemento.',
      'Si el test falla porque está mal escrito, lo corrige y lo repite, hasta dos veces.',
      'Si lo que falla es la aplicación, redacta el bug a partir de una captura.',
    ],
    mineTitle: 'Qué hice yo',
    mine: 'Definí el proyecto y programé el explorador de páginas. El resto lo hice con Claude como compañero de programación, y lo revisé, probé y depuré.',
  },
  bugtrack: {
    summary: 'Un gestor de bugs hecho con Java, Spring Boot y PostgreSQL.',
    published: 'Publicado en GitHub',
    code: 'Ver el código',
    report: '¿Has\u00a0encontrado un\u00a0bug?',
    form: {
      title: '¿Has encontrado un bug?',
      intro: 'Va directo a BugTrack, mi propia API. Leo cada aviso antes de que salga en el tablero.',
      name: '¿Qué falla?',
      details: '¿Qué hiciste y qué pasó?',
      priority: '¿Es grave?',
      priorities: { LOW: 'Es un detalle', MEDIUM: 'Molesta', HIGH: 'Hay algo que no funciona', CRITICAL: 'No puedo usar la página' },
      privacy: 'El aviso puede hacerse público, así que no pongas datos personales.',
      send: 'Enviar',
      sending: 'Enviando...',
      close: 'Cerrar',
      sent: '¡Gracias! Tu aviso es el',
      sentNext: 'Saldrá en el tablero cuando lo apruebe.',
      invalid: 'Escribe algo en los dos campos, por favor.',
      tooMany: 'Has enviado varios avisos en poco tiempo. Prueba otra vez dentro de una hora.',
      failed: 'No se ha podido enviar. Prueba dentro de un rato o escríbeme por correo.',
    },
    board: {
      title: 'Tablero de bugs en vivo',
      intro: 'Los bugs reales de esta web, leídos de la API ahora mismo.',
      columns: { OPEN: 'Abiertos', IN_PROGRESS: 'En curso', RESOLVED: 'Resueltos' },
      none: 'Ninguno',
      loading: 'Cargando el tablero...',
      failed: 'El tablero no está disponible ahora mismo.',
      byStorytest: 'Encontrado por StoryTest AI',
    },
    mascot: 'La mascota de BugTrack: un gusano coral con sombrero de detective y una lupa',
  },
  dungeons: {
    summary:
      'Un RPG 2D con combate por turnos, hecho en Godot entre dos personas como proyecto de fin de ciclo.',
    mine: 'Programé el sistema de apuestas (de ahí los dados), las mazmorras con sus hitboxes y las conversaciones con los personajes. Los gráficos se generaron con IA.',
    code: 'Ver el código',
  },
  experience: {
    title: 'Experiencia',
    role: 'Prácticas de desarrollo y QA en Inerza',
    when: 'De abril a junio de 2026, Las Palmas de Gran Canaria',
    points: [
      'Pasé a PostgreSQL una aplicación que guardaba los datos en un archivo en cada ordenador y que se pasaban a mano. Tuve que reformarla entera para que todo el equipo pudiera usarla a la vez.',
      'Probé aplicaciones web antes de su paso a producción, con firma electrónica y acceso con certificado, y usé Selenium para QA.',
    ],
    educationTitle: 'Formación',
    education:
      'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM), IES Ana Luisa Benítez, de 2024 a 2026.',
    languages: 'Español nativo e inglés B2.',
  },
  tech: {
    title: 'Con qué trabajo',
    groups: [
      { name: 'Backend', items: 'Java, Spring Boot, PostgreSQL, SQL, MongoDB' },
      { name: 'Testing', items: 'Playwright, Selenium, Cypress, Vitest' },
      { name: 'Herramientas', items: 'Git, Docker, GitHub Actions, Node.js' },
      { name: 'También', items: 'TypeScript, C#, Kotlin, Godot' },
    ],
  },
  contact: {
    title: '¿Buscas un perfil junior?',
    text: 'Backend o QA, en Gran Canaria o en remoto. Escríbeme y te respondo.',
    email: 'hola@nlarrea.dev',
    bothCvs: 'Los dos CV',
  },
};
