import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Providers } from "./providers";
import { ConditionalLayout } from "@/components/ConditionalLayout";
import "./globals.css";

export const metadata: Metadata = {
  title: "Somsuite Technology",
  description: "Empowering businesses through innovative technology solutions",
  icons: {
    icon: [{ url: "/fave-icon.jpg", type: "image/jpeg" }],
    apple: [{ url: "/fave-icon.jpg", type: "image/jpeg" }],
    shortcut: "/fave-icon.jpg",
  },
};

const themeInitScript = `
(function () {
  try {
    var t = localStorage.getItem('moral-tech-theme');
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(t === 'light' ? 'light' : 'dark');
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${GeistSans.variable} ${GeistSans.className} antialiased`}
        suppressHydrationWarning
      >
        <Providers>
          <ConditionalLayout>{children}</ConditionalLayout>
        </Providers>
      </body>
    </html>
  );
}
