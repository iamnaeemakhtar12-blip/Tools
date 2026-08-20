import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Convert to WebP Online, Free & Private | Pressto',
  description: 'Convert JPG and PNG images to WebP format instantly. Next-gen image compression running entirely in your browser. No upload required.',
  alternates: {
    canonical: 'https://pressto.dev/tools/to-webp',
  },
  openGraph: {
    title: 'Convert to WebP Online, Free & Private | Pressto',
    description: 'Convert JPG and PNG images to WebP format instantly. Next-gen image compression running entirely in your browser. No upload required.',
    url: 'https://pressto.dev/tools/to-webp',
    images: [{ url: '/og-to-webp.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Convert to WebP Online, Free & Private | Pressto',
    description: 'Convert JPG and PNG images to WebP format instantly. Next-gen image compression running entirely in your browser. No upload required.',
    images: ['/og-to-webp.png'],
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Pressto WebP Converter',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (runs in browser)',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description: 'Convert JPG and PNG images to modern WebP format instantly in your browser.',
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
            'name': 'Convert to WebP',
            'item': 'https://pressto.dev/tools/to-webp'
          }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Why should I convert my images to WebP?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'WebP is a modern image format that provides superior lossless and lossy compression for images on the web. It can make your images significantly smaller than JPGs or PNGs without losing noticeable quality.'
            }
          },
          {
            '@type': 'Question',
            name: 'Are my original images safe?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. The conversion happens entirely locally on your device. We do not have servers to store your images, so your privacy is 100% guaranteed.'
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
          <h2 className="text-2xl font-display font-medium mb-4">How do I convert an image to WebP online for free?</h2>
          <p className="mb-4">
            You can convert an image to WebP online for free directly in your browser using Pressto's WebP converter. It takes your heavy JPGs and PNGs and turns them into lightweight, next-generation WebP files. 
            WebP provides superior compression, meaning your sites will load faster and save bandwidth.
          </p>
          <p className="mb-6">
            Unlike other online tools, your files are processed securely using your own device's computing power. 
            We never upload your images to our servers, ensuring total privacy.
          </p>
          
          <h3 className="text-xl font-display font-medium mb-4">How do I convert the file?</h3>
          <ol className="list-decimal pl-5 space-y-2 mb-8 text-ink-muted">
            <li>Drop your JPG or PNG images into the upload area above.</li>
            <li>Adjust the quality slider (80% is a great balance of size and visual quality).</li>
            <li>Click "Convert to WebP" to process the files locally.</li>
            <li>Download your optimized WebP images instantly.</li>
          </ol>

          <h3 className="text-xl font-display font-medium mb-3">Frequently Asked Questions</h3>
          <div className="space-y-4">
            <div>
              <strong className="block text-ink">Why should I convert my images to WebP?</strong>
              <p className="text-ink-muted">WebP is a modern image format that provides superior lossless and lossy compression for images on the web. It can make your images significantly smaller than JPGs or PNGs without losing noticeable quality.</p>
            </div>
            <div>
              <strong className="block text-ink">Are my original images safe?</strong>
              <p className="text-ink-muted">Yes. The conversion happens entirely locally on your device. We do not have servers to store your images, so your privacy is 100% guaranteed.</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <h3 className="text-lg font-display font-medium mb-3">Related Tools</h3>
            <div className="flex flex-col gap-2">
              <a href="/tools/compress-image" className="text-primary hover:underline">Need to shrink images without changing format? Try our Image Compressor</a>
              <a href="/tools/jpg-to-png" className="text-primary hover:underline">Need a transparent PNG? Convert JPG to PNG</a>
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
