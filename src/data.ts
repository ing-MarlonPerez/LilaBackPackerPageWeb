import { Route, Testimonial, EquipmentItem } from './types';

export const INITIAL_ROUTES: Route[] = [
  {
    id: 'quilotoa-cotopaxi',
    title: 'Cotopaxi & Quilotoa',
    image: '/img/route-1.jpeg',
    originalPrice: 125,
    price: 85,
    difficulty: 'Media',
    duration: '3 días',
    badge: 'Popular',
    badgeColorClass: 'bg-primary-fixed text-on-primary-fixed',
    description: 'La introducción perfecta a los Andes ecuatorianos. Recorreremos la espectacular cresta del cráter del volcán Quilotoa, pasaremos por poblados indígenas y acamparemos en las faldas del majestuoso Cotopaxi.',
    itinerary: [
      { day: 1, title: 'Cráter de Quilotoa y descenso a la laguna', description: 'Caminata alrededor del borde del cráter disfrutando de sus aguas de color turquesa cambiante. Descenso opcional e integración en hostal mochilero local.' },
      { day: 2, title: 'Travesía por el Cañón del Río Toachi', description: 'Senderismo cruzando puentes colgantes artesanales y senderos andinos de herradura hasta el pueblo de Chugchilán.' },
      { day: 3, title: 'Parque Nacional Cotopaxi y Refugio José Rivas', description: 'Llegada al parque a bordo de camionetas comunitarias fletadas. Caminata hacia el refugio a 4,860 metros y charla sobre glaciares.' }
    ],
    tips: [
      'Toma el bus comunitario desde el terminal de Latacunga (solo cuesta $2.50 USD) en lugar de un costoso taxi privado.',
      'Aclimatarse bien en Quito o Latacunga antes de intentar la caminata al Refugio José Rivas.',
      'Lleva dinero en efectivo ($1, $5 y $10 USD) ya que los pequeños hostales comunitarios y puestos de comida de montaña no aceptan tarjetas.'
    ],
    equipmentNeeded: ['Mochila cómoda de 40L', 'Botas de caminata impermeables', 'Chaqueta rompevientos abrigada', 'Pastillas de cloro para purificar agua']
  },
  {
    id: 'chimborazo-andes',
    title: 'Expedición Chimborazo',
    image: '/img/route-2.jpeg',
    originalPrice: 180,
    price: 135,
    difficulty: 'Difícil',
    duration: '5 días',
    badge: 'Épico',
    badgeColorClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    description: 'Camina a los pies del volcán Chimborazo, el punto más cercano al sol desde el centro de la Tierra. Una ruta de altura andina real rodeada de vicuñas, glaciares imponentes y páramos místicos.',
    itinerary: [
      { day: 1, title: 'Llegada a Riobamba y aclimatación en San Juan', description: 'Punto de encuentro y revisión de mochilas. Caminata ligera de aclimatación por las colinas andinas y pernocta en cabaña rústica.' },
      { day: 2, title: 'Reserva Faunística Chimborazo', description: 'Inicio de la caminata costeando el volcán. Avistamiento de manadas de vicuñas andinas silvestres y campamento de altura.' },
      { day: 3, title: 'Ascenso al Templo Machay y Refugio Carrel', description: 'Ascendemos hacia la cueva mística del Templo Machay y avanzamos por el arenal hasta el refugio de montaña.' },
      { day: 4, title: 'Caminata hasta las agujas de Whymper', description: 'Superación técnica opcional para alcanzar los 5,000m de altura, disfrutando de vistas panorámicas incomparables del callejón interandino.' },
      { day: 5, title: 'Retorno andino y sopa de quinoa comunitaria', description: 'Descenso en transporte colectivo local y comida comunitaria de celebración en un mercado campesino local.' }
    ],
    tips: [
      'Alquila equipos pesados de montaña directos con Lila en Riobamba para no cargar de más en el avión.',
      'Sigue siempre las huellas de las vicuñas, conocen las fuentes de agua más puras del páramo.',
      'No compres tours de $500 USD de agencias internacionales; la logística compartida de Lila cuesta una fracción y apoya directamente a porteadores indígenas.'
    ],
    equipmentNeeded: ['Saco de dormir para temperaturas bajo cero', 'Gafas de sol con protección UV alta (factor 4)', 'Guantes térmicos y gorro de lana', 'Linterna frontal con baterías adicionales']
  },
  {
    id: 'patagonia-paine',
    title: 'W-Trek Torres del Paine',
    image: '/img/route-3.jpeg',
    originalPrice: 350,
    price: 240,
    difficulty: 'Difícil',
    duration: '7 días',
    badge: 'Low Cost',
    badgeColorClass: 'bg-secondary-fixed text-on-secondary-fixed-variant',
    description: 'El santo grial de la Patagonia meridional. Torres de granito majestuosas, lagos de color turquesa lechoso y vientos salvajes. Diseñado con pernocta low-cost usando campings gratuitos autorizados y víveres compartidos.',
    itinerary: [
      { day: 1, title: 'Puerto Natales y cruce en catamarán', description: 'Encuentro en el pueblo de pescadores para clasificar la comida grupal y tomar el autobús regular hacia el Lago Pehoé.' },
      { day: 2, title: 'Caminata al imponente Glaciar Grey', description: 'Sendero ondulante flanqueado por inmensas paredes de hielo azul que flotan sobre el lago glaciar.' },
      { day: 3, title: 'Valle del Francés y anfiteatro de roca', description: 'Caminata exigente metiéndose en el corazón del macizo, rodeados de bosques nativos de lengas y picos de granito.' },
      { day: 4, title: 'Sendero hacia el Campamento Central', description: 'Camino suave paralelo al hermoso Lago Nordenskjöld con vistas de los famosos Cuernos del Paine.' },
      { day: 5, title: 'Ascenso al Mirador de las Torres al amanecer', description: 'La subida mítica e inolvidable por la morrena glaciar para ver teñirse de rosa las tres gigantes de granito.' },
      { day: 6, title: 'Descenso al sector costero y descanso', description: 'Relajamiento junto al río Paine y fogata compartida en zona de camping autorizada.' },
      { day: 7, title: 'Retorno en autobús regular y asado comunitario', description: 'Completamos el círculo del W-trek, regresando a Puerto Natales para compartir un asado tradicional mochilero.' }
    ],
    tips: [
      'Reserva las parcelas de camping de CONAF (gratuitas) con 6 meses de anticipación para evitar pagar los refugios privados de $120 USD la noche.',
      'Abastécete de arroz, fideos de cocción rápida y atún en los supermercados grandes de Punta Arenas o Puerto Natales, adentro del parque nacional un chocolate cuesta hasta cinco veces más.',
      'Lleva tu propia cocinilla/hornillo de gas pequeña para usar las áreas de cocina comunitarias autorizadas.'
    ],
    equipmentNeeded: ['Chaqueta técnica de 3 capas impermeable (Gore-Tex)', 'Cubremochilas impermeable de alta calidad', 'Bastones de trekking telescópicos', 'Zapatillas de trekking con suela adherente (Vibram)']
  },
  {
    id: 'el-cajas',
    title: 'Parque Nacional El Cajas',
    image: '/img/route-4.jpeg',
    originalPrice: 80,
    price: 45,
    difficulty: 'Fácil',
    duration: '2 días',
    badge: 'Popular',
    badgeColorClass: 'bg-primary-fixed text-on-primary-fixed',
    description: 'Un paraíso de lagunas altoandinas a solo 40 minutos de Cuenca. Bosques de papel, aguas cristalinas y senderos bien demarcados ideales para principiantes.',
    itinerary: [
      { day: 1, title: 'Sendero Toreadora y Lagunas Unidas', description: 'Inicio desde el centro de interpretación. Recorrido por lagunas gemelas y bosque primario de papel.' },
      { day: 2, title: 'Circuito de Lagunas y Avistamiento', description: 'Caminata circular pasando por miradores estratégicos de aves altoandinas y retorno en bus local.' }
    ],
    tips: [
      'Toma el bus #24 desde el centro de Cuenca ($0.35 USD) en lugar de tours de $40 USD.',
      'Lleva impermeable incluso en días soleados. El clima del Cajas cambia en minutos.'
    ],
    equipmentNeeded: ['Chaqueta impermeable ligera', 'Botas de senderismo', 'Cantimplora 1L', 'Protector solar']
  },
  {
    id: 'banos-aventura',
    title: 'Baños de Agua Santa Extremo',
    image: '/img/route-5.jpeg',
    originalPrice: 95,
    price: 60,
    difficulty: 'Media',
    duration: '3 días',
    badge: 'Low Cost',
    badgeColorClass: 'bg-secondary-fixed text-on-secondary-fixed-variant',
    description: 'La capital de la aventura ecuatoriana. Rafting en el Pastaza, ciclismo de montaña en la Ruta de las Cascadas y canopy sobre el cañón del río.',
    itinerary: [
      { day: 1, title: 'Llegada y ciclismo Ruta de las Cascadas', description: 'Alquiler de bicicletas compartidas. Descenso de 18km pasando por 7 cascadas.' },
      { day: 2, title: 'Rafting en el Río Pastaza', description: 'Rafting clase III con guías locales certificados y equipo incluido.' },
      { day: 3, title: 'Casa del Árbol y canopy', description: 'Visita al famoso columpio del fin del mundo y canopy sobre el cañón.' }
    ],
    tips: [
      'Alquila bicicletas grupales con Lila para obtener descuento de volumen en la Ruta de las Cascadas.',
      'Negocia el rafting directo con las operadoras del malecón, no con revendedores de los hoteles.'
    ],
    equipmentNeeded: ['Zapatillas deportivas que puedan mojarse', 'Ropa de cambio', 'Protector solar', 'Toalla de microfibra']
  },
  {
    id: 'mindo-bosque',
    title: 'Mindo Bosque Nublado',
    image: '/img/route-6.jpeg',
    originalPrice: 70,
    price: 40,
    difficulty: 'Fácil',
    duration: '2 días',
    badge: 'Popular',
    badgeColorClass: 'bg-primary-fixed text-on-primary-fixed',
    description: 'El corazón de la biodiversidad del Chocó Andino. Avistamiento de aves exóticas, mariposas multicolores y cascadas escondidas en el bosque nublado.',
    itinerary: [
      { day: 1, title: 'Mariposario y avistamiento de aves', description: 'Caminata guiada por experto local en aves. Visita al mariposario más grande del país.' },
      { day: 2, title: 'Circuito de Cascadas y tubulares', description: 'Recorrido por las 7 cascadas con opción de tubing en el río cristalino.' }
    ],
    tips: [
      'Toma el bus cooperativo desde la Terminal Norte de Quito ($2.50 USD). No contrates transfers de $60 USD.',
      'Lleva binoculares aunque sea baratos. Los tucanes y gallos de la peña son abundantes.'
    ],
    equipmentNeeded: ['Binoculares', 'Botas de caucho', 'Repelente natural', 'Cantimplora']
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'mateo',
    name: 'Mateo S.',
    role: 'Mochilero de Quito, Ecuador',
    avatar: '/img/route-4.jpeg',
    quote: '"Hacer el Quilotoa Loop y llegar al Cotopaxi con Lila me ahorró cientos de dólares. Viajamos en camionetas locales, comimos en mercados andinos exquisitos y la compañía fue inmejorable."',
    rating: 5
  },
  {
    id: 'valentina',
    name: 'Valentina R.',
    role: 'Coordinadora de Rutas en Bariloche',
    avatar: '/img/route-6.jpeg',
    quote: '"Llegar a la Patagonia suele ser inalcanzable por las tarifas turísticas desmedidas. El modelo Lila de campings gratuitos compartidos y cocina grupal hace que la montaña vuelva a pertenecer a los senderistas reales."',
    rating: 5
  }
];

export const OUTDOOR_EQUIPMENT_ITEMS: EquipmentItem[] = [
  {
    id: 'carpa-4s',
    name: 'Carpa Técnica Alta Montaña Doite (3-4 Personas)',
    description: 'Especialmente resistente para ráfagas de viento patagónicas o frío andino.',
    image: '/img/equipment-1.jpeg',
    pricePerDay: 8,
    category: 'Refugio'
  },
  {
    id: 'saco-subzero',
    name: 'Saco de Dormir -10°C Pluma de Ganso',
    description: 'Ligero y extremadamente compactable, ideal para el campamento base del Chimborazo.',
    image: '/img/equipment-2.jpeg',
    pricePerDay: 5,
    category: 'Descanso'
  },
  {
    id: 'hornillo-gas',
    name: 'Set de Hornillo de Gas & Ollas Ultraligero',
    description: 'Cocina portátil rápida de alto rendimiento para derretir nieve o cocinar raciones.',
    image: '/img/equipment-1.jpeg',
    pricePerDay: 2,
    category: 'Cocina'
  },
  {
    id: 'mochila-65l',
    name: 'Mochila de Expedición 65L Premium Deuter',
    description: 'Distribución inteligente del peso de carga con cobertor impermeable integrado.',
    image: '/img/equipment-2.jpeg',
    pricePerDay: 4,
    category: 'Transporte'
  }
];
