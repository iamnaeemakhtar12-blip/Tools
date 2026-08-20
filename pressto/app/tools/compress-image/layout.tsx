import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Compress JPG Online, Free & Private | Pressto',
  description: 'Reduce image file size instantly in your browser. Compress JPG, PNG, and WebP without quality guesswork. No upload, free, and private.',
  alternates: {
    canonical: 'https://pressto.dev/tools/compress-image',
  },
  openGraph: {
    title: 'Compress JPG Online, Free & Private | Pressto',
    description: 'Reduce image file size instantly in your browser. Compress JPG, PNG, and WebP without quality guesswork. No upload, free, and private.',
    url: 'https://pressto.dev/tools/compress-image',
    images: [{ url: '/og-compress-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Compress JPG Online, Free & Private | Pressto',
    description: 'Reduce image file size instantly in your browser. Compress JPG, PNG, and WebP without quality guesswork. No upload, free, and private.',
    images: ['/og-compress-image.png'],
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Pressto Image Compressor',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (runs in browser)',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description: 'Reduce image file size instantly in your browser. Compress JPG, PNG, and WebP without quality guesswork.',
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
            'name': 'Compress Image',
            'item': 'https://pressto.dev/tools/compress-image'
          }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How does the target size feature work?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'The compressor runs a fast binary search algorithm locally on your device to find the optimal quality setting that brings your image down to the requested file size.'
            }
          },
          {
            '@type': 'Question',
            name: 'Do you store my compressed images?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Processing happens entirely on your device. We do not have servers to store your images.'
            }
          },
          {
            '@type': 'Question',
            name: 'Can I compress multiple images at once?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, you can drop as many images as you like into the tool. Once processed, you can download them all together in a single ZIP file.'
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
          <h2 className="text-2xl font-display font-medium mb-4">How do I compress a JPG online for free?</h2>
          <p className="mb-4">
            You can compress a JPG online for free directly in your browser using Pressto's Image Compressor. 
            Whether you need to shrink an image to fit an email attachment limit, or you want to optimize images for your website, you can do it here securely.
          </p>
          <p className="mb-6">
            Our tool runs locally using Web Workers. You can either adjust the quality slider manually or type in an exact Target Size (e.g., 500 KB), and the tool will automatically calculate the best compression settings for you.
          </p>
          
          <h3 className="text-xl font-display font-medium mb-4">How do I use the image compressor?</h3>
          <ol className="list-decimal pl-5 space-y-2 mb-8 text-ink-muted">
            <li>Drop your JPG, PNG, or WebP images into the upload area above.</li>
            <li>Select either the "Quality Slider" or "Target Size" mode.</li>
            <li>Wait a second while your browser processes the compression locally.</li>
            <li>Click download to get your optimized images instantly.</li>
          </ol>

          <h3 className="text-xl font-display font-medium mb-3">Frequently Asked Questions</h3>
          <div className="space-y-4">
            <div>
              <strong className="block text-ink">How does the target size feature work?</strong>
              <p className="text-ink-muted">The compressor runs a fast binary search algorithm locally on your device to find the optimal quality setting that brings your image down to the requested file size.</p>
            </div>
            <div>
              <strong className="block text-ink">Do you store my compressed images?</strong>
              <p className="text-ink-muted">No. Processing happens entirely on your device. We do not have servers to store your images.</p>
            </div>
            <div>
              <strong className="block text-ink">Can I compress multiple images at once?</strong>
              <p className="text-ink-muted">Yes, you can drop as many images as you like into the tool. Once processed, you can download them all together in a single ZIP file.</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <h3 className="text-lg font-display font-medium mb-3">Related Tools</h3>
            <div className="flex flex-col gap-2">
              <a href="/tools/resize-image" className="text-primary hover:underline">Need to change the dimensions? Try the Image Resizer</a>
              <a href="/tools/to-webp" className="text-primary hover:underline">Want the best modern compression? Convert to WebP</a>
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
