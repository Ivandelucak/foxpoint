import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FoxPoint | Sistema POS para comercios",
  description:
    "FoxPoint es un sistema POS en preparación para comercios: ventas, stock, caja diaria, productos y administración desde una plataforma simple.",
  metadataBase: new URL("https://foxpoint.com.ar"),
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "FoxPoint | Próximamente",
    description: "Sistema de gestión para comercios. Próximamente disponible.",
    url: "https://foxpoint.com.ar",
    siteName: "FoxPoint",
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
