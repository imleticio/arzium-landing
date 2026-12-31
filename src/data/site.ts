import type { ImageMetadata } from "astro";

/* Capturas de los proyectos: work/<nombre>-d1.jpg (computadora) y -m1.jpg (celular). */
const files = import.meta.glob<ImageMetadata>("../assets/work/*-[dm][0-9].jpg", { eager: true, import: "default" });
const pick = (start: string) => Object.keys(files).filter((f) => f.includes(`/${start}`)).sort().map((f) => files[f]!);
const shots = (name: string) => ({ desktop: pick(`${name}-d`), phone: pick(`${name}-m`) });

export const contact = {
  email: "arzium.dev@gmail.com",
  /** A quién le llegan los botones de WhatsApp sueltos (Servicios, Night, Veylo): Leonel. */
  wa: "5493875043021",
  /** Los que se pueden elegir en Contacto, en orden. */
  phones: [
    { name: "Joel", label: "387 845-4460", wa: "5493878454460" },
    { name: "Leonel", label: "387 504-3021", wa: "5493875043021" },
    { name: "David", label: "387 583-7400", wa: "5493875837400" },
  ],
} as const;

export interface Person {
  name: string;
  does: string;
  portfolio: string;
  github: string;
  linkedin: string;
}

/** Quiénes somos. "Ver portafolio" lleva a `portfolio`; mientras esté vacío, a GitHub. Lo que esté vacío no se muestra. */
export const team: Person[] = [
  {
    name: "Joel",
    portfolio: "",
    github: "https://github.com/senkuch4n",
    linkedin: "https://www.linkedin.com/in/joel-serrudo-463731234/",
    does: "Sistemas web completos e IA que corre en tu propia computadora.",
  },
  {
    name: "Leonel",
    portfolio: "",
    github: "https://github.com/imleticio",
    linkedin: "https://linkedin.com/in/mauricio-martinez-7a96b7254",
    does: "Aplicaciones nativas y herramientas para trabajar con IA.",
  },
  {
    name: "David",
    portfolio: "",
    github: "https://github.com/davidelcastillo",
    linkedin: "https://www.linkedin.com/in/davidelcastillo/",
    does: "Sistemas de gestión y pantallas que se actualizan en vivo.",
  },
];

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

/* Las capas de un sistema, de arriba hacia abajo. Cuentan el recorrido de un solo turno.
   Cada herramienta lleva nombre, archivo del logo (src/assets/tech, de Simple Icons) y color. */
export const stack = [
  { name: "Lo que se ve.", text: "Sofía elige las 11:30 desde el celular.", tools: [["React", "react", "#61dafb"], ["Next.js", "nextdotjs", "#fff"], ["Astro", "astro", "#ff5d01"], ["Tailwind", "tailwindcss", "#06b6d4"], ["Figma", "figma", "#f24e1e"]] },
  { name: "Lo que decide.", text: "El sistema revisa que esté libre y lo reserva con tus reglas.", tools: [["TypeScript", "typescript", "#3b8fe0"], ["Node.js", "nodedotjs", "#5fa04e"], ["Go", "go", "#00add8"], ["Rust", "rust", "#dea584"]] },
  { name: "Lo que recuerda.", text: "El turno queda guardado, ordenado y fácil de encontrar.", tools: [["PostgreSQL", "postgresql", "#6d8ff5"], ["Supabase", "supabase", "#3fcf8e"]] },
  { name: "Lo que sostiene todo.", text: "Corre en la nube, así lo abrís desde cualquier lugar.", tools: [["Vercel", "vercel", "#fff"], ["Netlify", "netlify", "#00c7b7"], ["Git", "git", "#f05032"]] },
];
