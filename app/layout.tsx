import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CentralPay — Sistema de Gestión Centralizada de Facturas y Pagos",
  description:
    "Presentación del proyecto académico CentralPay: base de datos en Microsoft Access con 6 tablas, 35 consultas, 9 formularios y 10 informes. Introducción a los Sistemas de Gestión de Bases de Datos — 2026.",
  authors: [
    { name: "Santiago Martínez" },
    { name: "Lucas Sosa" },
    { name: "Sophia Monte Domecq" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
