export const asset = (file: string): string => `${import.meta.env.BASE_URL}${file}`;

export function getRouterBase(): string {
  const base = import.meta.env.BASE_URL || '/';
  return base === '/' ? '' : base.replace(/\/+$/, '');
}
