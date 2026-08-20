import { ToolShell } from "@/components/tools/ToolShell";
import Link from "next/link";
import { FileImage, Minimize2, ArrowLeftRight, FileUp, Maximize } from "lucide-react";

export default function Home() {
  return (
    <div className="w-full flex-1 flex flex-col items-center pb-24 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-300 ease-out">
      {/* Hero Section using ToolShell */}
      <ToolShell
        title="Free Online File Converter Tools"
        description="Convert, compress, and edit files entirely in your browser — securely and instantly."
      />

      {/* 3-Step Sequence */}
      <div className="flex items-center gap-8 text-sm text-ink-muted mt-8 font-medium">
        <div className="flex items-center gap-2">
          <span className="font-mono bg-border text-ink px-1.5 py-0.5 rounded-sm text-xs">01</span> Drop it
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono bg-border text-ink px-1.5 py-0.5 rounded-sm text-xs">02</span> It processes
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono bg-border text-ink px-1.5 py-0.5 rounded-sm text-xs">03</span> Done
        </div>
      </div>

      {/* Tool Grid */}
      <div className="w-full max-w-4xl mx-auto px-4 mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { name: "JPG → PDF", desc: "Combine images into a single document", href: "/tools/jpg-to-pdf", icon: FileUp },
          { name: "Compressor", desc: "Shrink images to a target file size", href: "/tools/compress-image", icon: Minimize2 },
          { name: "Format Converter", desc: "Convert between JPG and PNG", href: "/tools/jpg-to-png", icon: ArrowLeftRight },
          { name: "Image Resizer", desc: "Scale dimensions or fit to constraints", href: "/tools/resize-image", icon: Maximize },
          { name: "WebP Converter", desc: "Convert images to lightweight WebP", href: "/tools/to-webp", icon: FileImage },
        ].map((tool) => {
          const Icon = tool.icon;
          return (
            <Link
              key={tool.name}
              href={tool.href}
              className="block bg-surface border border-border rounded-[var(--radius-md)] p-6 hover:border-primary transition-all duration-200 ease-out hover:shadow-elevated group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div className="w-10 h-10 rounded-full bg-canvas flex items-center justify-center mb-4 group-hover:bg-primary/5 transition-colors">
                <Icon className="w-5 h-5 text-ink-muted group-hover:text-primary transition-colors" />
              </div>
              <h3 className="font-display font-medium text-ink mb-2 group-hover:text-primary transition-colors">
                {tool.name}
              </h3>
              <p className="text-sm text-ink-muted">{tool.desc}</p>
            </Link>
          );
        })}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            "name": "How to convert or compress a file entirely in your browser",
            "description": "Convert, compress, and edit files entirely in your browser securely and instantly with zero uploads.",
            "step": [
              {
                "@type": "HowToStep",
                "position": 1,
                "name": "Drop it",
                "text": "Drag and drop your file into the tool area."
              },
              {
                "@type": "HowToStep",
                "position": 2,
                "name": "It processes",
                "text": "Your browser processes the file locally using WebAssembly and Web Workers. The file never leaves your device."
              },
              {
                "@type": "HowToStep",
                "position": 3,
                "name": "Done",
                "text": "Instantly download your converted or compressed file."
              }
            ]
          }),
        }}
      />
    </div>
  );
}
