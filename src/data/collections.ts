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
  story: string;
  techniques: string[];
  sketch: "column" | "volume" | "drape" | "tailored";
  color: string;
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

export const WHATSAPP_NUMBER = "5493412149334";
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const ATELIER_IMAGES = {
  heroMain: "/images/agata_01.jpg",
  heroDetail: "/images/atelier_drapeado.jpg",
  sewingStudio: "/images/proceso_encaje.jpg",
  patternDrafting: "/images/proceso_seda.jpg",
  atelierSalon: "/images/atelier_salon.jpg",
  atelierDrapeado: "/images/atelier_drapeado.jpg",
  conciergeAtelier: "/images/atelier_concierge.jpg",
  silkTexture: "/images/atelier_drapeado.jpg",
};

type Sketch = DressPiece["sketch"];
type Reference = [string, string, string, Sketch, string, string, string[], string[]];

function pieces(prefix: string, items: Reference[]): DressPiece[] {
  return items.map(([name, image, silhouette, sketch, color, story, techniques, materials], index) => {
    const number = String(index + 1).padStart(2, "0");
    return {
      id: `${prefix.toLowerCase()}-${number}`,
      name, image, silhouette, sketch, color, story, techniques, materials,
      code: `CH-${prefix}-${number}`,
      atelierHours: "Confección a medida",
      description: `Estudio de silueta ${silhouette.toLowerCase()} para la colección, con atención al movimiento y a la construcción del vestido.`,
      craftNotes: "Pruebas de calce y terminaciones manuales.",
    };
  });
}
const ref = (id: number) => `/images/referencias/${id}.jpg`;

export const COLLECTIONS: Collection[] = [
  {
    slug: "galactica", number: "01", name: "Galáctica", season: "Colección de autor",
    subtitle: "Geometría, brillo y siluetas nocturnas",
    concept: "Una exploración de la luz sobre superficies oscuras, con líneas precisas y detalles que evocan órbitas.",
    heroImage: "/images/galactica_01.jpg",
    pieces: pieces("GAL", [
      ["Nebula", "/images/galactica_01.jpg", "Escultórica", "tailored", "#34313c", "Una silueta imaginada a partir de la luz que recorre una estructura metálica.", ["Corsetería interna", "Plisado", "Montaje de piezas"], ["Lurex", "Seda"]],
      ["Eclipse", ref(5197764), "Volumen nocturno", "volume", "#292238", "El contraste entre un cuerpo oscuro y una falda amplia inspira este estudio de noche.", ["Entretelado", "Fruncido", "Dobladillo manual"], ["Organza", "Crepé"]],
      ["Órbita", ref(28609630), "Columna brillante", "column", "#907454", "Los reflejos cálidos sobre una superficie brillante sugieren una línea vertical continua.", ["Bordado aplicado", "Corte al hilo"], ["Tul bordado", "Forrería"]],
      ["Zenit", ref(1655842), "Línea asimétrica", "drape", "#353139", "El diseño parte de un escote diagonal que conduce la mirada hacia el movimiento de la falda.", ["Drapeado", "Costura invisible"], ["Crepé", "Tul"]],
      ["Prisma", ref(30743669), "Hombros estructurados", "tailored", "#30292c", "Una geometría de planos y hombros pronunciados articula el volumen superior.", ["Moldería estructurada", "Entretelado"], ["Mikado", "Crepé"]],
      ["Solsticio", ref(34421445), "Columna bordada", "column", "#702b3d", "La luz dorada sobre un tono profundo guía el ritmo de los detalles.", ["Bordado a mano", "Corte al hilo"], ["Tul", "Seda"]],
    ]),
  },
  {
    slug: "kaotica", number: "02", name: "Kaótica", season: "Colección de autor",
    subtitle: "Volumen, asimetría y movimiento",
    concept: "Capas, diagonales y formas orgánicas se encuentran en una colección de volúmenes expresivos.",
    heroImage: "/images/kaotica_01.jpg",
    pieces: pieces("KAO", [
      ["Tormenta", "/images/kaotica_01.jpg", "Volumen orgánico", "volume", "#592d42", "Un volumen en expansión da origen a una falda construida en capas.", ["Modelado sobre maniquí", "Superposición"], ["Tul", "Organza"]],
      ["Vértigo", "/images/kaotica_02.jpg", "Corte diagonal", "drape", "#315548", "Una diagonal marca el punto de partida para una silueta de tensión orgánica.", ["Corte diagonal", "Drapeado"], ["Tafetán", "Gasa"]],
      ["Fulgor", ref(15215490), "Volumen en movimiento", "volume", "#ad2674", "El color intenso y la amplitud del movimiento definen este estudio de volumen.", ["Fruncido", "Montaje de capas"], ["Tul", "Organza"]],
      ["Carmesí", ref(35096455), "Falda escultórica", "volume", "#a6384c", "Los pliegues amplios nacen de una búsqueda de contraste entre cuerpo y falda.", ["Plisado", "Moldería de volumen"], ["Mikado", "Seda"]],
      ["Pulso", ref(33928337), "Drapeado fluido", "drape", "#b52e33", "Una línea continua acompaña el gesto del cuerpo y se abre hacia el bajo.", ["Drapeado al bies", "Costura invisible"], ["Satén", "Crepé"]],
      ["Aura", ref(40529853), "Capas etéreas", "drape", "#d2c5b6", "Las capas ligeras se superponen como un marco alrededor de la silueta.", ["Superposición", "Dobladillo fino"], ["Gasa", "Organza"]],
    ]),
  },
  {
    slug: "agata", number: "03", name: "Ágata", season: "Colección de autor",
    subtitle: "Sedas, líneas puras y tonos minerales",
    concept: "Una colección de superficies suaves y líneas depuradas inspirada en las vetas de la piedra ágata.",
    heroImage: "/images/agata_01.jpg",
    pieces: pieces("AGA", [
      ["Cuarzo", "/images/agata_01.jpg", "Columna drapeada", "drape", "#d8c5a7", "La caída suave de una veta mineral inspira los pliegues que recorren el cuerpo.", ["Drapeado al bies", "Costura francesa"], ["Seda", "Crepé"]],
      ["Veta Rosa", "/images/agata_02.jpg", "Línea al bies", "column", "#c5998a", "Un brillo rosado y una espalda abierta dan forma a una línea de continuidad.", ["Corte al bies", "Terminación manual"], ["Charmeuse", "Seda"]],
      ["Nácar", ref(37728714), "Columna satinada", "column", "#d6c5ae", "La luminosidad de una superficie nacarada guía la elección de una caída limpia.", ["Corte al bies", "Costura francesa"], ["Satén", "Forrería"]],
      ["Alba", ref(31974729), "Escote limpio", "tailored", "#dfcdb4", "Un escote de líneas simples deja que la textura y la luz definan el conjunto.", ["Moldería de cuerpo", "Acabado invisible"], ["Crepé", "Seda"]],
      ["Ámbar", ref(36751538), "Drapeado cálido", "drape", "#ba8753", "Los tonos cálidos del ámbar inspiran un drapeado envolvente y ligero.", ["Drapeado", "Corte al bies"], ["Gasa", "Satén"]],
      ["Perla", ref(34846758), "Caída fluida", "column", "#913c44", "Un estudio de caída y abertura lateral pensado para acompañar el paso.", ["Corte al bies", "Dobladillo manual"], ["Satén", "Forrería"]],
    ]),
  },
];

export function getCollectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find(collection => collection.slug === slug);
}
