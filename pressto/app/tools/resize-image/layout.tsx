import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Resize Image Online, Free & Private | Pressto',
  description: 'Resize JPG, PNG, and WebP images instantly in your browser. Scale by dimensions, percentages, or max constraints. No upload, completely free.',
  alternates: {
    canonical: 'https://pressto.dev/tools/resize-image',
  },
  openGraph: {
    title: 'Resize Image Online, Free & Private | Pressto',
    description: 'Resize JPG, PNG, and WebP images instantly in your browser. Scale by dimensions, percentages, or max constraints. No upload, completely free.',
    url: 'https://pressto.dev/tools/resize-image',
    images: [{ url: '/og-resize-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Resize Image Online, Free & Private | Pressto',
    description: 'Resize JPG, PNG, and WebP images instantly in your browser. Scale by dimensions, percentages, or max constraints. No upload, completely free.',
    images: ['/og-resize-image.png'],
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Pressto Image Resizer',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (runs in browser)',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description: 'Resize JPG, PNG, and WebP images instantly in your browser without uploading to a server.',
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
            'name': 'Resize Image',
            'item': 'https://pressto.dev/tools/resize-image'
          }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How does the Max Width/Height mode work?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'It automatically scales your image down so that its longest side fits within your specified maximum dimensions, while perfectly preserving the original aspect ratio.'
            }
          },
          {
            '@type': 'Question',
            name: 'Are my images uploaded to a server?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No, all resizing happens locally on your device. We do not have servers to store your images, ensuring total privacy.'
            }
          },
          {
            '@type': 'Question',
            name: 'Does it affect image quality?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Resizing down typically maintains visual quality while reducing file size. The tool uses high-quality browser rendering APIs to ensure crisp results.'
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
          <h2 className="text-2xl font-display font-medium mb-4">How do I resize an image online for free?</h2>
          <p className="mb-4">
            You can resize an image online for free directly in your browser using Pressto's Image Resizer. 
            Whether you need to shrink an image by 50% or ensure it fits within a specific 1080px box, this tool can do it instantly.
          </p>
          <p className="mb-6">
            Unlike other online resizing tools, your images are never uploaded to a remote server. The entire process runs locally on your device using Web Workers, ensuring total privacy.
          </p>
          
          <h3 className="text-xl font-display font-medium mb-4">How do I change the image dimensions?</h3>
          <ol className="list-decimal pl-5 space-y-2 mb-8 text-ink-muted">
            <li>Drop your images into the upload area above.</li>
            <li>Select a mode: Percentage (e.g. scale to 50%), Exact Pixels, or Max Constraints.</li>
            <li>Click "Resize Images" to process the changes locally.</li>
            <li>Download your resized photos instantly.</li>
          </ol>

          <h3 className="text-xl font-display font-medium mb-3">Frequently Asked Questions</h3>
          <div className="space-y-4">
            <div>
              <strong className="block text-ink">How does the Max Width/Height mode work?</strong>
              <p className="text-ink-muted">It automatically scales your image down so that its longest side fits within your specified maximum dimensions, while perfectly preserving the original aspect ratio.</p>
            </div>
            <div>
              <strong className="block text-ink">Are my images uploaded to a server?</strong>
              <p className="text-ink-muted">No, all resizing happens locally on your device. We do not have servers to store your images, ensuring total privacy.</p>
            </div>
            <div>
              <strong className="block text-ink">Does it affect image quality?</strong>
              <p className="text-ink-muted">Resizing down typically maintains visual quality while reducing file size. The tool uses high-quality browser rendering APIs to ensure crisp results.</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <h3 className="text-lg font-display font-medium mb-3">Related Tools</h3>
            <div className="flex flex-col gap-2">
              <a href="/tools/crop-image" className="text-primary hover:underline">Need to crop the image instead? Try our Crop Tool</a>
              <a href="/tools/compress-image" className="text-primary hover:underline">Want to shrink the file size without changing resolution? Try our Image Compressor</a>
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
