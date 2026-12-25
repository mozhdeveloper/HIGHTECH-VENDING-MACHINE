// The machine design a visitor has attached to their quote request, shared between
// the design tool and the contact form. It lasts until they send it or leave the site.
import { useSyncExternalStore } from "react";

export type QuoteDesign = { picture: string; summary: string };

let current: QuoteDesign | null = null;
const listeners = new Set<() => void>();

export function setQuoteDesign(design: QuoteDesign | null) {
  current = design;
  listeners.forEach((tell) => tell());
}

const subscribe = (tell: () => void) => {
  listeners.add(tell);
  return () => void listeners.delete(tell);
};

export const useQuoteDesign = () => useSyncExternalStore(subscribe, () => current, () => null);
