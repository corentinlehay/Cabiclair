import type { ComponentProps, ElementType, ReactNode } from 'react';
import { Link } from 'wouter';
import { clsx as cn } from 'clsx';

/* Boutons */
type BtnTone = 'lueur' | 'ink' | 'ghost';
type BtnSize = 'sm' | 'md';
interface BtnStyle { tone?: BtnTone; size?: BtnSize; className?: string }
const btnClass = ({ tone = 'lueur', size = 'md', className }: BtnStyle) =>
  cn('st-btn', `st-btn--${tone}`, `st-btn--${size}`, className);

export function StudioButtonLink({ href, tone, size, className, children, ...rest }:
  BtnStyle & { href: string; children: ReactNode } & Omit<ComponentProps<'a'>, 'href' | 'className'>) {
  const cls = btnClass({ tone, size, className });
  if (href.startsWith('#') || /^(https?:|mailto:|tel:)/.test(href)) {
    return <a href={href} className={cls} {...rest}>{children}</a>;
  }
  return <Link href={href} className={cls} {...rest}>{children}</Link>;
}

export function StudioButton({ tone, size, className, type = 'button', ...rest }: BtnStyle & Omit<ComponentProps<'button'>, 'className'>) {
  return <button type={type} className={btnClass({ tone, size, className })} {...rest} />;
}

/* Lien éditorial */
export function StudioLink({ href, className, children, ...rest }:
  { href: string; className?: string; children: ReactNode } & Omit<ComponentProps<'a'>, 'href' | 'className'>) {
  return <Link href={href} className={cn('st-link', className)} {...rest}>{children}</Link>;
}

/* Surface */
type SurfaceTone = 'ink' | 'anthracite' | 'ivory';
export function Surface({ as, tone = 'ivory', className, children, ...rest }:
  { as?: ElementType; tone?: SurfaceTone; className?: string; children: ReactNode } & Record<string, unknown>) {
  const Tag = (as ?? 'div') as ElementType;
  return <Tag className={cn('st-surface', `st-surface--${tone}`, className)} {...rest}>{children}</Tag>;
}

/* Libellé éditorial */
export function EditorialLabel({ children, className, as }:
  { children: ReactNode; className?: string; as?: ElementType }) {
  const Tag = (as ?? 'p') as ElementType;
  return (
    <Tag className={cn('st-label', className)}>
      <span>{children}</span>
    </Tag>
  );
}

/* Filet */
export function Divider({ accent, dark, className }: { accent?: boolean; dark?: boolean; className?: string }) {
  return <hr aria-hidden className={cn('st-divider', accent && 'st-divider--accent', dark && 'st-divider--dark', className)} />;
}

/* Grille */
export function StudioGrid({ cols = 12, className, children, as }:
  { cols?: 1 | 12; className?: string; children: ReactNode; as?: ElementType }) {
  const Tag = (as ?? 'div') as ElementType;
  return <Tag className={cn('st-grid', cols === 12 && 'st-grid--12', className)}>{children}</Tag>;
}
