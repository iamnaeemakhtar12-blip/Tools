"use client";

import React, { useState, useRef, useEffect } from "react";
import { ToolShell } from "@/components/tools/ToolShell";
import { useFileQueue } from "@/lib/hooks/useFileQueue";
import { downloadResult } from "@/lib/utils/download";
import { ResultCard } from "@/components/tools/ResultCard";

export default function PhotoEditorPage() {
  const fileQueue = useFileQueue({
    accept: [".jpg", ".jpeg", ".png", ".webp", "image/jpeg", "image/png", "image/webp"],
    maxSizeMB: 25,
    maxFiles: 1, // Only 1 file at a time for editor
  });

  const [settings, setSettings] = useState({
    brightness: 100,
    contrast: 100,
    saturation: 100,
    rotate: 0,
  });

  const [imgSrc, setImgSrc] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  
  const workerRef = useRef<Worker | null>(null);

  // Read the selected file to a data URL for the UI preview
  useEffect(() => {
    if (fileQueue.files.length > 0 && fileQueue.files[0].status === "queued" && !isComplete) {
      const file = fileQueue.files[0].file;
      const reader = new FileReader();
      reader.addEventListener("load", () => setImgSrc(reader.result?.toString() || ""));
      reader.readAsDataURL(file);
    } else if (fileQueue.files.length === 0) {
      setImgSrc("");
      setSettings({ brightness: 100, contrast: 100, saturation: 100, rotate: 0 });
    }
  }, [fileQueue.files, isComplete]);

  const handleApplyEdits = async () => {
    if (fileQueue.files.length === 0) return;
    
    setIsProcessing(true);
    const targetFile = fileQueue.files[0];
    fileQueue.updateFile(targetFile.id, { status: "processing", progress: 0 });

    if (!workerRef.current) {
      workerRef.current = new Worker(new URL('@/lib/workers/editor.worker.ts', import.meta.url));
    }

    const worker = workerRef.current;
    
    await new Promise<void>((resolve) => {
      worker.onmessage = (e) => {
        const { success, blob, error } = e.data;
        if (success) {
          fileQueue.updateFile(targetFile.id, { 
            status: "done", 
            progress: 100, 
            resultBlob: blob,
            finalSize: blob.size
          });
        } else {
          fileQueue.updateFile(targetFile.id, { status: "error", errorMessage: error });
        }
        resolve();
      };

      worker.postMessage({ 
        file: targetFile.file, 
        settings
      });
    });

    setIsProcessing(false);
    setIsComplete(true);
  };

  const handleDownload = () => {
    const doneFile = fileQueue.files.find(f => f.status === "done" && f.resultBlob);
    if (doneFile) {
      const baseName = doneFile.file.name.replace(/\.[^/.]+$/, "");
      const ext = doneFile.file.name.split('.').pop();
      downloadResult(doneFile.resultBlob!, `${baseName}_edited.${ext}`);
    }
  };

  const handleReset = () => {
    fileQueue.clearQueue();
    setIsProcessing(false);
    setIsComplete(false);
  };

  // Generate dynamic CSS for the preview image
  const previewStyle = {
    filter: `brightness(${settings.brightness}%) contrast(${settings.contrast}%) saturate(${settings.saturation}%)`,
    transform: `rotate(${settings.rotate}deg)`,
    transition: "transform 0.2s ease-in-out, filter 0.2s ease-in-out",
  };

  return (
    <ToolShell
      title="Photo Editor Online Free"
      description="Adjust brightness, contrast, and saturation locally in your browser."
      isDragActive={fileQueue.isDragActive}
      onDragOver={fileQueue.handleDragOver}
      onDragLeave={fileQueue.handleDragLeave}
      onDrop={fileQueue.handleDrop}
      onBrowseClick={fileQueue.openFileDialog}
      showDropzone={fileQueue.files.length === 0}
      fileInputNode={
        <input
          type="file"
          className="hidden"
          ref={fileQueue.fileInputRef}
          onChange={fileQueue.handleFileInput}
          accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        />
      }
    >
      {fileQueue.files.length > 0 && !isComplete && (
        <div className="w-full max-w-4xl bg-surface border border-border rounded-[var(--radius-lg)] p-6 md:p-8 mt-8 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-300">
          
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-xl font-medium text-ink">Editor</h2>
            <button 
              onClick={handleReset}
              className="text-sm font-medium text-ink-muted hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              Cancel
            </button>
          </div>
          
          <div className="flex flex-col md:flex-row gap-8">
            {/* Preview Area */}
            <div className="flex-1 bg-canvas rounded-[var(--radius-md)] p-6 border border-border flex flex-col items-center justify-center min-h-[400px] overflow-hidden">
              {imgSrc && (
                <img
                  alt="Editor preview"
                  src={imgSrc}
                  style={previewStyle}
                  className="max-h-[400px] max-w-full object-contain origin-center"
                />
              )}
            </div>

            {/* Controls Area */}
            <div className="w-full md:w-80 flex flex-col gap-6">
              {/* Brightness */}
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium text-ink">Brightness</label>
                  <span className="font-mono text-xs text-ink-muted">{settings.brightness}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="200" 
                  value={settings.brightness} 
                  onChange={(e) => setSettings({...settings, brightness: Number(e.target.value)})}
                  className="w-full accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                />
              </div>

              {/* Contrast */}
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium text-ink">Contrast</label>
                  <span className="font-mono text-xs text-ink-muted">{settings.contrast}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="200" 
                  value={settings.contrast} 
                  onChange={(e) => setSettings({...settings, contrast: Number(e.target.value)})}
                  className="w-full accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                />
              </div>

              {/* Saturation */}
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium text-ink">Saturation</label>
                  <span className="font-mono text-xs text-ink-muted">{settings.saturation}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="200" 
                  value={settings.saturation} 
                  onChange={(e) => setSettings({...settings, saturation: Number(e.target.value)})}
                  className="w-full accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                />
              </div>

              {/* Rotate */}
              <div className="pt-4 border-t border-border">
                <label className="block text-sm font-medium text-ink mb-3">Rotate</label>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setSettings({...settings, rotate: (settings.rotate - 90) % 360})}
                    className="flex-1 bg-surface border border-border hover:border-primary text-ink text-sm font-medium py-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors"
                  >
                    -90°
                  </button>
                  <button 
                    onClick={() => setSettings({...settings, rotate: (settings.rotate + 90) % 360})}
                    className="flex-1 bg-surface border border-border hover:border-primary text-ink text-sm font-medium py-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors"
                  >
                    +90°
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end items-center border-t border-border mt-8 pt-6">
             <button
               onClick={handleApplyEdits}
               disabled={isProcessing}
               className="bg-primary hover:bg-primary-ink text-surface px-6 py-2.5 rounded-[var(--radius-sm)] font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
             >
               {isProcessing ? "Processing..." : "Apply Edits"}
             </button>
          </div>
        </div>
      )}

      {isComplete && fileQueue.files.length > 0 && (
        <div className="w-full bg-surface border border-border rounded-[var(--radius-lg)] p-6 md:p-8 mt-8 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-xl font-medium text-ink">Result</h2>
            <button 
              onClick={handleReset}
              className="text-sm font-medium text-ink-muted hover:text-ink transition-colors"
            >
              Start Over
            </button>
          </div>

          <div className="mb-8">
             <ResultCard 
                file={fileQueue.files[0]} 
                onRemove={() => handleReset()} 
                showSavingsCounter={false}
              />
          </div>

          <div className="flex justify-end border-t border-border pt-6">
             <button
                onClick={handleDownload}
                className="bg-success text-surface px-6 py-2.5 rounded-[var(--radius-sm)] font-medium transition-colors hover:bg-success/90 flex items-center gap-2"
              >
                Download Edited Photo
              </button>
          </div>
        </div>
      )}
    </ToolShell>
  );
}
