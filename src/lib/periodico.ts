import {
  Users,
  ShieldCheck,
  Bus,
  Leaf,
  Trophy,
  MessageSquareQuote,
  HeartPulse,
  Stethoscope,
  PawPrint,
} from '@lucide/astro';

/** Secciones aprobadas del Periódico Ciudad Salitre (sin «Comercio»). */
export const secciones = [
  { slug: 'comunidad', nombre: 'Comunidad', Icono: Users },
  { slug: 'seguridad', nombre: 'Seguridad', Icono: ShieldCheck },
  { slug: 'movilidad', nombre: 'Movilidad', Icono: Bus },
  { slug: 'medio-ambiente', nombre: 'Medio ambiente', Icono: Leaf },
  { slug: 'cultura-y-deporte', nombre: 'Cultura y deporte', Icono: Trophy },
  { slug: 'opinion', nombre: 'Opinión', Icono: MessageSquareQuote },
  { slug: 'adulto-mayor', nombre: 'Adulto mayor', Icono: HeartPulse },
  { slug: 'salud', nombre: 'Salud', Icono: Stethoscope },
  { slug: 'mascotas', nombre: 'Mascotas', Icono: PawPrint },
] as const;

export const seccion = (slug: SlugSeccion) => secciones.find((s) => s.slug === slug)!;

export * from './periodico-datos';
import type { SlugSeccion } from './periodico-datos';

