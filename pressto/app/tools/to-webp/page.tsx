"use client";

import React, { useState, useRef } from "react";
import { ToolShell } from "@/components/tools/ToolShell";
import { useFileQueue } from "@/lib/hooks/useFileQueue";
import { ResultCard } from "@/components/tools/ResultCard";
import { downloadResult } from "@/lib/utils/download";
import JSZip from "jszip";

export default function ToWebPPage() {
  const fileQueue = useFileQueue({
    accept: [".jpg", ".jpeg", ".png", "image/jpeg", "image/png"],
    maxSizeMB: 25,
  });

  const [quality, setQuality] = useState(80);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const workerRef = useRef<Worker | null>(null);

  const handleConvert = async () => {
    if (fileQueue.files.length === 0) return;
    
    setIsProcessing(true);
    setIsComplete(false);
    
    fileQueue.files.forEach(f => fileQueue.updateFile(f.id, { status: "processing", progress: 0 }));

    if (!workerRef.current) {
      // Reusing compress.worker.ts to allow quality setting specifically for webp conversion
      workerRef.current = new Worker(new URL('@/lib/workers/compress.worker.ts', import.meta.url));
    }

    const worker = workerRef.current;
    
    for (let i = 0; i < fileQueue.files.length; i++) {
      const f = fileQueue.files[i];
      if (f.status === "error") continue;
      
      const buffer = await f.file.arrayBuffer();

      await new Promise<void>((resolve) => {
        worker.onmessage = (e) => {
          const { type, result, message } = e.data;
          if (type === "done") {
            fileQueue.updateFile(f.id, { 
              status: "done", 
              progress: 100, 
              resultBlob: result,
              finalSize: result.size
            });
            resolve();
          } else if (type === "error") {
            fileQueue.updateFile(f.id, { status: "error", errorMessage: message });
            resolve();
          }
        };

        // We use compress worker here to convert while specifying a quality setting
        worker.postMessage({ 
          buffer, 
          type: "image/webp", // Output type
          quality,
        }, [buffer]);
      });
    }

    setIsProcessing(false);
    setIsComplete(true);
  };

  const handleDownloadAll = async () => {
    const doneFiles = fileQueue.files.filter(f => f.status === "done" && f.resultBlob);

    if (doneFiles.length === 1) {
      const baseName = doneFiles[0].file.name.replace(/\.[^/.]+$/, "");
      downloadResult(doneFiles[0].resultBlob!, `${baseName}.webp`);
      return;
    }

    if (doneFiles.length > 1) {
      const zip = new JSZip();
      doneFiles.forEach(f => {
        const baseName = f.file.name.replace(/\.[^/.]+$/, "");
        zip.file(`${baseName}.webp`, f.resultBlob!);
      });
      const content = await zip.generateAsync({ type: "blob" });
      downloadResult(content, `webp_images.zip`);
    }
  };

  const handleReset = () => {
    fileQueue.clearQueue();
    setIsProcessing(false);
    setIsComplete(false);
  };

  return (
    <ToolShell
      title="Convert to WebP Online"
      description="Convert images to the lightweight WebP format instantly in your browser."
      isDragActive={fileQueue.isDragActive}
      onDragOver={fileQueue.handleDragOver}
      onDragLeave={fileQueue.handleDragLeave}
      onDrop={fileQueue.handleDrop}
      onBrowseClick={fileQueue.openFileDialog}
      showDropzone={fileQueue.files.length === 0}
      fileInputNode={
        <input
          type="file"
          multiple
          className="hidden"
          ref={fileQueue.fileInputRef}
          onChange={fileQueue.handleFileInput}
          accept=".jpg,.jpeg,.png,image/jpeg,image/png"
        />
      }
    >
      {fileQueue.files.length > 0 && (
        <div className="w-full bg-surface border border-border rounded-[var(--radius-lg)] p-6 md:p-8 mt-8 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-300">
          
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-xl font-medium text-ink">Files</h2>
            <button 
              onClick={handleReset}
              className="text-sm font-medium text-ink-muted hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              Clear all
            </button>
          </div>

          <div className="flex flex-col gap-3 mb-8">
            {fileQueue.files.map((file) => (
              <ResultCard 
                key={file.id} 
                file={file} 
                onRemove={() => !isComplete && fileQueue.removeFile(file.id)} 
                showSavingsCounter={true} 
              />
            ))}
          </div>
          
          {/* Options Panel */}
          {!isComplete && (
            <div className="bg-canvas rounded-[var(--radius-md)] p-6 mb-8 border border-border">
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium text-ink">WebP Quality</label>
                  <span className="font-mono text-sm text-ink-muted">{quality}%</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="100" 
                  value={quality} 
                  onChange={(e) => setQuality(Number(e.target.value))}
                  disabled={isProcessing}
                  className="w-full accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                />
              </div>
            </div>
          )}

          {/* Action Area */}
          <div className="flex justify-end gap-4 border-t border-border pt-6">
            {!isComplete ? (
              <button
                onClick={handleConvert}
                disabled={isProcessing || fileQueue.files.some(f => f.status === "error")}
                className="bg-primary hover:bg-primary-ink text-surface px-6 py-2.5 rounded-[var(--radius-sm)] font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                {isProcessing ? "Converting..." : "Convert to WebP"}
              </button>
            ) : (
              <button
                onClick={handleDownloadAll}
                className="bg-success text-surface px-6 py-2.5 rounded-[var(--radius-sm)] font-medium transition-colors hover:bg-success/90 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-success focus-visible:ring-offset-2"
              >
                Download All{fileQueue.files.length > 1 ? " as .zip" : ""}
              </button>
            )}
          </div>
        </div>
      )}
    </ToolShell>
  );
}
