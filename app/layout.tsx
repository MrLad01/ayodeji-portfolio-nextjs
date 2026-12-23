import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  // title: "Ayodeji Lad-Durojaiye",
  title: {
    default: "Ayodeji Lad-Durojaiye",
    template: "%s · Ayodeji Lad-Durojaiye",
  },
  description:
    "Frontend and Web3 developer in Lagos, Nigeria. React, Next.js, TypeScript and Solana. Open to remote roles.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Ayodeji Lad-Durojaiye",
    description: "Frontend and Web3 developer in Lagos, Nigeria.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f151b" },
    { media: "(prefers-color-scheme: light)", color: "#d8dcd9" },
  ],
};

/* Runs before first paint: dark is the default, a saved choice wins. */
const themeInit = `
(function(){
  var d=document.documentElement;
  try{var t=localStorage.getItem('theme');d.dataset.theme=(t==='light'||t==='dark')?t:'dark';}
  catch(e){d.dataset.theme='dark';}
  d.classList.add('js');
  setTimeout(function(){d.classList.add('ready');},5000);
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;800;900&family=Hanken+Grotesk:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
