import type { Locale } from './locales';

// English is the reference. Every other locale must have exactly these keys: a missing or extra key fails
// `astro check` (and so the gate), which enforces hard rule 5 "all four languages ship together".
// IT/PT/ES are machine-drafted by the lead — review before launch (HANDOVER).
const en = {
  'site.title': 'Alexandre — Portfolio',
  'site.description': 'Software projects by Alexandre. Site under construction.',
  'skip.toContent': 'Skip to content',
  'nav.language': 'Language',
  'home.heading': 'Portfolio under construction',
  'home.body': 'Projects, experience and contact details are coming soon.',
  'notFound.title': 'Page not found',
  'notFound.body': 'This page does not exist. Go to the home page:',
};

type Dict = Record<keyof typeof en, string>;

export const ui: Record<Locale, Dict> = {
  en,
  it: {
    'site.title': 'Alexandre — Portfolio',
    'site.description': 'Progetti software di Alexandre. Sito in costruzione.',
    'skip.toContent': 'Vai al contenuto',
    'nav.language': 'Lingua',
    'home.heading': 'Portfolio in costruzione',
    'home.body': 'Progetti, esperienza e contatti arriveranno a breve.',
    'notFound.title': 'Pagina non trovata',
    'notFound.body': 'Questa pagina non esiste. Vai alla home:',
  },
  pt: {
    'site.title': 'Alexandre — Portfólio',
    'site.description': 'Projetos de software de Alexandre. Site em construção.',
    'skip.toContent': 'Pular para o conteúdo',
    'nav.language': 'Idioma',
    'home.heading': 'Portfólio em construção',
    'home.body': 'Projetos, experiência e contatos chegam em breve.',
    'notFound.title': 'Página não encontrada',
    'notFound.body': 'Esta página não existe. Vá para a página inicial:',
  },
  es: {
    'site.title': 'Alexandre — Portafolio',
    'site.description': 'Proyectos de software de Alexandre. Sitio en construcción.',
    'skip.toContent': 'Saltar al contenido',
    'nav.language': 'Idioma',
    'home.heading': 'Portafolio en construcción',
    'home.body': 'Proyectos, experiencia y contacto muy pronto.',
    'notFound.title': 'Página no encontrada',
    'notFound.body': 'Esta página no existe. Ve a la página de inicio:',
  },
};

export function t(locale: Locale) {
  return (key: keyof Dict): string => ui[locale][key];
}
