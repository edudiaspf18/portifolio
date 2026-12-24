export type StatId = 'years' | 'projects' | 'languages';

export interface Stat {
  id: StatId;
  value: number;
  suffix: string;
}

export const stats: readonly Stat[] = [
  { id: 'years', value: 5, suffix: '+' },
  { id: 'projects', value: 5, suffix: '' },
  { id: 'languages', value: 2, suffix: '' },
];
