import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'JPG to PDF Converter, Free & Private | Pressto',
  description: 'Combine JPG images into a single PDF document instantly. Runs entirely in your browser — no upload, free, and completely private.',
  alternates: {
    canonical: 'https://pressto.dev/tools/jpg-to-pdf',
  },
  openGraph: {
    title: 'JPG to PDF Converter, Free & Private | Pressto',
    description: 'Combine JPG images into a single PDF document instantly. Runs entirely in your browser — no upload, free, and completely private.',
    url: 'https://pressto.dev/tools/jpg-to-pdf',
    images: [{ url: '/og-jpg-to-pdf.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JPG to PDF Converter, Free & Private | Pressto',
    description: 'Combine JPG images into a single PDF document instantly. Runs entirely in your browser — no upload, free, and completely private.',
    images: ['/og-jpg-to-pdf.png'],
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Pressto JPG to PDF Converter',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (runs in browser)',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description: 'Combine JPG images into a single PDF document instantly. Runs entirely in your browser.',
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://pressto.dev/'
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'JPG to PDF',
            'item': 'https://pressto.dev/tools/jpg-to-pdf'
          }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Are my images uploaded to a server?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. The conversion happens entirely on your device using your browser. Your files never leave your computer.'
            }
          },
          {
            '@type': 'Question',
            name: 'Is it free to use?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, Pressto is completely free to use with no hidden fees, accounts, or watermarks.'
            }
          },
          {
            '@type': 'Question',
            name: 'What image formats are supported?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'You can convert JPG, PNG, and WebP formats into a PDF document.'
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      {children}
      <section className="w-full max-w-3xl mx-auto px-4 py-12 text-ink">
        <div className="prose prose-slate max-w-none">
          <h2 className="text-2xl font-display font-medium mb-4">How do I convert a JPG to PDF online for free?</h2>
          <p className="mb-4">
            You can convert a JPG to PDF online for free directly in your browser using Pressto's JPG to PDF converter. 
            Whether you are bundling scanned receipts, ID cards, or portfolio images, this tool instantly builds your PDF.
          </p>
          <p className="mb-6">
            Unlike traditional tools, your private documents are processed entirely in your browser. We never upload your images to our servers.
          </p>
          
          <h3 className="text-xl font-display font-medium mb-4">How do I create the PDF?</h3>
          <ol className="list-decimal pl-5 space-y-2 mb-8 text-ink-muted">
            <li>Drop your JPG, PNG, or WebP files into the upload area above.</li>
            <li>Reorder the images by clicking the up or down arrows next to each file.</li>
            <li>Click "Generate PDF" to create your document instantly.</li>
          </ol>

          <h3 className="text-xl font-display font-medium mb-3">Frequently Asked Questions</h3>
          <div className="space-y-4">
            <div>
              <strong className="block text-ink">Are my images uploaded to a server?</strong>
              <p className="text-ink-muted">No. The conversion happens entirely on your device using your browser. Your files never leave your computer.</p>
            </div>
            <div>
              <strong className="block text-ink">Is it free to use?</strong>
              <p className="text-ink-muted">Yes, Pressto is completely free to use with no hidden fees, accounts, or watermarks.</p>
            </div>
            <div>
              <strong className="block text-ink">What image formats are supported?</strong>
              <p className="text-ink-muted">You can convert JPG, PNG, and WebP formats into a PDF document.</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <h3 className="text-lg font-display font-medium mb-3">Related Tools</h3>
            <div className="flex flex-col gap-2">
              <a href="/tools/pdf-to-jpg" className="text-primary hover:underline">Need to go the other way? Try PDF → JPG</a>
              <a href="/tools/compress-image" className="text-primary hover:underline">Want to shrink the file size? Try our Image Compressor</a>
            </div>
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
