import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { ChevronDown, Grid } from "lucide-react";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["500"],
});

export const metadata: Metadata = {
  title: "Pressto - Fast, Private File Conversion",
  description: "Drop a file, get it done. No upload. Convert and compress files entirely in your browser.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} font-sans min-h-screen flex flex-col antialiased`}>
        {/* Main Header */}
        <header className="flex items-center px-6 py-4 border-b border-border bg-surface sticky top-0 z-50">
          <Link href="/" className="font-display font-bold text-xl tracking-tight text-ink mr-8 hover:text-primary transition-colors">
            Pressto
          </Link>
          
          <nav className="flex items-center gap-6">
            {/* Tools Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-2 bg-primary/10 text-primary hover:bg-primary/20 px-4 py-2 rounded-[var(--radius-sm)] font-medium text-sm transition-colors">
                <Grid size={16} />
                Tools
                <ChevronDown size={16} className="opacity-70 group-hover:rotate-180 transition-transform duration-200" />
              </button>
              
              {/* Mega Menu Dropdown */}
              <div className="absolute top-full left-0 mt-2 w-[600px] bg-surface border border-border rounded-[var(--radius-md)] shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left -translate-y-2 group-hover:translate-y-0 z-50 flex p-6 gap-8">
                
                {/* Column 1: Image Tools */}
                <div className="flex-1">
                  <h3 className="text-xs font-bold text-ink-muted uppercase tracking-wider mb-4 border-b border-border pb-2">Image Tools</h3>
                  <ul className="flex flex-col gap-3">
                    <li>
                      <Link href="/tools/compress-image" className="block text-sm font-medium text-ink hover:text-primary transition-colors">Compress Image</Link>
                    </li>
                    <li>
                      <Link href="/tools/resize-image" className="block text-sm font-medium text-ink hover:text-primary transition-colors">Resize Image</Link>
                    </li>
                    <li>
                      <Link href="/tools/crop-image" className="block text-sm font-medium text-ink hover:text-primary transition-colors">Crop Image</Link>
                    </li>
                    <li>
                      <Link href="/tools/photo-editor" className="block text-sm font-medium text-ink hover:text-primary transition-colors">Photo Editor</Link>
                    </li>
                  </ul>
                </div>
                
                {/* Column 2: Converters */}
                <div className="flex-1">
                  <h3 className="text-xs font-bold text-ink-muted uppercase tracking-wider mb-4 border-b border-border pb-2">Converters</h3>
                  <ul className="flex flex-col gap-3">
                    <li>
                      <Link href="/tools/jpg-to-png" className="block text-sm font-medium text-ink hover:text-primary transition-colors">JPG to PNG</Link>
                    </li>
                    <li>
                      <Link href="/tools/png-to-jpg" className="block text-sm font-medium text-ink hover:text-primary transition-colors">PNG to JPG</Link>
                    </li>
                    <li>
                      <Link href="/tools/to-webp" className="block text-sm font-medium text-ink hover:text-primary transition-colors">Convert to WebP</Link>
                    </li>
                  </ul>
                </div>
                
                {/* Column 3: PDF Tools */}
                <div className="flex-1">
                  <h3 className="text-xs font-bold text-ink-muted uppercase tracking-wider mb-4 border-b border-border pb-2">PDF Tools</h3>
                  <ul className="flex flex-col gap-3">
                    <li>
                      <Link href="/tools/pdf-to-jpg" className="block text-sm font-medium text-ink hover:text-primary transition-colors">PDF to JPG</Link>
                    </li>
                    <li>
                      <Link href="/tools/jpg-to-pdf" className="block text-sm font-medium text-ink hover:text-primary transition-colors">JPG to PDF</Link>
                    </li>
                  </ul>
                </div>

              </div>
            </div>
            
            {/* Direct Links (Hidden on small screens) */}
            <div className="hidden lg:flex items-center gap-6 ml-4">
              <Link href="/tools/compress-image" className="text-sm font-medium text-ink hover:text-primary transition-colors">
                Compress
              </Link>
              <Link href="/tools/resize-image" className="text-sm font-medium text-ink hover:text-primary transition-colors">
                Resize
              </Link>
              <Link href="/tools/crop-image" className="text-sm font-medium text-ink hover:text-primary transition-colors">
                Crop
              </Link>
              <Link href="/tools/pdf-to-jpg" className="text-sm font-medium text-ink hover:text-primary transition-colors">
                PDF to Image
              </Link>
            </div>
          </nav>
        </header>
        
        {/* Main Content */}
        <main className="flex-1 flex flex-col">
          {children}
        </main>

        {/* Minimal Footer with E-E-A-T links */}
        <footer className="py-8 border-t border-border bg-canvas mt-12">
          <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-sm text-ink-muted">
            <p className="mb-4 md:mb-0">© {new Date().getFullYear()} Pressto. Files never leave your device.</p>
            <div className="flex items-center gap-6">
              <Link href="/about" className="hover:text-primary transition-colors">About</Link>
              <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            </div>
          </div>
        </footer>
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://pressto.dev/#website",
                  "url": "https://pressto.dev/",
                  "name": "Pressto",
                  "description": "Fast, private online file conversion tools.",
                  "publisher": {
                    "@id": "https://pressto.dev/#organization"
                  }
                },
                {
                  "@type": "Organization",
                  "@id": "https://pressto.dev/#organization",
                  "name": "Pressto",
                  "url": "https://pressto.dev/",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://pressto.dev/icon.png",
                    "width": 512,
                    "height": 512
                  },
                  "contactPoint": {
                    "@type": "ContactPoint",
                    "email": "hello@pressto.dev",
                    "contactType": "customer support"
                  }
                }
              ]
            }),
          }}
        />
      </body>
    </html>
  );
}
