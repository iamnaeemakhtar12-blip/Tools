import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Photo Editor Online Free & Private | Pressto',
  description: 'Adjust brightness, contrast, saturation, and rotate your photos instantly. No upload required, runs entirely in your browser.',
  alternates: {
    canonical: 'https://pressto.dev/tools/photo-editor',
  },
  openGraph: {
    title: 'Photo Editor Online Free & Private | Pressto',
    description: 'Adjust brightness, contrast, saturation, and rotate your photos instantly. No upload required, runs entirely in your browser.',
    url: 'https://pressto.dev/tools/photo-editor',
    images: [{ url: '/og-photo-editor.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Photo Editor Online Free & Private | Pressto',
    description: 'Adjust brightness, contrast, saturation, and rotate your photos instantly. No upload required, runs entirely in your browser.',
    images: ['/og-photo-editor.png'],
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Pressto Photo Editor',
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Any (runs in browser)',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description: 'A lightweight, privacy-focused photo editor for brightness, contrast, and rotation adjustments.',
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
            'name': 'Photo Editor',
            'item': 'https://pressto.dev/tools/photo-editor'
          }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Are my edited photos saved anywhere?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Your photos are only temporarily stored in your browser\'s memory while you edit them. Once you download the result or close the tab, they are gone.'
            }
          },
          {
            '@type': 'Question',
            name: 'Does this work on mobile?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes! Pressto is fully responsive and runs the same local processing engine on both desktop and mobile browsers.'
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
          <h2 className="text-2xl font-display font-medium mb-4">How do I edit a photo online for free?</h2>
          <p className="mb-4">
            You can edit a photo online for free directly in your browser using Pressto's free online photo editor. It provides quick adjustments for your images without the bloat of traditional photo editing software. 
            Adjust brightness, tweak contrast, boost saturation, and rotate images with zero latency.
          </p>
          <p className="mb-6">
            Best of all, your images are edited locally on your device using Web Workers. They are never uploaded to a cloud server, ensuring 100% privacy and security for your personal photos.
          </p>
          
          <h3 className="text-xl font-display font-medium mb-4">How do I use the photo editor?</h3>
          <ol className="list-decimal pl-5 space-y-2 mb-8 text-ink-muted">
            <li>Drop your photo into the upload area above.</li>
            <li>Use the sliders to adjust brightness, contrast, and saturation.</li>
            <li>Click "Apply Edits" to process the changes locally.</li>
            <li>Download your freshly edited photo.</li>
          </ol>

          <h3 className="text-xl font-display font-medium mb-3">Frequently Asked Questions</h3>
          <div className="space-y-4">
            <div>
              <strong className="block text-ink">Are my edited photos saved anywhere?</strong>
              <p className="text-ink-muted">No. Your photos are only temporarily stored in your browser's memory while you edit them. Once you download the result or close the tab, they are gone.</p>
            </div>
            <div>
              <strong className="block text-ink">Does this work on mobile?</strong>
              <p className="text-ink-muted">Yes! Pressto is fully responsive and runs the same local processing engine on both desktop and mobile browsers.</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <h3 className="text-lg font-display font-medium mb-3">Related Tools</h3>
            <div className="flex flex-col gap-2">
              <a href="/tools/crop-image" className="text-primary hover:underline">Need to reframe the photo? Try our Crop Tool</a>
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
