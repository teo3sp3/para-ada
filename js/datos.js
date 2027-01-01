// Todos los textos de la página están aquí.
// Cambia lo que quieras: el resto de la página se adapta solo.

const DATOS = {

  nombre: "Adá",

  // ---------- Pregunta clave de la portada ----------
  // La página pide responder esta pregunta para abrirse. La respuesta no está
  // escrita aquí, solo su huella (hash). Para cambiarla, pídeme que te genere la nueva.
  // Déjala vacía ("") si no quieres pregunta.
  clavePregunta: "¿Cómo te llamo yo a ti?",
  claveHash: "e7997c6f69124ebfa31d80ac1d48942dffb66ae6c6034bee9f222efb794614c8",

  frasePortada: "Hoy cumples un año más y estoy muy feliz de celebrarlo contigo.",

  marquesina: ["Feliz cumpleaños", "1 de enero", "Gatos", "Lechuzas", "Duki", "Nirvana", "Café con leche frío", "Noches de lluvia", "Te amo"],

  // ---------- Tarta ----------
  velas: 5,
  deseo: "Deseo pedido ✨ Que se cumpla todo lo que pidas. Y que yo lo vea.",

  // ---------- Carta ----------
  carta: {
    saludo: "Adá:",
    parrafos: [
      "Te amo mucho, más de lo que piensas. Perdón si mis palabras no alcanzan para demostrarte todo lo que siento por ti, porque no sé decirlo mejor que así, pero lo intento.",
      "Gracias por ser mi novia. Gracias en serio. Eres la persona a la que más amo, y no lo digo para quedar bien: lo digo porque es así.",
      "Guardo cada momento que pasamos juntos, aunque no lo creas. Me acuerdo de cosas que ni te imaginas. Y me encanta cuando hablas de lo que te gusta: tu música, los gatos, las lechuzas, tus teorías, tus dibujos. Eres simpática, y además me haces reír mucho.",
      "Me gusta todo de ti. En serio, todo. Y cuando te quedas callada también se está bien, que conste.",
      "Hoy cumples un año más. Ojalá este año te pase de todo lo bueno, y ojalá yo lo vea. Que te pase de verdad, que te lo mereces.",
      "Y perdón por el regalo tan simple. Te voy a regalar muchas más cosas, solo espera."
    ],
    despedida: "Te amo mucho,",
    firma: "Johan",
    ps: "P.D.: Te amo mucho, mi adita hermosa 💖"
  },

  // ---------- Cosas que amo de ti ----------
  razones: [
    "Porque eres tú misma.",
    "Porque eres simpática y me haces reír hasta cuando no tengo ganas.",
    "Porque amas a los gatos y a las lechuzas.",
    "Porque sabes mucho de música y me gusta oírte hablar de lo que te gusta.",
    "Porque dibujas muy bien y tocas el piano.",
    "Porque eres detallista.",
    "Porque te gusta lo dulce y lo picante, y el negro y el rojo.",
    "Porque sabes estar sola y aun así a veces me eliges a mí.",
    "Porque me enseñaste que querer también es respetar tus tiempos y tu espacio."
  ],

  // ---------- Cosas tuyas (etiquetas por categorías) ----------
  gustos: {
    grupos: [
      {
        emoji: "🎧",
        titulo: "Tus artistas favoritos",
        items: ["Duki", "C.R.O.", "B.P.", "Indie pop", "Nu metal", "Nirvana", "Ghost", "Till Lindemann", "Cuarteto de Nos", "Zoé"]
      },
      {
        emoji: "🍫",
        titulo: "Cosas que te gustan",
        items: ["Chocolate", "Gatos", "Lechuzas", "Café con leche frío", "Noches de lluvia", "El frío", "Septiembre y octubre", "Navidad", "Lo dulce y picante", "El negro y el rojo", "Lo alt", "El pelo corto", "El buzo de Nike", "La ropa oversize"]
      },
      {
        emoji: "🎨",
        titulo: "Y más cosas tuyas",
        items: ["Dibujar", "El piano", "Historias japonesas", "Teorías", "Dar cartas", "Ser detallista", "Dormir", "Hacer ejercicio", "FNF", "Fernanfloo", "Chibidoki", "Kuakiti", "Yandere", "Estar con tus amistades", "Ser introvertida", "Llevar la contraria", "Hablar mucho cuando tienes confianza", "Ser tú misma"]
      }
    ]
  },

  // ---------- Playlist ----------
  // Cuando crees la playlist en Spotify, pega aquí su enlace (Compartir > Copiar enlace)
  // y aparecerá el botón "Abrir en Spotify". Sin enlace, igual se ve la lista de canciones.
  playlist: {
    url: "https://open.spotify.com/playlist/0aZlGkxw8T0Qu60tZVlqFL?si=56839b7215014f77&pt=14519d1ad6a6a0b21c247cd16c6395fb",
    nota: "Canciones de amor de los artistas que te gustan. Esta la hice pensando en ti.",
    canciones: [
      { artista: "Zoé", titulo: "Labios Rotos" },
      { artista: "C.R.O", titulo: "A Tu Manera" },
      { artista: "Duki", titulo: "Antes de Perderte" },
      { artista: "Ghost", titulo: "Darkness at the Heart of My Love" },
      { artista: "Nirvana", titulo: "About a Girl" },
      { artista: "Zoé", titulo: "Luna" },
      { artista: "Cigarettes After Sex", titulo: "Apocalypse" },
      { artista: "Cuarteto de Nos", titulo: "Enamorado Tuyo" },
      { artista: "Deftones", titulo: "Sextape" },
      { artista: "Rammstein", titulo: "Ohne dich" },
      { artista: "Zoé", titulo: "Love" },
      { artista: "Duki", titulo: "Si Te Sentís Sola" },
      { artista: "Ghost", titulo: "Life Eternal" },
      { artista: "Nirvana", titulo: "Love Buzz" },
      { artista: "Zoé", titulo: "Soñé" },
      { artista: "Deftones", titulo: "Entombed" },
      { artista: "Rammstein", titulo: "Amour" },
      { artista: "Ghost", titulo: "Mary on a Cross" },
      { artista: "Mitski", titulo: "My Love Mine All Mine" },
      { artista: "Cigarettes After Sex", titulo: "Nothing's Gonna Hurt You Baby" },
      { artista: "Nirvana", titulo: "Drain You" }
    ]
  },

  // ---------- Abre cuando… ----------
  abreCuando: [
    {
      emoji: "🌙",
      titulo: "no puedas dormir",
      texto: "Ponte algo de música bajito y cierra los ojos. Si no funciona, cuenta gatos en vez de ovejas. Y si tampoco, me escribes y te hablo hasta que te duermas 😴"
    },
    {
      emoji: "🎧",
      titulo: "quieras que te dedique una canción",
      texto: "Esta ya va por ti. Y las que quieras: de Duki a Cuarteto de Nos, pídeme la que sea y te la dedico."
    },
    {
      emoji: "🌧️",
      titulo: "llueva de noche",
      texto: "Abre la ventana, huele la lluvia y mírate un café con leche frío. Tu plan perfecto, ya lo sé."
    },
    {
      emoji: "🍫",
      titulo: "te apetezca algo dulce",
      texto: "Come chocolate y ya está. Sin culpa. Y si luego te apetece algo picante, también."
    },
    {
      emoji: "🤭",
      titulo: "necesites reír",
      texto: "Ponte un vídeo de Fernanfloo y ríe un rato. O pídeme un chiste malo, que de esos tengo para rato."
    },
    {
      emoji: "🐱",
      titulo: "te apetezca estar sola",
      texto: "Estar sola también es un plan, y está bien. Cuando quieras estoy aquí, sin prisa."
    },
    {
      emoji: "💌",
      titulo: "quieras saber cuánto te amo",
      texto: "Más de lo que cabe en esta página y más de lo que te imaginas. Y más de lo que sé decirte. Te lo voy a ir demostrando."
    },
    {
      emoji: "🎂",
      titulo: "sea tu cumpleaños",
      texto: "¡Hoy es tu día! Disfrútalo todo y pide un deseo grande. Feliz cumpleaños, mi adita hermosa."
    }
  ],

  // ---------- Fotos (opcional) ----------
  // Ejemplo: { src: "img/fotos/nombre.jpg", pie: "Nuestro primer viaje" }
  // Si está vacío, la sección no aparece.
  fotos: [],

  // ---------- Mini test ----------
  quiz: {
    preguntas: [
      {
        p: "¿Cuánto te amo?",
        opciones: ["Mucho", "Muchísimo", "Infinito y más allá"],
        r: "¡Correcto! Y aun así me quedo corto 😌"
      },
      {
        p: "¿Gatos o lechuzas?",
        opciones: ["Gatos", "Lechuzas", "Los dos, obvio"],
        r: "¡Correcto! Los dos, como debe ser 🦉"
      },
      {
        p: "¿Qué te deseo hoy?",
        opciones: ["Todo lo bueno", "Que se cumplan tus sueños", "Lo mejor del mundo mundial"],
        r: "¡Y mucho más! Ojalá se te cumpla todo 🎂"
      }
    ],
    final: "Bueno, vale, era fácil… ¡pero es que contigo todo es fácil! 😌"
  },

  // ---------- Rasca y gana ----------
  rasca: {
    emoji: "🎁",
    titulo: "¡Sorpresa!",
    texto: "Te amo mucho, adita. Ese es el premio, no hay devolución. 😌"
  },

  // ---------- Dulce o picante ----------
  // Cada opción tiene varias respuestas: van saliendo en orden cada vez que la tocas.
  eleccion: {
    opciones: [
      {
        emoji: "🍫",
        nombre: "Dulce",
        respuestas: [
          "Vale por un chocolate. Y por otro, por si acaso.",
          "Te amo. Así, sin más. Quédate con eso.",
          "Eres lo más dulce que tengo, y mira que me gusta el chocolate."
        ]
      },
      {
        emoji: "🌶️",
        nombre: "Picante",
        respuestas: [
          "Toma: tienes razón. (Aunque no la tengas.)",
          "Te llevarías la contraria hasta a una señal de tráfico. Y me da risa.",
          "Sabía que ibas a darle a este botón. Y aun así te amo igual."
        ]
      }
    ]
  },

  // ---------- Botón prohibido ----------
  // Cada toque saca la siguiente respuesta, en orden.
  boton: {
    respuestas: [
      "Te dije que no lo tocaras 😌",
      "Sabía que ibas a tocarlo. Me gusta que me lleves la contraria.",
      "Ya que estamos: te amo.",
      "¿Otra vez? Bueno, te lo digo todas las veces que haga falta: te amo."
    ]
  },

  // ---------- Final ----------
  final: {
    titulo: "Te amo mucho",
    texto: "Gracias por ser mi novia. Te amo más de lo que piensas, y perdón si mis palabras no alcanzan. Guardo cada momento que pasamos juntos, aunque no lo creas. Feliz cumpleaños, mi adita hermosa. 🎂💖",
    firma: "— Johan"
  },

  // Música de fondo (opcional): pon el archivo en la carpeta y aquí su ruta.
  // Ejemplo: musica: "audio/cancion.mp3"
  musica: ""

};
