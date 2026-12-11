import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Providers } from "./providers";
import { ConditionalLayout } from "@/components/ConditionalLayout";
import { SiteContentProvider } from "@/components/SiteContentProvider";
import siteContent from "@/content/pages/site";
import { fetchAllSiteContent, mergeContent } from "@/lib/site-content";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const site = mergeContent(siteContent, (await fetchAllSiteContent())["site"]);
  return {
    title: site.browserTitle,
    description: site.searchDescription,
    icons: { icon: site.browserIconImage, apple: site.browserIconImage, shortcut: site.browserIconImage },
  };
}

const themeInitScript = `
(function () {
  try {
    var t = localStorage.getItem('somsuite-theme');
    var dark =
      location.pathname.indexOf('/dashboard') !== 0 &&
      (t === 'dark' ||
        (t === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches));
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
  const content = await fetchAllSiteContent();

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
          <SiteContentProvider content={content}>
            <ConditionalLayout>{children}</ConditionalLayout>
          </SiteContentProvider>
        </Providers>
      </body>
    </html>
  );
}
