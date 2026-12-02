import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/barlow-condensed/latin-900.css";
import "@fontsource/space-mono/latin-400.css";
import "./style.css";

export const viewport: Viewport = { themeColor: "#F5F1E8" };

export const metadata: Metadata = {
  title: "RUA 85 — Drop 01 / Território",
  description: "Streetwear independente inspirado nas ruas de Fortaleza. Conheça o primeiro drop e o editorial da RUA 85.",
  other: { "page-type": "product", "site-kind": "other" },
  openGraph: { title: "RUA 85 — Território", description: "Vista sua identidade. O resto é uniforme.", locale: "pt_BR", type: "website" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR" data-type="product"><body>{children}</body></html>;
}