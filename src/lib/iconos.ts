import {
  Megaphone,
  ShieldCheck,
  Store,
  Siren,
  Radio,
  Users,
  Landmark,
  Bus,
  Lamp,
  Trees,
  HeartHandshake,
  Sparkles,
} from '@lucide/astro';

/** Íconos por nombre, para el contenido editable en JSON. */
export const iconos = {
  megaphone: Megaphone,
  'shield-check': ShieldCheck,
  store: Store,
  siren: Siren,
  radio: Radio,
  users: Users,
  landmark: Landmark,
  bus: Bus,
  lamp: Lamp,
  trees: Trees,
  'heart-handshake': HeartHandshake,
} as const;

export const icono = (nombre: string) => iconos[nombre as keyof typeof iconos] ?? Sparkles;
