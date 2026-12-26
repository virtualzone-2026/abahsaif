import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource/amiri/400.css";
import "@fontsource/amiri/700.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "Abah Saif - Menggali Ilmu, Membuka Cahaya", template: "%s | Abah Saif" },
  metadataBase: new URL("https://abahsaif.web.id"),
  description: "Wadah edukasi dan literasi Islam yang menyajikan konten murni, menyejukkan, dan mencerahkan.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" >
      <body 
        className="antialiased" 
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          minHeight: '100vh',
          fontFamily: 'var(--font-inter), sans-serif' // Font default adalah latin
        }}
      >
        <Header />
        
        <div style={{ flex: 1 }}>
          {children}
        </div>

        <Footer />
      </body>
    </html>
  );
}