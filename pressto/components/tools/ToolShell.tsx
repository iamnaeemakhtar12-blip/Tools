"use client";

import React from "react";
import { UploadCloud } from "lucide-react";

export interface ToolShellProps {
  title?: string;
  description?: string;
  isDragActive?: boolean;
  onDragOver?: (e: React.DragEvent) => void;
  onDragLeave?: (e: React.DragEvent) => void;
  onDrop?: (e: React.DragEvent) => void;
  onBrowseClick?: () => void;
  fileInputNode?: React.ReactNode;
  showDropzone?: boolean;
  children?: React.ReactNode;
}

export function ToolShell({
  title,
  description,
  isDragActive,
  onDragOver,
  onDragLeave,
  onDrop,
  onBrowseClick,
  fileInputNode,
  showDropzone = true,
  children,
}: ToolShellProps) {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-12 flex flex-col items-center motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-300 ease-out">
      {title && (
        <div className="w-full text-center mb-8">
          <h1 className="font-display text-4xl md:text-5xl font-medium text-ink mb-4">
            {title}
          </h1>
          {description && (
            <p className="text-lg text-ink-muted max-w-xl mx-auto">
              {description}
            </p>
          )}
        </div>
      )}

      {showDropzone && (
        <div 
          className={`w-full bg-surface border-2 border-dashed rounded-[var(--radius-lg)] p-12 flex flex-col items-center justify-center min-h-[300px] transition-all duration-200 ease-out cursor-pointer group shadow-sm focus-within:ring-2 focus-within:ring-primary focus-within:outline-none ${isDragActive ? "border-primary bg-primary/5 scale-[1.02]" : "border-border hover:border-primary"}`}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onClick={onBrowseClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onBrowseClick?.();
            }
          }}
        >
          <div className={`mb-4 transition-transform duration-200 ease-out text-primary/80 ${isDragActive ? "-translate-y-2 text-primary scale-110" : "group-hover:-translate-y-1 group-hover:text-primary"}`}>
            <UploadCloud className="w-12 h-12" strokeWidth={1.5} />
          </div>
          <p className="text-lg font-medium text-ink mb-1">Drop a file here</p>
          <p className="text-sm text-ink-muted">
            or{" "}
            <span 
              className="text-primary hover:text-primary-ink font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1"
            >
              click to browse
            </span>
          </p>
          {fileInputNode}
        </div>
      )}

      {children}
    </div>
  );
}
