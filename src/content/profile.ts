// Language-independent facts. Everything here is verifiable (resume, live sites, repositories).
export const profile = {
  name: "Kauã Moreira",
  fullName: "Kauã Moreira Cirino",
  initials: "KM",
  email: "kauacirinom@icloud.com",
  phoneDisplay: "(69) 98429-9960",
  whatsapp: "https://wa.me/5569984299960",
  linkedin: "https://www.linkedin.com/in/kauamoreira-dev",
  linkedinHandle: "/in/kauamoreira-dev",
  instagram: "https://www.instagram.com/kauamoreira.dev",
  instagramHandle: "@kauamoreira.dev",
  github: "https://github.com/kauamoreira-dev",
  githubHandle: "kauamoreira-dev",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kauamoreira.vercel.app",
};

export type Lang = "pt" | "en";

export const sectionIds = ["projects", "engineering", "ai", "lab", "about", "contact"] as const;
export type SectionId = (typeof sectionIds)[number];

type ProjectMeta = {
  id: "vagas" | "curriculo";
  logo: string;
  url: string;
  host: string;
  repo?: string;
  image: { src: string; width: number; height: number };
  stack: string[];
};

// Only technologies confirmed by the resume, the live sites or their deployments
export const projectMeta: ProjectMeta[] = [
  {
    id: "vagas",
    logo: "/logo-vagas-tapajos.png",
    url: "https://vagastapajos.com.br/",
    host: "vagastapajos.com.br",
    image: { src: "/vagas-tapajos.png", width: 772, height: 806 },
    stack: ["React", "Vite", "Supabase"],
  },
  {
    id: "curriculo",
    logo: "/logo-curriculo-tapajos.png",
    url: "https://curriculo-tapajos.vercel.app/",
    host: "curriculo-tapajos.vercel.app",
    repo: "https://github.com/kauamoreira-dev/vagas-curriculo",
    image: { src: "/curriculo-tapajos-preview.png", width: 820, height: 562 },
    stack: ["React", "TypeScript", "Vite", "React Router", "Vercel"],
  },
];

// LAB entries appear on the site only when this list is not empty.
// Add a real experiment here (no mock demos) to publish the section.
export type LabExperiment = {
  id: string;
  url?: string;
  repo?: string;
  stack: string[];
  pt: { title: string; text: string };
  en: { title: string; text: string };
};

export const labExperiments: LabExperiment[] = [];
