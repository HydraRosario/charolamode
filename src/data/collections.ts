export interface DressPiece {
  id: string;
  name: string;
  code: string;
  silhouette: string;
  atelierHours: string;
  description: string;
  materials: string[];
  craftNotes: string;
  image: string;
  detailImage?: string;
}

export interface Collection {
  slug: string;
  number: string;
  name: string;
  subtitle: string;
  season: string;
  concept: string;
  heroImage: string;
  pieces: DressPiece[];
}

/**
 * WhatsApp del atelier (+54 9 3412 14-9334)
 */
export const WHATSAPP_NUMBER = "5493412149334";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const ATELIER_IMAGES = {
  heroMain:
    "/images/agata_01.jpg",
  heroDetail: "/images/atelier_drapeado.jpg",
  sewingStudio: "/images/proceso_encaje.jpg",
  patternDrafting: "/images/proceso_seda.jpg",
  atelierSalon: "/images/atelier_salon.jpg",
  atelierDrapeado: "/images/atelier_drapeado.jpg",
  conciergeAtelier: "/images/atelier_concierge.jpg",
  silkTexture:
    "/images/atelier_drapeado.jpg",
};

export const COLLECTIONS: Collection[] = [
  {
    slug: "galactica",
    number: "01",
    name: "Galáctica",
    subtitle: "Siluetas Escultóricas & Alta Costura Nocturna",
    season: "Colección de Autor",
    concept:
      "Inspirada en la geometría orbital y la luz sobre superficies metálicas. Cortes arquitectónicos que acompañan el movimiento natural del cuerpo con caída fluida y estructura interna invisible.",
    heroImage: "/images/galactica_01.jpg",
    pieces: [
      {
        id: "gal-01",
        name: "Nebula I",
        code: "CH-GAL-01",
        silhouette: "Escultórica Estructurada",
        atelierHours: "52h de taller",
        description:
          "Vestido largo de silueta arquitectónica con falda metálica estructurada y corsetería interior anatómica.",
        materials: [
          "Lurex plisado de alta densidad",
          "Forrería en seda natural",
          "Ballenas flexibles de alta costura",
        ],
        craftNotes: "Confección artesanal a medida en 3 pruebas de taller.",
        image:
          "/images/galactica_01.jpg",
        detailImage: ATELIER_IMAGES.conciergeAtelier,
      },
      {
        id: "gal-02",
        name: "Eclipse Nocturno",
        code: "CH-GAL-02",
        silhouette: "Drapeado Asimétrico",
        atelierHours: "40h de taller",
        description:
          "Pieza de gala con drapeado asimétrico en escote y caída envolvente hasta el suelo.",
        materials: ["Crepé de seda pesado", "Terminaciones cosidas a mano"],
        craftNotes: "Moldería exclusiva trazada sobre maniquí según medidas.",
        image:
          "/images/kaotica_01.jpg",
        detailImage: ATELIER_IMAGES.patternDrafting,
      },
      {
        id: "gal-03",
        name: "Órbita Líquida",
        code: "CH-GAL-03",
        silhouette: "Columna Fluida",
        atelierHours: "36h de taller",
        description:
          "Diseño de noche con espalda protagonista y juego de luces sobre satén líquido.",
        materials: ["Satén duchesse", "Cierre invisible oculto"],
        craftNotes: "Disponible para adaptación de largo y escote en atelier.",
        image:
          "/images/agata_02.jpg",
        detailImage: ATELIER_IMAGES.sewingStudio,
      },
    ],
  },
  {
    slug: "kaotica",
    number: "02",
    name: "Kaótica",
    subtitle: "Vanguardia Textil & Volumen Orgánico",
    season: "Colección de Autor",
    concept:
      "Una exploración del movimiento libre y el contraste entre la rigidez del patronaje clásico y la rebeldía de las capas superpuestas. Cada vestido celebra la asimetría irrepetible.",
    heroImage: "/images/kaotica_01.jpg",
    pieces: [
      {
        id: "kao-01",
        name: "Tormenta de Tul",
        code: "CH-KAO-01",
        silhouette: "Volumen Arquitectónico",
        atelierHours: "60h de taller",
        description:
          "Vestido de gran volumen con superposición de capas orgánicas y cintura entallada.",
        materials: [
          "Tul de seda multicapa",
          "Organza cristal",
          "Entretela de sastrería",
        ],
        craftNotes: "Más de 60 horas de armado y modelado directo sobre maniquí.",
        image:
          "/images/kaotica_01.jpg",
        detailImage: ATELIER_IMAGES.sewingStudio,
      },
      {
        id: "kao-02",
        name: "Vértigo Esmeralda",
        code: "CH-KAO-02",
        silhouette: "Corte Diagonal",
        atelierHours: "44h de taller",
        description:
          "Cortes diagonales que generan tensión visual y elongan la figura en cada paso.",
        materials: ["Gasa georgette", "Tafetán de seda tornasolado"],
        craftNotes: "Pieza numerada confeccionada bajo cita previa.",
        image: "/images/kaotica_02.jpg",
        detailImage: ATELIER_IMAGES.atelierDrapeado,
      },
      {
        id: "kao-03",
        name: "Fractura Textil",
        code: "CH-KAO-03",
        silhouette: "Escultural & Etérea",
        atelierHours: "48h de taller",
        description:
          "Estructura escultórica superior combinada con caída etérea en capas.",
        materials: ["Mikado de seda", "Crepé italiano"],
        craftNotes: "Ajuste anatómico personalizado en atelier.",
        image: "/images/atelier_drapeado.jpg",
        detailImage: ATELIER_IMAGES.conciergeAtelier,
      },
    ],
  },
  {
    slug: "agata",
    number: "03",
    name: "Ágata",
    subtitle: "Pureza Mineral & Seda Líquida",
    season: "Colección de Autor",
    concept:
      "Trazos limpios inspirados en las vetas naturales de la piedra ágata. Superficies satinadas, costuras francesas y caídas al bies que abrazan el cuerpo sin esfuerzo.",
    heroImage: "/images/agata_01.jpg",
    pieces: [
      {
        id: "aga-01",
        name: "Veta Rosa",
        code: "CH-AGA-01",
        silhouette: "Al Bies Clásico",
        atelierHours: "38h de taller",
        description:
          "Vestido largo cortado al bies con brillo satinado sutil y espalda descubierta.",
        materials: ["Charmeuse de seda pura", "Bies artesanal"],
        craftNotes: "Corte al bies calibrado para caída perfecta.",
        image: "/images/agata_02.jpg",
        detailImage: ATELIER_IMAGES.conciergeAtelier,
      },
      {
        id: "aga-02",
        name: "Cuarzo Marfil",
        code: "CH-AGA-02",
        silhouette: "Columna Drapeada",
        atelierHours: "42h de taller",
        description:
          "Línea depurada de alta costura con drapeado asimétrico y caída columnar.",
        materials: ["Crepé marocain", "Forrería respirable de seda"],
        craftNotes: "Confección íntegra en atelier con prueba de calce.",
        image: "/images/agata_01.jpg",
        detailImage: ATELIER_IMAGES.patternDrafting,
      },
      {
        id: "aga-03",
        name: "Obsidiana",
        code: "CH-AGA-03",
        silhouette: "Minimalismo Estructural",
        atelierHours: "46h de taller",
        description:
          "Vestido de gala minimalista pensado para brillar desde la pureza del corte.",
        materials: ["Satén pesado", "Terminaciones invisibles"],
        craftNotes: "Diseño adaptable a paleta de color en entrevista.",
        image: "/images/galactica_01.jpg",
        detailImage: ATELIER_IMAGES.atelierSalon,
      },
    ],
  },
];

export function getCollectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}


