import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Providers } from "./providers";
import { ConditionalLayout } from "@/components/ConditionalLayout";
import { SiteContentProvider } from "@/components/SiteContentProvider";
import { fetchAllSiteContent } from "@/lib/site-content";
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
    var t = localStorage.getItem('somsuite-theme');
    var dark =
      t === 'dark' ||
      (t === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(dark ? 'dark' : 'light');
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
  } catch (e) {
    document.documentElement.classList.add('light');
    document.documentElement.style.colorScheme = 'light';
  }
})();
`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteContent = await fetchAllSiteContent();

  return (
    <html lang="en" className="light" style={{ colorScheme: "light" }} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${GeistSans.variable} ${GeistSans.className} antialiased`}
        suppressHydrationWarning
      >
        <Providers>
          <SiteContentProvider content={siteContent}>
            <ConditionalLayout>{children}</ConditionalLayout>
          </SiteContentProvider>
        </Providers>
      </body>
    </html>
  );
}
