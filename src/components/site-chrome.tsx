"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { routes } from "@/content/site";

/** Masque l'en-tête et le pied de page sur `/scan`, page autonome des QR codes. */
export function SiteChrome({ children }: { children: ReactNode }) {
  return usePathname() === routes.scan ? null : children;
}
