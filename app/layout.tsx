import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DARK TERRITORY — АВТОМОБИЛЬНАЯ МАСТЕРСКАЯ",
  description:
    "Антигравийная защита, полировка, защитные покрытия, ремонт стёкол и кузовные работы в Шелехове.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
