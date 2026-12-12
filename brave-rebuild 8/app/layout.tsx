import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "BRAVE TOWN | Roleplay Community",
  description: "الموسوعة الرسمية لقوانين واختصارات BRAVE TOWN",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
