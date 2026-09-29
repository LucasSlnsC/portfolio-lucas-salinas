import type { Metadata } from "next";
import { MouseGlow } from "./mouse-glow";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lucas Salinas Cancino | Desarrollador Full Stack",
  description:
    "Portfolio de Lucas Salinas Cancino, desarrollador Full Stack.",
  authors: [{ name: "Lucas Salinas Cancino" }],
  openGraph: {
    title: "Lucas Salinas Cancino | Desarrollador Full Stack",
    description:
      "Aplicaciones web, APIs y automatizacion.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <MouseGlow />
        {children}
      </body>
    </html>
  );
}
