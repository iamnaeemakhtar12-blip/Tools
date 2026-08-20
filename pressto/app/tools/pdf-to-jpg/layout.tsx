import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PDF to JPG Converter, Free & Private | Pressto',
  description: 'Convert PDF files to high-quality JPG images free. Works entirely in your browser for total privacy. No upload required.',
  alternates: {
    canonical: 'https://pressto.dev/tools/pdf-to-jpg',
  },
  openGraph: {
    title: 'PDF to JPG Converter, Free & Private | Pressto',
    description: 'Convert PDF files to high-quality JPG images free. Works entirely in your browser for total privacy. No upload required.',
    url: 'https://pressto.dev/tools/pdf-to-jpg',
    images: [{ url: '/og-pdf-to-jpg.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PDF to JPG Converter, Free & Private | Pressto',
    description: 'Convert PDF files to high-quality JPG images free. Works entirely in your browser for total privacy. No upload required.',
    images: ['/og-pdf-to-jpg.png'],
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Pressto PDF to JPG Converter',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (runs in browser)',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description: 'Convert PDF files to high-quality JPG images entirely in your browser for absolute privacy.',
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
            'name': 'PDF to JPG',
            'item': 'https://pressto.dev/tools/pdf-to-jpg'
          }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Are my PDFs uploaded to a server?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Your PDF files are processed entirely within your browser using advanced local processing technology. They never leave your device.'
            }
          },
          {
            '@type': 'Question',
            name: 'What happens to multi-page PDFs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'If your PDF has multiple pages, Pressto will convert every page into a separate JPG image and automatically package them into a convenient ZIP file for you to download.'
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
          <h2 className="text-2xl font-display font-medium mb-4">How do I convert a PDF to a JPG online for free?</h2>
          <p className="mb-4">
            You can convert a PDF to a JPG online for free directly in your browser using Pressto's free online PDF to JPG converter. It extracts every page of your PDF and converts them into high-quality JPGs.
          </p>
          <p className="mb-6">
            Unlike other online converters, your PDF is processed locally on your device. We never upload your sensitive documents to a server, ensuring strict privacy and compliance.
          </p>
          
          <h3 className="text-xl font-display font-medium mb-4">How do I extract pages from the PDF?</h3>
          <ol className="list-decimal pl-5 space-y-2 mb-8 text-ink-muted">
            <li>Drop your PDF document into the upload area above.</li>
            <li>Wait a second while your browser processes the pages locally.</li>
            <li>Click download to get your high-quality JPG images instantly (multi-page PDFs are zipped for convenience).</li>
          </ol>

          <h3 className="text-xl font-display font-medium mb-3">Frequently Asked Questions</h3>
          <div className="space-y-4">
            <div>
              <strong className="block text-ink">Are my PDFs uploaded to a server?</strong>
              <p className="text-ink-muted">No. Your PDF files are processed entirely within your browser using advanced local processing technology. They never leave your device.</p>
            </div>
            <div>
              <strong className="block text-ink">What happens to multi-page PDFs?</strong>
              <p className="text-ink-muted">If your PDF has multiple pages, Pressto will convert every page into a separate JPG image and automatically package them into a convenient ZIP file for you to download.</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <h3 className="text-lg font-display font-medium mb-3">Related Tools</h3>
            <div className="flex flex-col gap-2">
              <a href="/tools/jpg-to-pdf" className="text-primary hover:underline">Need to go the other way? Try JPG → PDF</a>
              <a href="/tools/compress-image" className="text-primary hover:underline">Want to shrink the image file sizes? Try our Image Compressor</a>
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
