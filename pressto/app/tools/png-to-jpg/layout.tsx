import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PNG to JPG Converter, Free & Private | Pressto',
  description: 'Convert PNG to JPG free. Flatten transparency with custom backgrounds. Runs entirely in your browser instantly.',
  alternates: {
    canonical: 'https://pressto.dev/tools/png-to-jpg',
  },
  openGraph: {
    title: 'PNG to JPG Converter, Free & Private | Pressto',
    description: 'Convert PNG to JPG free. Flatten transparency with custom backgrounds. Runs entirely in your browser instantly.',
    url: 'https://pressto.dev/tools/png-to-jpg',
    images: [{ url: '/og-png-to-jpg.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PNG to JPG Converter, Free & Private | Pressto',
    description: 'Convert PNG to JPG free. Flatten transparency with custom backgrounds. Runs entirely in your browser instantly.',
    images: ['/og-png-to-jpg.png'],
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Pressto PNG to JPG Converter',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (runs in browser)',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description: 'Convert PNG images to JPG formats directly in your browser.',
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
            'name': 'PNG to JPG',
            'item': 'https://pressto.dev/tools/png-to-jpg'
          }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Is it safe to convert files here?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes — your image is processed entirely in your browser and is never uploaded to a server.'
            }
          },
          {
            '@type': 'Question',
            name: 'What happens to transparent backgrounds?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Since JPG does not support transparency, our tool allows you to pick a background color to replace the transparency before converting.'
            }
          },
          {
            '@type': 'Question',
            name: 'Does this work on mobile?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes! Pressto is fully responsive and uses modern web APIs that work directly on iOS and Android devices.'
            }
          }
        ]
      }
    ],
  };

  return (
    <>
      {children}
      <section className="w-full max-w-3xl mx-auto px-4 py-12 text-ink">
        <div className="prose prose-slate max-w-none">
          <h2 className="text-2xl font-display font-medium mb-4">How do I convert a PNG to a JPG online for free?</h2>
          <p className="mb-4">
            You can convert a PNG to a JPG online for free directly in your browser using Pressto's PNG to JPG converter. 
            Perfect for flattening images and reducing file sizes for web uploads or email attachments.
          </p>
          <p className="mb-6">
            Unlike other online tools, your files are processed securely using your own device's computing power. 
            We never upload your images to our servers, ensuring total privacy.
          </p>
          
          <h3 className="text-xl font-display font-medium mb-4">How do I flatten the image?</h3>
          <ol className="list-decimal pl-5 space-y-2 mb-8 text-ink-muted">
            <li>Drop your PNG images into the upload area above.</li>
            <li>If your PNG has a transparent background, pick a background color to replace it (defaults to white).</li>
            <li>Wait a second while your browser processes the conversion locally.</li>
            <li>Click download to get your new JPG files instantly.</li>
          </ol>

          <h3 className="text-xl font-display font-medium mb-3">Frequently Asked Questions</h3>
          <div className="space-y-4">
            <div>
              <strong className="block text-ink">Is it safe to convert files here?</strong>
              <p className="text-ink-muted">Yes — your image is processed entirely in your browser and is never uploaded to a server.</p>
            </div>
            <div>
              <strong className="block text-ink">What happens to transparent backgrounds?</strong>
              <p className="text-ink-muted">Since JPG does not support transparency, our tool allows you to pick a background color to replace the transparency before converting.</p>
            </div>
            <div>
              <strong className="block text-ink">Does this work on mobile?</strong>
              <p className="text-ink-muted">Yes! Pressto is fully responsive and uses modern web APIs that work directly on iOS and Android devices.</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <h3 className="text-lg font-display font-medium mb-3">Related Tools</h3>
            <div className="flex flex-col gap-2">
              <a href="/tools/jpg-to-png" className="text-primary hover:underline">Need to go the other way? Try JPG → PNG</a>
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
