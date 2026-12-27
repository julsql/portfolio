import type { Castle, Project } from "../types";

/**
 * The production projects, curated from JulSql's "🧨 In production"
 * starred list. Projects with a `group` live inside a castle (see CASTLES
 * and scenes.ts); the rest are standalone landmarks on the overworld.
 */
export const PROJECTS: Project[] = [
  // ── Web realm ──────────────────────────────────────────────────────────
  {
    id: "codexio",
    name: "Codexio",
    category: "web",
    icon: "📚",
    tech: ["Django", "Python", "Hexagonal", "Docker"],
    liveUrl: "https://codexio.julsql.fr",
    repoUrl: "https://github.com/julsql/codexio",
  },
  {
    id: "rimbot",
    name: "Rimbot",
    category: "web",
    icon: "🪶",
    tech: ["Flask", "React", "PostgreSQL", "Docker", "CI/CD"],
    liveUrl: "https://rimbot.julsql.fr",
    repoUrl: "https://github.com/julsql/rimbot",
  },
  {
    id: "speciarium",
    name: "Speciarium",
    category: "web",
    icon: "🦋",
    tech: ["Django 6", "PostgreSQL", "Channels", "Redis", "GBIF"],
    liveUrl: "https://speciarium.julsql.fr",
    repoUrl: "https://github.com/julsql/speciarium",
  },
  {
    id: "lilianastrade",
    name: "Liliana's Trade",
    category: "web",
    icon: "🃏",
    tech: ["Symfony", "PHP", "Doctrine", "Docker"],
    liveUrl: "https://lilianastrade.julsql.fr",
    repoUrl: "https://github.com/julsql/lilianastrade",
  },

  {
    id: "mesure-du-temps",
    name: "La mesure du temps",
    category: "web",
    icon: "⏳",
    tech: ["HTML", "CSS", "nginx"],
    liveUrl: "https://mesure-du-temps.julsql.fr",
    repoUrl: "https://github.com/julsql/mesure-du-temps",
  },

  // ── Apps realm ───────────────────────────────────────────────────────────
  {
    id: "jimi",
    name: "JIMI",
    category: "app",
    icon: "🤖",
    tech: ["Spring Boot 4", "React Native", "Expo", "MariaDB", "LLM"],
    repoUrl: "https://github.com/julsql/jimi",
    links: [
      { kind: "live", labelKey: "api", url: "https://jimi-api.julsql.fr/swagger-ui/index.html#/" },
      { kind: "demo", labelKey: "app", url: "https://jimi.julsql.fr" },
      {
        kind: "store",
        labelKey: "appstore",
        url: "https://apps.apple.com/app/jimi-the-chatbot/id6764839053",
      },
      {
        kind: "store",
        labelKey: "playstore",
        url: "https://play.google.com/store/apps/details?id=fr.tsp.jimithechatbot",
      },
      { kind: "code", labelKey: "code", url: "https://github.com/julsql/jimi" },
    ],
  },

  {
    id: "flowpedia",
    name: "Flowpedia",
    category: "app",
    icon: "🌊",
    tech: ["React Native", "Expo", "NestJS", "TypeScript"],
    liveUrl: "https://flowpedia.julsql.fr",
    repoUrl: "https://github.com/julsql/flowpedia",
  },

  // ── Tools realm ──────────────────────────────────────────────────────────
  {
    id: "exif-tools",
    name: "Exif Tools",
    category: "tool",
    icon: "🗺️",
    tech: ["Python", "PyInstaller", "Desktop"],
    repoUrl: "https://github.com/julsql/exif-tools",
    links: [
      {
        kind: "store",
        labelKey: "download",
        url: "https://github.com/julsql/exif-tools/releases/latest",
      },
      { kind: "code", labelKey: "code", url: "https://github.com/julsql/exif-tools" },
    ],
  },

  {
    id: "disk-inventory",
    name: "Disk Inventory",
    category: "tool",
    icon: "💾",
    tech: ["Swift", "SwiftUI", "C#", "WPF", "SQLite"],
    repoUrl: "https://github.com/julsql/disk-inventory",
    links: [
      {
        kind: "store",
        labelKey: "download",
        url: "https://github.com/julsql/disk-inventory/releases/latest",
      },
      { kind: "code", labelKey: "code", url: "https://github.com/julsql/disk-inventory" },
    ],
  },

  // ── TheCode castle (entered from the overworld) ──────────────────────────
  {
    id: "thecode-website",
    name: "TheCode Web",
    category: "web",
    icon: "🔐",
    tech: ["Vue", "TypeScript", "SHA-256"],
    group: "thecode",
    liveUrl: "https://thecode.julsql.fr",
    repoUrl: "https://github.com/julsql/thecode/tree/main/apps/website",
  },
  {
    id: "thecode-extension",
    name: "TheCode Extension",
    category: "app",
    icon: "🧩",
    tech: ["JavaScript", "WebExtension", "Chrome", "Firefox"],
    group: "thecode",
    repoUrl: "https://github.com/julsql/thecode/tree/main/apps/extension",
  },
  {
    id: "thecode-apple",
    name: "TheCode Apple",
    category: "app",
    icon: "🍏",
    tech: ["Swift", "iOS", "macOS", "Safari Extension"],
    group: "thecode",
    repoUrl: "https://github.com/julsql/thecode/tree/main/apps/apple",
    links: [
      {
        kind: "store",
        labelKey: "appstore",
        url: "https://apps.apple.com/app/thecode-password-manager/id6753169043",
      },
      {
        kind: "code",
        labelKey: "code",
        url: "https://github.com/julsql/thecode/tree/main/apps/apple",
      },
    ],
  },
  {
    id: "thecode-android",
    name: "TheCode Android",
    category: "app",
    icon: "📱",
    tech: ["Java", "Material 3", "Autofill"],
    group: "thecode",
    repoUrl: "https://github.com/julsql/thecode/tree/main/apps/android",
    links: [
      {
        kind: "store",
        labelKey: "playstore",
        url: "https://play.google.com/store/apps/details?id=fr.juliette.thecode&hl=fr",
      },
      {
        kind: "code",
        labelKey: "code",
        url: "https://github.com/julsql/thecode/tree/main/apps/android",
      },
    ],
  },
  {
    id: "thecode-cli",
    name: "TheCode CLI",
    category: "tool",
    icon: "⌨️",
    tech: ["Python", "CLI", "MIT"],
    group: "thecode",
    repoUrl: "https://github.com/julsql/thecode/tree/main/apps/cli",
  },
];

export const CASTLES: Castle[] = [
  {
    id: "thecode",
    name: "TheCode",
    icon: "🏰",
    memberIds: [
      "thecode-website",
      "thecode-extension",
      "thecode-apple",
      "thecode-android",
      "thecode-cli",
    ],
  },
];

/**
 * Public julsql.fr website of each project that has one. Rendered as plain `<a href>` links so
 * search engines can follow them (mirrored in the `<noscript>` block of index.html).
 */
export const SITE_LINKS: { name: string; url: string }[] = PROJECTS.flatMap((p) => {
  const url = p.liveUrl ?? p.links?.find((l) => l.kind === "demo")?.url;
  return url ? [{ name: p.name, url }] : [];
});

export const projectById = (id: string): Project | undefined => PROJECTS.find((p) => p.id === id);

export const castleById = (id: string): Castle | undefined => CASTLES.find((c) => c.id === id);
