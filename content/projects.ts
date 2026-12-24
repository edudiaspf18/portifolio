export type ProjectId = 'laco' | 'caminu' | 'winner' | 'unidas' | 'unidas-admin' | 'inutre' | 'alianca' | 'zelo' | 'selo';
export type ProjectTag = 'seo' | 'ga4' | 'whatsapp' | 'cookies' | 'ai' | 'a11y' | 'pix' | 'whitelabel' | 'ecommerce' | 'lgpd' | 'admin' | 'multitenant' | 'wallet';
export type ProjectKind = 'landing' | 'site' | 'product' | 'academic';
export type ProjectDelivery = 'days7' | 'weeks2' | 'ongoing' | 'maintenance' | 'prototype';
export type ProjectStatus = 'delivered' | 'building';

export interface Project {
  id: ProjectId;
  number: string;
  name: string;
  url: string | null;
  stack: readonly string[];
  tags: readonly ProjectTag[];
  kind: ProjectKind;
  status: ProjectStatus;
  // Prazo de entrega informado pelo Eduardo; null quando não há prazo a mostrar.
  delivery: ProjectDelivery | null;
  hasImage: boolean;
}

const php = ['HTML', 'CSS', 'JavaScript', 'PHP'] as const;
const web = ['Next.js', 'React', 'TypeScript', 'Tailwind'] as const;

export const projects: readonly Project[] = [
  { id: 'winner', number: '01', name: 'Winner Tech', url: 'https://winnertecnologia.com.br', stack: [...web], tags: ['seo', 'whatsapp'], kind: 'site', status: 'delivered', delivery: 'days7', hasImage: true },
  { id: 'inutre', number: '02', name: 'Inutre', url: 'https://inutre.com', stack: ['PHP', 'WordPress', 'WooCommerce'], tags: ['ecommerce', 'whatsapp', 'lgpd'], kind: 'site', status: 'delivered', delivery: 'maintenance', hasImage: true },
  { id: 'alianca', number: '03', name: 'Aliança Móveis', url: 'https://alianca.winnertecnologia.com.br', stack: [...web], tags: ['whatsapp', 'seo'], kind: 'site', status: 'delivered', delivery: null, hasImage: true },
  { id: 'unidas', number: '04', name: 'Unidas Express', url: 'https://unidasexpress.com.br', stack: [...php], tags: ['whatsapp', 'lgpd'], kind: 'site', status: 'delivered', delivery: null, hasImage: true },
  { id: 'unidas-admin', number: '05', name: 'Unidas Express · Painel', url: null, stack: [...php], tags: ['admin'], kind: 'product', status: 'delivered', delivery: null, hasImage: true },
  { id: 'zelo', number: '06', name: 'Zelo', url: null, stack: ['Laravel', 'React', 'TypeScript', 'PostgreSQL', 'React Native'], tags: ['multitenant'], kind: 'product', status: 'building', delivery: 'ongoing', hasImage: true },
  { id: 'selo', number: '07', name: 'Selo', url: null, stack: ['Figma'], tags: ['wallet'], kind: 'product', status: 'building', delivery: 'prototype', hasImage: true },
  { id: 'laco', number: '08', name: 'Laço', url: null, stack: ['Next.js', 'React Native', 'Expo', 'Fastify', 'Prisma', 'PostgreSQL'], tags: ['pix', 'whitelabel'], kind: 'product', status: 'building', delivery: 'ongoing', hasImage: true },
  { id: 'caminu', number: '09', name: 'Caminu', url: null, stack: ['React Native', 'TypeScript', 'IA'], tags: ['ai', 'a11y'], kind: 'academic', status: 'building', delivery: 'ongoing', hasImage: true },
];
