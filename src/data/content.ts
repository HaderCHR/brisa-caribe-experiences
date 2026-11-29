/**
 * TEXTOS E IMÁGENES DE LA PÁGINA
 * ------------------------------------------------------------
 * Todo el texto visible de la landing vive aquí; los componentes solo lo maquetan.
 * Para adaptar la web a otro negocio basta con cambiar estos textos y las fotos.
 *
 * Fotos: Unsplash (licencia gratuita de Unsplash), usadas como ilustración del concepto.
 * Astro descarga cada URL al compilar y genera versiones AVIF y WebP en varios tamaños,
 * que se sirven desde el propio sitio. Para usar fotos propias, ver el README.
 */

export interface Photo {
  src: string;
  alt: string;
  author: string;
  profile: string;
  page: string;
}

const unsplash = (path: string, id: string, author: string, handle: string, alt: string): Photo => ({
  src: `https://images.unsplash.com/photo-${path}?w=2400&q=80&fm=jpg`,
  alt,
  author,
  profile: `https://unsplash.com/@${handle}`,
  page: `https://unsplash.com/photos/${id}`,
});

export const photos = {
  hero: unsplash('1701314562838-a565a7ad8b01', 'MEaoA3TfOkU', 'Esteban Ponce', 'eponce300',
    'Barcos fondeados sobre un banco de arena de agua turquesa, vistos desde el aire junto a una costa de palmeras.'),
  mar: unsplash('1741276886844-3383817b3810', '31Ig3DBPRWI', 'Meg von Haartman', 'traveleroohlala',
    'Catamarán y veleros fondeados en una bahía de agua turquesa bajo un cielo despejado.'),
  tierra: unsplash('1778439799255-6b7382a454ce', 'eOfk1w7IJm8', 'Kseniia Zapiatkina', 'zapiatkina',
    'Cocos apilados bajo un puesto callejero de limas, frente a una pared rosada.'),
  aguaDulce: unsplash('1638884080826-fa3b59a6c5d6', 'xl6G8HLFXHA', 'Emely Marchena', 'emelymarchena',
    'Pequeña cascada que cae en una poza azul entre paredes de roca cubiertas de vegetación.'),
  traslados: unsplash('1592713290284-76db384c082a', 'Mu7XEHC8Tts', 'Doug Bagg', 'dougbagg_',
    'Avenida bordeada de palmeras vista desde el interior de un coche.'),
  brisa: unsplash('1653130254517-88aa6e6fb285', '59-Q81NyH_Y', 'Ardian Lumi', 'ardianlumi',
    'Palmeras inclinadas por el viento sobre una playa de arena blanca.'),
  proceso: unsplash('1697302611781-5166533305da', 'uwIqm8Pe2to', 'Asael Peña', 'asaelamaury',
    'Costa vista desde el aire, con un arrecife de agua clara y un palmar que llega hasta el mar.'),
  bahia: unsplash('1635450695849-bde4bea19b5f', '9DAalxJGXww', 'Rodrigo Castro', 'rodrigocastro_o',
    'Bahía de agua clara rodeada de palmeras, vista desde lo alto.'),
  coco: unsplash('1722699624449-03f0671bc402', 'h5VTQ8h-vMk', 'Jeffrey Valenzuela', 'jeffreyvalenz',
    'Mano que sostiene un coco verde abierto frente a una cascada.'),
  chiringuito: unsplash('1741276889317-8d8957b74ae6', '_gCl8wCBdu4', 'Meg von Haartman', 'traveleroohlala',
    'Barca azul varada en la arena frente a un chiringuito con techo de palma.'),
  barcas: unsplash('1639558883191-7e8133c4497c', 'gI1hJQVA2dw', 'Conny Schneider', 'choys_',
    'Palmera inclinada sobre barcas varadas en la arena, con el mar al fondo.'),
  amanecer: unsplash('1504897264915-7a1d030ccd00', 'v2WBFSBeOew', 'Joe deSousa', 'mustangjoe',
    'Silueta de una persona en la orilla con el cielo encendido y una palmera recortada.'),
  calma: unsplash('1749220447923-b4976f73c79e', '-PRBf9BtRBw', 'Alfredo Abreu vasquez', 'alfreenraw',
    'Playa tranquila de agua transparente y arena clara bajo un cielo suave.'),
  atardecer: unsplash('1697302608127-9ae4920dae05', '88JPG9jp7D0', 'Asael Peña', 'asaelamaury',
    'Costa vista desde el aire con luz dorada, olas suaves y un palmar junto a la arena.'),
} satisfies Record<string, Photo>;

/** Autores en orden de aparición, sin repetir (línea de créditos del pie). */
export const photoCredits = [...new Set(Object.values(photos).map((p) => p.author))];

export const nav = [
  { label: 'Experiencias', href: '#experiencias' },
  { label: 'Filosofía', href: '#filosofia' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Momentos', href: '#momentos' },
  { label: 'Preguntas', href: '#preguntas' },
];

export const navCta = { label: 'Consultar', href: '#contacto' };

export const hero = {
  eyebrow: 'Punta Cana · Bávaro · Costa este dominicana',
  /** Cada elemento es una línea del titular; la última se compone en cursiva. */
  title: ['Excursiones privadas', 'en Punta Cana,', 'sin prisa.'],
  lead: 'Salidas al mar, rutas tierra adentro y traslados privados por la costa este, pensados para quien prefiere un día bien hecho a un día lleno.',
  primary: { label: 'Planificar mi día', href: '#contacto' },
  secondary: { label: 'Ver experiencias', href: '#experiencias' },
  demoNote: 'Concepto demostrativo · Marca y servicios ilustrativos',
  photo: photos.hero,
};

export const experiences = {
  kicker: 'Experiencias',
  title: 'Cuatro rumbos para un día en la costa este',
  intro:
    'Cada salida se arma alrededor de quienes viajan: su ritmo, su compañía y lo que quieren ver. Estas son las cuatro líneas de la casa.',
  cta: 'Consultar',
  items: [
    {
      id: 'mar',
      name: 'Mar adentro',
      summary: 'Catamarán, snorkel y bancos de arena de agua baja y transparente, con tiempo para no hacer nada.',
      photo: photos.mar,
    },
    {
      id: 'tierra',
      name: 'Tierra adentro',
      summary: 'Pueblos, sabores de la zona y oficios del este, a paso tranquilo y con conversación.',
      photo: photos.tierra,
    },
    {
      id: 'agua-dulce',
      name: 'Agua dulce',
      summary: 'Ríos, cascadas y senderos a la sombra para cuando el cuerpo pide fresco.',
      photo: photos.aguaDulce,
    },
    {
      id: 'traslados',
      name: 'Traslados privados',
      summary: 'Del aeropuerto al hotel o de una playa a otra, con el mismo cuidado que una excursión.',
      photo: photos.traslados,
    },
  ],
};

export const philosophy = {
  kicker: 'Filosofía',
  title: 'Un buen día no se mide en paradas',
  /** Párrafo grande: sus palabras se iluminan al desplazarse por la sección. */
  statement:
    'Se mide en el rato en que nadie mira el reloj: el agua a la cintura, la sombra de una palma, una conversación que se alarga sin que nadie la apure.',
  principles: [
    { title: 'Privado por defecto', text: 'Tu grupo, tu horario y tu ritmo. La salida no se comparte con desconocidos.' },
    { title: 'Menos paradas, mejor elegidas', text: 'Una playa bien escogida vale más que cinco vistas de pasada.' },
    { title: 'El lugar primero', text: 'Respeto por el mar, los arrecifes y la gente que vive aquí todo el año.' },
  ],
  photo: photos.brisa,
};

export const process = {
  kicker: 'Cómo funciona',
  title: 'De la idea a la salida, en tres pasos',
  intro: 'Una conversación, una propuesta clara y un día organizado a la medida de quien viaja.',
  steps: [
    {
      title: 'Cuéntanos tu idea',
      text: 'Fechas aproximadas, cuántas personas viajan y qué les gustaría hacer: mar, tierra o un poco de todo.',
    },
    {
      title: 'Elige con calma',
      text: 'Recibes una propuesta clara, con lo que incluye y lo que no, para decidir sin presión.',
    },
    {
      title: 'Disfruta el día',
      text: 'Con los detalles confirmados, se coordinan contigo el punto de encuentro y los horarios.',
    },
  ],
  photo: photos.proceso,
};

export const moments = {
  kicker: 'Momentos',
  title: 'La costa este, cuando se apaga el motor',
  photos: [photos.bahia, photos.coco, photos.chiringuito, photos.barcas, photos.amanecer, photos.calma],
};

export const faq = {
  kicker: 'Preguntas',
  title: 'Preguntas frecuentes',
  intro: 'Si tu duda no está aquí, escríbela en la consulta y se responde en la conversación.',
  cta: 'Ir a la consulta',
  items: [
    {
      q: '¿Brisa Caribe Experiences es una empresa real?',
      a: 'No. Es una marca conceptual creada para mostrar el diseño de una web turística. Las experiencias, los textos y las imágenes son ilustrativos y no constituyen una oferta comercial.',
    },
    {
      q: '¿Se puede adaptar una experiencia?',
      a: 'Sí. La idea es partir de lo que le interesa a cada grupo —ritmo, compañía, tipo de paisaje— y ajustar la propuesta a partir de la consulta.',
    },
    {
      q: '¿Qué incluye cada salida?',
      a: 'Depende de la propuesta. Lo que está incluido y lo que no se detalla por escrito antes de confirmar, para que no haya sorpresas.',
    },
    {
      q: '¿Cómo se reserva?',
      a: 'Todo empieza con una consulta. La disponibilidad, el precio y la forma de pago se confirman de manera individual para cada salida.',
    },
    {
      q: '¿Qué pasa si cambia el tiempo?',
      a: 'En el mar, el tiempo manda. Lo que ocurre ante un cambio de clima se explica antes de reservar, junto con el resto de los detalles.',
    },
    {
      q: '¿Hay opciones para familias?',
      a: 'Las salidas pueden pensarse para parejas, familias o grupos de amigos. Si viajan niños o personas mayores, conviene mencionarlo en la consulta.',
    },
  ],
};

export const contactCopy = {
  kicker: 'Contacto',
  title: 'Cuéntanos cómo imaginas tu día',
  intro:
    'Escribe lo esencial y deja el resto para la conversación. Con los canales del negocio configurados, tu consulta se abre lista en WhatsApp o en tu correo.',
  channelsTitle: 'Canales del negocio',
  pending: 'Pendiente de configurar',
  form: {
    name: 'Nombre',
    interests: '¿Qué les interesa?',
    people: 'Personas',
    dates: 'Fechas aproximadas',
    datesHint: 'Ej.: segunda semana de marzo',
    message: 'Algo más que debamos saber',
    optional: '(opcional)',
    submit: 'Preparar mi consulta',
    demoNote:
      'Demostración: este formulario no envía mensajes ni guarda datos. Al pulsar el botón verás cómo quedaría tu consulta.',
    resultTitle: 'Así quedaría tu consulta',
    resultDemo:
      'No se ha enviado nada. Cuando el negocio configure su WhatsApp o su correo, este botón abrirá la conversación con este texto listo.',
    resultSent: 'Se abrió la conversación con tu consulta lista: revísala y envíala desde WhatsApp o tu correo.',
    errors: {
      name: 'Escribe tu nombre para saber cómo dirigirnos a ti.',
      people: 'Indica cuántas personas viajan (entre 1 y 99).',
    },
  },
};

export const footerCopy = {
  tagline: 'Experiencias privadas, excursiones y traslados en la costa este dominicana.',
  navTitle: 'Navegación',
  contactTitle: 'Contacto',
  disclaimer:
    'Brisa Caribe Experiences es una marca ficticia creada como demostración de diseño web. Los servicios, textos y datos son ilustrativos.',
  backToTop: 'Volver arriba',
};
