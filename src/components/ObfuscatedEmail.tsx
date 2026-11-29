'use client';

import { useSyncExternalStore, type ReactNode } from 'react';

const noop = () => () => {};

/**
 * Keeps an address out of the server HTML so scrapers that don't run JS can't
 * harvest it. Until mount it shows "user [at] domain" with no mailto link.
 */
export default function ObfuscatedEmail({
  user,
  domain,
  className,
  icon,
}: {
  user: string;
  domain: string;
  className?: string;
  icon?: ReactNode;
}) {
  // false in the server HTML, true once hydrated in the browser.
  const ready = useSyncExternalStore(noop, () => true, () => false);

  if (!ready) {
    return <span className={className}>{icon}{user} [at] {domain}</span>;
  }
  const address = `${user}@${domain}`;
  return <a href={`mailto:${address}`} className={className}>{icon}{address}</a>;
}
