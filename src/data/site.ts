import type { ImageMetadata } from "astro";

/* Capturas de los proyectos: work/<nombre>-d1.jpg (computadora) y -m1.jpg (celular). */
const files = import.meta.glob<ImageMetadata>("../assets/work/*-[dm][0-9].jpg", { eager: true, import: "default" });
const pick = (start: string) => Object.keys(files).filter((f) => f.includes(`/${start}`)).sort().map((f) => files[f]!);
const shots = (name: string) => ({ desktop: pick(`${name}-d`), phone: pick(`${name}-m`) });

export const contact = {
  email: "arzium.dev@gmail.com",
  phones: [
    { label: "387 504-3021", wa: "5493875043021" },
    { label: "387 845-4460", wa: "5493878454460" },
  ],
} as const;

/** Agenda de Cal.com: `link` es lo que va después de cal.com/ (usuario/evento). */
export const cal = {
  link: "arzium-events/30min",
  namespace: "arzium",
  /** Resumen del evento que se muestra en Contacto. */
  summary: "30 minutos por Google Meet",
} as const;
export const calUrl = `https://cal.com/${cal.link}`;

export const nav = [
  { href: "#nosotros", label: "Nosotros" },
  { href: "#trabajos", label: "Trabajos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#contacto", label: "Contacto" },
] as const;

export interface Project {
  name: string;
  url: string;
  category: "Sistema" | "Landing page";
  year: number;
  /** Una línea: qué hace el proyecto. */
  summary: string;
  /** Color del resplandor detrás del proyecto. */
  glow: string;
  /** Recorrido del sitio: pantallas de computadora y de celular, en orden. */
  desktop: ImageMetadata[];
  phone: ImageMetadata[];
}

export const projects: Project[] = [
  {
    name: "Federico & Asociados",
    url: "https://estudiojuridicofederico.netlify.app",
    category: "Landing page",
    year: 2026,
    summary: "Estudio jurídico y pericial: áreas de práctica, reseñas y formulario de consulta.",
    glow: "196 146 64",
    ...shots("federico"),
  },
  {
    name: "TechMap",
    url: "https://techmap.com.ar",
    category: "Landing page",
    year: 2026,
    summary: "Sitio de seguridad electrónica con catálogo de servicios, contacto directo y SEO local.",
    glow: "46 120 255",
    ...shots("techmap"),
  },
  {
    name: "Factum",
    url: "https://factum.arzium.com.ar",
    category: "Sistema",
    year: 2026,
    summary: "Captura y preserva evidencia digital de dispositivos móviles, con acceso propio para cada agente.",
    glow: "101 190 60",
    ...shots("factum"),
  },
  {
    name: "Numa",
    url: "https://numa.arzium.online",
    category: "Sistema",
    year: 2026,
    summary: "Atiende el WhatsApp del consultorio de nutrición, agenda turnos, cobra señas y guarda cada ficha.",
    glow: "36 184 120",
    ...shots("numa"),
  },
];

export interface Service {
  name: string;
  description: string;
  bullets: string[];
}

export const services: Service[] = [
  {
    name: "Sistemas",
    description: "Software a medida que reemplaza planillas, papeles y procesos manuales por una herramienta pensada para tu operación.",
    bullets: ["Paneles de gestión y back-office", "Usuarios, roles y permisos", "Integraciones y APIs", "Soporte y evolución continua"],
  },
  {
    name: "Landing pages",
    description: "Sitios rápidos y prolijos que explican lo que hacés en segundos y llevan a la persona correcta a escribirte.",
    bullets: ["Diseño a medida, sin plantillas", "Optimizadas para celular", "SEO y analítica desde el día uno", "Formularios y WhatsApp integrados"],
  },
  {
    name: "Capacitaciones",
    description: "Formación práctica para equipos que quieren adoptar herramientas nuevas sin perder tiempo ni miedo.",
    bullets: ["Uso de los sistemas que entregamos", "Herramientas digitales e IA", "Programación desde cero", "Modalidad presencial u online"],
  },
];

export const stack = [
  "Astro", "React", "Next.js", "TypeScript", "Node.js", "PostgreSQL",
  "Supabase", "Tailwind CSS", "Vercel", "Netlify", "Figma", "Git",
];
