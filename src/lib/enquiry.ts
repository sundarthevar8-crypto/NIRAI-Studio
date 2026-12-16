import { useSyncExternalStore } from 'react';
import type { PackageId } from '../data/site';

/* Tiny shared store for the package chosen in Pricing, read by the
   enquiry form. No context provider needed; works across sections. */
let selected: PackageId | '' = '';
let version = 0;
const listeners = new Set<() => void>();

export function selectPackage(id: PackageId) {
  selected = id;
  version++;
  listeners.forEach((l) => l());
}

/** Returns [packageId, version] — version changes on every selection, even of the same package. */
export function useSelectedPackage(): [PackageId | '', number] {
  const v = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => version,
  );
  return [selected, v];
}

/** Scroll to the contact section (works whether or not #contact is already the hash). */
export function goToContact() {
  if (location.hash === '#contact') document.getElementById('contact')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  else location.hash = '#contact';
}

/** ₹3,999 · ₹1,999.50 — paise shown only when present. */
export function inr(n: number) {
  const whole = Number.isInteger(n);
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 }).format(n);
}
