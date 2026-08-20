import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Crop Image Online, Free & Private | Pressto',
  description: 'Crop your photos perfectly without uploading them to a server. Instant, privacy-first image cropping directly in your browser.',
  alternates: {
    canonical: 'https://pressto.dev/tools/crop-image',
  },
  openGraph: {
    title: 'Crop Image Online, Free & Private | Pressto',
    description: 'Crop your photos perfectly without uploading them to a server. Instant, privacy-first image cropping directly in your browser.',
    url: 'https://pressto.dev/tools/crop-image',
    images: [{ url: '/og-crop-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Crop Image Online, Free & Private | Pressto',
    description: 'Crop your photos perfectly without uploading them to a server. Instant, privacy-first image cropping directly in your browser.',
    images: ['/og-crop-image.png'],
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Pressto Image Cropper',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (runs in browser)',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description: 'Crop your photos perfectly without uploading them to a server. Instant, privacy-first image cropping.',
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
            'name': 'Crop Image',
            'item': 'https://pressto.dev/tools/crop-image'
          }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Are my photos saved anywhere?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Your photos are only temporarily stored in your browser\'s memory while you crop them. Once you download the result, they are gone.'
            }
          },
          {
            '@type': 'Question',
            name: 'Can I crop to a specific aspect ratio?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes! You can choose from freeform cropping, a perfect 1:1 square, or a 16:9 widescreen ratio for social media.'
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
          <h2 className="text-2xl font-display font-medium mb-4">How do I crop an image online for free?</h2>
          <p className="mb-4">
            You can crop an image online for free directly in your browser using Pressto's Image Cropper. It allows you to easily frame your photos, remove unwanted edges, or create perfect squares for social media profiles.
          </p>
          <p className="mb-6">
            Unlike other online cropping tools, your images are never uploaded to a remote server. The entire process runs locally on your device, ensuring total privacy and instantaneous performance.
          </p>
          
          <h3 className="text-xl font-display font-medium mb-4">How do I crop an image?</h3>
          <ol className="list-decimal pl-5 space-y-2 mb-8 text-ink-muted">
            <li>Drop your image into the upload area above.</li>
            <li>Adjust the crop box or select an aspect ratio preset (like 1:1 or 16:9).</li>
            <li>Click "Crop Image" to process the changes locally.</li>
            <li>Download your perfectly framed photo.</li>
          </ol>

          <h3 className="text-xl font-display font-medium mb-3">Frequently Asked Questions</h3>
          <div className="space-y-4">
            <div>
              <strong className="block text-ink">Are my photos saved anywhere?</strong>
              <p className="text-ink-muted">No. Your photos are only temporarily stored in your browser's memory while you crop them. Once you download the result, they are gone.</p>
            </div>
            <div>
              <strong className="block text-ink">Can I crop to a specific aspect ratio?</strong>
              <p className="text-ink-muted">Yes! You can choose from freeform cropping, a perfect 1:1 square, or a 16:9 widescreen ratio for social media.</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <h3 className="text-lg font-display font-medium mb-3">Related Tools</h3>
            <div className="flex flex-col gap-2">
              <a href="/tools/resize-image" className="text-primary hover:underline">Need to change the dimensions? Try the Image Resizer</a>
              <a href="/tools/photo-editor" className="text-primary hover:underline">Want to adjust brightness or contrast? Try our Photo Editor</a>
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
