import type { Idioma } from "./idiomas";

// Todos los textos fijos de la web, en castellano y en inglés.
// Para cambiar una frase, cambiala en los dos idiomas (mismo nombre, en "es" y en "en").
// El menú, las promos, los pies de foto y las piezas del archivo tienen sus propios archivos
// (src/i18n/menu-en.ts y src/data/…).

type Tramo = { texto: string; destacado?: boolean };

const es = {
  saltar: "Saltar al contenido",

  meta: {
    titulo: "Cabra Austral · Café, panadería y pastelería artesanal en Perito Moreno",
    descripcion:
      "Cafetería en Perito Moreno, Santa Cruz. Medialunas, chipá, scones, tortas y alfajores hechos en el local, café, té en hebras y mates. 9 de Julio 1453.",
    locale: "es_AR",
    datosGoogle:
      "Cafetería, panadería y pastelería artesanal en Perito Moreno, Santa Cruz. Medialunas, chipá, scones, tortas, alfajores, café y mates.",
    cocina: ["Café", "Panadería", "Pastelería"],
  },

  header: {
    navegacion: "Principal",
    inicio: "Cabra Austral, ir al inicio",
    menu: "Menú",
    archivo: "Mates y tazas",
    visitanos: "Visítanos",
    tazas: "Tazas",
    mates: "Mates",
    otroIdioma: { codigo: "EN", nombre: "View this page in English", lang: "en" },
  },

  hero: {
    rubro: "café · panadería · pastelería",
    desde: (anio: number) => `desde ${anio}`,
    hechoAca: (anio: number) => `todo hecho acá · desde ${anio}`,
    lineas: [
      { texto: "Hecho", claro: false },
      { texto: "a mano", claro: false },
      { texto: "en Perito", claro: true },
      { texto: "Moreno", claro: true },
    ],
    bajada:
      "Horneamos todo en el local: medialunas, chipá, scones, tortas y alfajores. El café lo preparamos taza por taza.",
    verMenu: "Ver el menú",
    comoLlegar: "Cómo llegar",
    alt: "El salón de Cabra Austral, con la barra y el arco de ladrillo",
    pie: "el salón y la barra",
  },

  manifiesto: {
    etiqueta: "manifiesto",
    lugar: "perito moreno, santa cruz",
    texto: [
      { texto: "En Cabra Austral " },
      { texto: "todo sale de acá", destacado: true },
      { texto: ": la masa de las medialunas, el chipá, los scones, las tortas y los alfajores. El café lo preparamos " },
      { texto: "taza por taza", destacado: true },
      { texto: ", el mate se ceba " },
      { texto: "sin apuro", destacado: true },
      { texto: ", y afuera puede soplar el viento que " },
      { texto: "adentro la mesa está servida", destacado: true },
      { texto: "." },
    ] as Tramo[],
  },

  // Palabras grandes que cruzan la pantalla al hacer scroll, entre los dibujos de la carta
  marquesina: ["Medialunas", "Chipá", "Scones", "Tortas", "Alfajores", "Café", "Mate"],

  galeria: {
    etiqueta: "lo que sale de la cocina",
    titulo: ["Recién", "hecho"],
    anterior: "Fotos anteriores",
    siguiente: "Fotos siguientes",
    lista: "Fotos de lo que hacemos; deslizá para ver más",
  },

  menu: {
    etiqueta: "lo que hay en la barra · se actualiza solo",
    titulo: ["El", "menú"],
    precios: "Los precios los ves en el local o te los pasamos por",
    mensajePrecios: "¡Hola! ¿Me pasan los precios del menú?",
    fotos: "Fotos de lo que hacemos",
    categorias: "Categorías del menú",
    opciones: (n: number): string => (n === 1 ? "opción" : "opciones"),
  },

  promos: {
    etiqueta: "cambian cada semana",
    titulo: ["Promos", "de la", "semana"],
    alt: "Un tostado y un café con leche servidos al sol en Cabra Austral",
    pie: "tostado y café con leche, al sol",
  },

  archivo: {
    etiqueta: "mates, bombillas, tazas y accesorios",
    titulo: ["El", "archivo"],
    bajada: "Todo lo que usamos en la barra también te lo podés llevar.",
    tocar: "Tocá cada pieza para verla de otro lado.",
    filtrar: "Filtrar piezas",
    verOtra: (pieza: string) => `Ver otra foto de ${pieza}`,
    deFrente: (pieza: string) => `${pieza}, de frente`,
    enDetalle: (pieza: string) => `${pieza}, en detalle`,
    numero: "N.º",
    consultar: "Consultar",
    consultarPor: (pieza: string) => ` por ${pieza} por WhatsApp`,
    mensaje: (numero: string, pieza: string) => `¡Hola! Quería consultar por el N.º ${numero} · ${pieza}.`,
  },

  momentos: {
    etiqueta: "el local, la barra, la gente",
    titulo: "Momentos",
    anterior: "Momento anterior",
    siguiente: "Momento siguiente",
    lista: "Fotos de momentos en Cabra Austral; deslizá para ver más",
  },

  visitanos: {
    etiqueta: "visítanos · te esperamos",
    titulo: ["Pasá a", "vernos"],
    comoLlegar: "Cómo llegar",
    whatsapp: "Escribinos por WhatsApp",
    altFachada: "La fachada de Cabra Austral sobre la calle 9 de Julio",
    mapa: "Mapa: cómo llegar a Cabra Austral",
  },

  horarios: {
    semana: "Lunes, martes, jueves y viernes",
    miercoles: "Miércoles",
    finde: "Sábados y domingos",
    cerrado: "Cerrado",
    abierto: (cierra: string) => `Abierto ahora · cierra a las ${cierra}`,
    abreHoy: (abre: string) => `Cerrado · abre a las ${abre}`,
    abreOtroDia: (dia: string, abre: string) => `Cerrado · abre el ${dia} a las ${abre}`,
    dias: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
    hoy: "hoy",
  },

  footer: {
    donde: "dónde",
    cuando: "cuándo",
    redes: "redes",
    comoLlegar: "Cómo llegar",
    arriba: "Volver arriba",
    rubro: (localidad: string) => `café, panadería y pastelería artesanal en ${localidad}`,
  },

  whatsapp: "¡Hola Cabra Austral! Quería hacer una consulta.",

  // Misty Mugs: la ventanilla de tazas (página /misty-mugs y su lámina en el inicio)
  misty: {
    nombre: "Cabra Austral × Misty Mugs",
    meta: {
      titulo: "Cabra Austral × Misty Mugs · Tazas en Perito Moreno",
      descripcion:
        "Misty Mugs, la ventanilla de tazas de Cabra Austral: tazas para sorbos lentos, elegidas una por una. Las ves en la barra de 9 de Julio 1453, Perito Moreno.",
    },
    teaser: {
      etiqueta: "nuestra ventanilla de tazas",
      frase: "Una nube en cada taza",
      texto: "Misty Mugs es la casa de las tazas de Cabra Austral: tazas para sorbos lentos, elegidas una por una.",
      entrar: "Entrar a la ventanilla",
    },
    portada: {
      etiqueta: "una ventanilla de cabra austral",
      frase: "Una nube en cada taza",
      bajada: "Tazas para sorbos lentos, elegidas una por una. Las ves en la barra de Cabra Austral y te las llevás a casa.",
      verTazas: "Ver las tazas",
      whatsapp: "Escribinos",
    },
    tazas: {
      etiqueta: "lo que hay en la ventanilla · se actualiza sola",
      titulo: ["Las", "tazas"],
      bajada: "Cuando una taza encuentra casa, desaparece de acá.",
      consultar: "Consultar",
      consultarPor: (taza: string) => ` por ${taza} por WhatsApp`,
      mensaje: (taza: string) => `¡Hola! Vi en la web la taza «${taza}» de Misty Mugs. ¿Sigue disponible?`,
      foto: (taza: string) => `${taza}, de Misty Mugs`,
      dibujo: (taza: string) => `${taza}: todavía sin foto`,
      vacia: "Se fueron todas. Ya llegan nuevas.",
      vaciaTexto: "Escribinos y te avisamos cuando lleguen.",
      vaciaMensaje: "¡Hola! ¿Cuándo llegan tazas nuevas de Misty Mugs?",
    },
    cuidados: {
      etiqueta: "cuidados",
      titulo: ["Cómo cuidar", "tu taza"],
      bajada: "Tres gestos simples para que te acompañe muchos años.",
      gestos: [
        { titulo: "A mano y sin apuro", texto: "Lavala con esponja suave y detergente común. Nada de virulana." },
        { titulo: "Sin sustos de temperatura", texto: "Evitá los cambios bruscos: nada de pasarla del freezer al agua hirviendo." },
        { titulo: "Microondas y lavavajillas", texto: "Depende de cada taza. Preguntanos antes de usarlos." },
      ],
    },
    visita: {
      etiqueta: "dónde encontrarlas",
      frase: "Sorbos lentos, días suaves.",
      firma: "— la nube",
      texto: "Las tazas viven en la barra de Cabra Austral. Pasá a verlas o escribinos y te contamos de cada una.",
      comoLlegar: "Cómo llegar",
      whatsapp: "Escribinos por WhatsApp",
      mensaje: "¡Hola! Quería consultar por las tazas de Misty Mugs.",
      volver: "Volver a Cabra Austral",
    },
  },

  // Sur Mates: la matera de Cabra Austral (página /sur-mates y su lámina en el inicio)
  sur: {
    nombre: "Cabra Austral × Sur Mates",
    meta: {
      titulo: "Cabra Austral × Sur Mates · Mates y bombillas en Perito Moreno",
      descripcion:
        "Sur Mates, la matera de Cabra Austral: mates de calabaza y algarrobo, bombillas y accesorios. Los ves en la barra de 9 de Julio 1453, Perito Moreno, Santa Cruz.",
    },
    sello: "Sello de Sur Mates: un mate con bombilla y la frase «Mateando en el Sur»",
    teaser: {
      etiqueta: "nuestra matera",
      frase: ["Mateando", "en el Sur"],
      texto: "Sur Mates es la matera de Cabra Austral: mates, bombillas y accesorios para la ronda de todos los días.",
      entrar: "Entrar a Sur Mates",
    },
    portada: {
      etiqueta: "una matera de cabra austral",
      titulo: ["Mateando", "en el Sur"],
      rubro: "Mates, bombillas y accesorios",
      bajada: "Calabaza, algarrobo, cuero y alpaca. Los ves en la barra de Cabra Austral y te los llevás a casa.",
      verMates: "Ver los mates",
      whatsapp: "Escribinos",
    },
    mates: {
      etiqueta: "lo que hay en la matera · se actualiza sola",
      titulo: ["Los", "mates"],
      bajada: "Cuando un mate encuentra casa, desaparece de acá.",
      grupos: { mates: "Mates y accesorios", bombillas: "Bombillas" },
      consultar: "Consultar",
      consultarPor: (pieza: string) => ` por ${pieza} por WhatsApp`,
      mensaje: (pieza: string) => `¡Hola! Vi en la web «${pieza}» de Sur Mates. ¿Sigue disponible?`,
      foto: (pieza: string) => `${pieza}, de Sur Mates`,
      dibujo: (pieza: string) => `${pieza}: todavía sin foto`,
      vacia: "Se fueron todos. Ya llegan nuevos.",
      vaciaTexto: "Escribinos y te avisamos cuando lleguen.",
      vaciaMensaje: "¡Hola! ¿Cuándo llegan mates nuevos de Sur Mates?",
    },
    cuidados: {
      etiqueta: "cuidados",
      titulo: ["Cómo curar", "tu mate"],
      bajada: "Antes de la primera cebada, curalo. Los pasos dependen de qué está hecho.",
      curados: [
        {
          material: "Calabaza",
          pasos: [
            "Cargá yerba hasta ¾ del mate y sumá un poco de agua a temperatura de mate. Dejalo reposar 24\u00a0horas.",
            "Retirá la yerba y raspá el interior para sacar el hollejo de la calabaza.",
            "Repetí los pasos 1 y 2 durante 3\u00a0días.",
            "Enjuagalo hasta que no queden restos.",
          ],
        },
        {
          material: "Algarrobo",
          pasos: [
            "Untá bien todo el interior con manteca y dejalo reposar 6\u00a0horas.",
            "Cargá yerba hasta ¾ del mate y sumá agua a temperatura de mate. Dejalo reposar 12\u00a0horas.",
            "Retirá la yerba raspando bien las paredes y enjuagalo hasta quitar toda la grasa.",
            "Secá bien el interior.",
          ],
        },
      ],
      diario: {
        titulo: "Todos los días",
        gestos: ["No mojes el cuero.", "No lo llenes hasta el tope.", "Limpiá la virola con franela y Brilla Metal."],
      },
    },
    visita: {
      etiqueta: "dónde encontrarlos",
      titulo: ["Nos encontrás", "en Cabra Austral"],
      texto: "Los mates viven en la barra de Cabra Austral. Pasá a verlos o escribinos y te contamos de cada uno.",
      comoLlegar: "Cómo llegar",
      whatsapp: "Escribinos por WhatsApp",
      mensaje: "¡Hola! Quería consultar por los mates de Sur Mates.",
      instagram: "Sur Mates en Instagram",
      volver: "Volver a Cabra Austral",
    },
  },
};

export type Textos = typeof es;

const en: Textos = {
  saltar: "Skip to content",

  meta: {
    titulo: "Cabra Austral · Café, bakery and pastries in Perito Moreno, Patagonia",
    descripcion:
      "Café in Perito Moreno, Santa Cruz, Argentina. Medialunas, chipá, scones, cakes and alfajores baked on site, coffee, loose-leaf tea and mate. 9 de Julio 1453.",
    locale: "en_US",
    datosGoogle:
      "Café, bakery and pastry shop in Perito Moreno, Santa Cruz, Argentina. Medialunas, chipá, scones, cakes, alfajores, coffee and mate, all made on site.",
    cocina: ["Coffee", "Bakery", "Pastries"],
  },

  header: {
    navegacion: "Main",
    inicio: "Cabra Austral, back to top",
    menu: "Menu",
    archivo: "Mates & mugs",
    visitanos: "Visit us",
    tazas: "Mugs",
    mates: "Mates",
    otroIdioma: { codigo: "ES", nombre: "Ver esta página en castellano", lang: "es" },
  },

  hero: {
    rubro: "café · bakery · pastries",
    desde: (anio: number) => `since ${anio}`,
    hechoAca: (anio: number) => `all made here · since ${anio}`,
    lineas: [
      { texto: "Made", claro: false },
      { texto: "by hand", claro: false },
      { texto: "in Perito", claro: true },
      { texto: "Moreno", claro: true },
    ],
    bajada:
      "We bake everything on site: medialunas, chipá, scones, cakes and alfajores. Every coffee is made cup by cup.",
    verMenu: "See the menu",
    comoLlegar: "Get directions",
    alt: "Inside Cabra Austral: the counter and the brick arch",
    pie: "the room and the counter",
  },

  manifiesto: {
    etiqueta: "manifesto",
    lugar: "perito moreno, santa cruz",
    texto: [
      { texto: "At Cabra Austral " },
      { texto: "everything is made here", destacado: true },
      { texto: ": the medialuna dough, the chipá, the scones, the cakes and the alfajores. Coffee is made " },
      { texto: "cup by cup", destacado: true },
      { texto: ", mate is served " },
      { texto: "with no rush", destacado: true },
      { texto: ", and the wind can blow all it wants outside: " },
      { texto: "in here, the table is set", destacado: true },
      { texto: "." },
    ],
  },

  marquesina: ["Medialunas", "Chipá", "Scones", "Cakes", "Alfajores", "Coffee", "Mate"],

  galeria: {
    etiqueta: "straight from our kitchen",
    titulo: ["Freshly", "made"],
    anterior: "Previous photos",
    siguiente: "Next photos",
    lista: "Photos of what we make; swipe to see more",
  },

  menu: {
    etiqueta: "what's on the counter · updated live",
    titulo: ["The", "menu"],
    precios: "Prices are on display at the café, or ask us on",
    mensajePrecios: "Hi! Could you send me the menu prices?",
    fotos: "Photos of what we make",
    categorias: "Menu categories",
    opciones: (n: number) => (n === 1 ? "option" : "options"),
  },

  promos: {
    etiqueta: "new every week",
    titulo: ["Deals", "of the", "week"],
    alt: "A toastie and a café con leche served in the sun at Cabra Austral",
    pie: "toastie and café con leche, in the sun",
  },

  archivo: {
    etiqueta: "mates, bombillas, mugs and accessories",
    titulo: ["The", "archive"],
    bajada: "Everything we use behind the counter is also for sale.",
    tocar: "Tap each piece to see it from another angle.",
    filtrar: "Filter pieces",
    verOtra: (pieza: string) => `See another photo of ${pieza}`,
    deFrente: (pieza: string) => `${pieza}, front view`,
    enDetalle: (pieza: string) => `${pieza}, close-up`,
    numero: "No.",
    consultar: "Ask about it",
    consultarPor: (pieza: string) => `: ${pieza}, on WhatsApp`,
    mensaje: (numero: string, pieza: string) => `Hi! I'd like to ask about No. ${numero} · ${pieza}.`,
  },

  momentos: {
    etiqueta: "the café, the counter, the people",
    titulo: "Moments",
    anterior: "Previous moment",
    siguiente: "Next moment",
    lista: "Photos of moments at Cabra Austral; swipe to see more",
  },

  visitanos: {
    etiqueta: "visit us · come on in",
    titulo: ["Come", "say hi"],
    comoLlegar: "Get directions",
    whatsapp: "Message us on WhatsApp",
    altFachada: "The front of Cabra Austral on 9 de Julio street",
    mapa: "Map: how to get to Cabra Austral",
  },

  horarios: {
    semana: "Monday, Tuesday, Thursday and Friday",
    miercoles: "Wednesday",
    finde: "Saturday and Sunday",
    cerrado: "Closed",
    abierto: (cierra: string) => `Open now · closes at ${cierra}`,
    abreHoy: (abre: string) => `Closed · opens at ${abre}`,
    abreOtroDia: (dia: string, abre: string) => `Closed · opens ${dia} at ${abre}`,
    dias: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    hoy: "today",
  },

  footer: {
    donde: "where",
    cuando: "when",
    redes: "social",
    comoLlegar: "Get directions",
    arriba: "Back to top",
    rubro: (localidad: string) => `café, bakery and pastries made by hand in ${localidad}`,
  },

  whatsapp: "Hi Cabra Austral! I have a question.",

  misty: {
    nombre: "Cabra Austral × Misty Mugs",
    meta: {
      titulo: "Cabra Austral × Misty Mugs · Mugs in Perito Moreno",
      descripcion:
        "Misty Mugs, the mug corner at Cabra Austral: mugs for slow sips, picked one by one. Find them at the counter, 9 de Julio 1453, Perito Moreno, Patagonia.",
    },
    teaser: {
      etiqueta: "our little mug shop",
      frase: "A cloud in every mug",
      texto: "Misty Mugs is Cabra Austral's home for mugs: mugs for slow sips, picked one by one.",
      entrar: "Step inside",
    },
    portada: {
      etiqueta: "a little shop inside cabra austral",
      frase: "A cloud in every mug",
      bajada: "Mugs for slow sips, picked one by one. See them at the Cabra Austral counter and take one home.",
      verTazas: "See the mugs",
      whatsapp: "Message us",
    },
    tazas: {
      etiqueta: "what's on the shelf · updated live",
      titulo: ["The", "mugs"],
      bajada: "When a mug finds a home, it disappears from here.",
      consultar: "Ask about it",
      consultarPor: (taza: string) => `: ${taza}, on WhatsApp`,
      mensaje: (taza: string) => `Hi! I saw the "${taza}" mug from Misty Mugs on your website. Is it still available?`,
      foto: (taza: string) => `${taza}, from Misty Mugs`,
      dibujo: (taza: string) => `${taza}: no photo yet`,
      vacia: "All gone. New ones are on their way.",
      vaciaTexto: "Message us and we'll let you know when they arrive.",
      vaciaMensaje: "Hi! When are new Misty Mugs arriving?",
    },
    cuidados: {
      etiqueta: "care",
      titulo: ["How to care", "for your mug"],
      bajada: "Three simple habits so it stays with you for years.",
      gestos: [
        { titulo: "By hand, no rush", texto: "Wash it with a soft sponge and regular dish soap. No steel wool." },
        { titulo: "No temperature shocks", texto: "Avoid sudden changes: never straight from the freezer into boiling water." },
        { titulo: "Microwave and dishwasher", texto: "It depends on each mug. Ask us before using them." },
      ],
    },
    visita: {
      etiqueta: "where to find them",
      frase: "Slow sips, soft days.",
      firma: "— the cloud",
      texto: "The mugs live at the Cabra Austral counter. Come see them, or message us and we'll tell you about each one.",
      comoLlegar: "Get directions",
      whatsapp: "Message us on WhatsApp",
      mensaje: "Hi! I'd like to ask about the Misty Mugs.",
      volver: "Back to Cabra Austral",
    },
  },

  sur: {
    nombre: "Cabra Austral × Sur Mates",
    meta: {
      titulo: "Cabra Austral × Sur Mates · Mate gourds and bombillas in Perito Moreno",
      descripcion:
        "Sur Mates, the mate corner at Cabra Austral: gourd and carob wood mates, bombillas and accessories. Find them at the counter, 9 de Julio 1453, Perito Moreno, Patagonia.",
    },
    sello: "Sur Mates stamp: a mate with its bombilla and the words “Mateando en el Sur”",
    teaser: {
      etiqueta: "our mate corner",
      frase: ["Mateando", "en el Sur"],
      texto: "Sur Mates is Cabra Austral's mate corner: mates, bombillas and accessories for the everyday round.",
      entrar: "Visit Sur Mates",
    },
    portada: {
      etiqueta: "a mate corner by cabra austral",
      titulo: ["Mateando", "en el Sur"],
      rubro: "Mates, bombillas and accessories",
      bajada: "Gourd, carob wood, leather and alpaca silver. See them at the Cabra Austral counter and take one home.",
      verMates: "See the mates",
      whatsapp: "Message us",
    },
    mates: {
      etiqueta: "what's in the corner · updates itself",
      titulo: ["The", "mates"],
      bajada: "When a mate finds a home, it disappears from here.",
      grupos: { mates: "Mates and accessories", bombillas: "Bombillas" },
      consultar: "Ask about it",
      consultarPor: (pieza: string) => `: ${pieza}, on WhatsApp`,
      mensaje: (pieza: string) => `Hi! I saw "${pieza}" from Sur Mates on your website. Is it still available?`,
      foto: (pieza: string) => `${pieza}, from Sur Mates`,
      dibujo: (pieza: string) => `${pieza}: no photo yet`,
      vacia: "All gone. New ones are on the way.",
      vaciaTexto: "Message us and we'll let you know when they arrive.",
      vaciaMensaje: "Hi! When are new Sur Mates arriving?",
    },
    cuidados: {
      etiqueta: "care",
      titulo: ["How to cure", "your mate"],
      bajada: "Cure it before the first round. The steps depend on what it's made of.",
      curados: [
        {
          material: "Gourd",
          pasos: [
            "Fill the mate ¾ with yerba and add a little water at mate temperature (hot, not boiling). Let it rest for 24\u00a0hours.",
            "Remove the yerba and scrape the inside to take out the loose gourd skin.",
            "Repeat steps 1 and 2 for 3\u00a0days.",
            "Rinse it until nothing is left.",
          ],
        },
        {
          material: "Carob wood",
          pasos: [
            "Spread butter all over the inside and let it rest for 6\u00a0hours.",
            "Fill it ¾ with yerba and add water at mate temperature. Let it rest for 12\u00a0hours.",
            "Remove the yerba, scraping the walls well, and rinse until all the fat is gone.",
            "Dry the inside well.",
          ],
        },
      ],
      diario: {
        titulo: "Every day",
        gestos: ["Don't get the leather wet.", "Don't fill it to the brim.", "Clean the metal rim with a soft cloth and metal polish."],
      },
    },
    visita: {
      etiqueta: "where to find them",
      titulo: ["Find us", "at Cabra Austral"],
      texto: "The mates live at the Cabra Austral counter. Come see them, or message us and we'll tell you about each one.",
      comoLlegar: "Get directions",
      whatsapp: "Message us on WhatsApp",
      mensaje: "Hi! I'd like to ask about the Sur Mates mates.",
      instagram: "Sur Mates on Instagram",
      volver: "Back to Cabra Austral",
    },
  },
};

export const TEXTOS: Record<Idioma, Textos> = { es, en };
