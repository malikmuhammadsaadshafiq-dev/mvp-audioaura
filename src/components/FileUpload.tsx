"use client";

import { useState, useRef } from "react";
import { Upload, FileJson, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileUploadProps {
  onFileParsed: (data: any[]) => void;
  onError: (error: string) => void;
}

export function FileUpload({ onFileParsed, onError }: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.name.endsWith(".json")) {
      onError("Please upload a JSON file");
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      onError("File too large (max 50MB)");
      return;
    }

    setFileName(file.name);
    setIsLoading(true);

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const text = evt.target?.result as string;
        const data = JSON.parse(text);
        if (!Array.isArray(data)) {
          throw new Error("Invalid format: expected array of streaming records");
        }
        onFileParsed(data);
      } catch (err) {
        onError(err instanceof Error ? err.message : "Failed to parse file");
      } finally {
        setIsLoading(false);
      }
    };
    reader.onerror = () => {
      onError("Failed to read file");
      setIsLoading(false);
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const clearFile = () => {
    setFileName(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => {
        e.preventDefault();
        setDragActive(true);
      }}
      onDragLeave={() => setDragActive(false)}
      className={cn(
        "relative border-2 border-dashed rounded-lg p-8 transition-colors duration-150",
        dragActive
          ? "border-accent bg-accent/10"
          : "border-border-default bg-bg-raised hover:border-border-strong",
        isLoading && "opacity-50 pointer-events-none"
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".json"
        onChange={handleChange}
        className="hidden"
        id="file-input"
      />
      
      <label
        htmlFor="file-input"
        className="flex flex-col items-center gap-3 cursor-pointer"
      >
        {isLoading ? (
          <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        ) : fileName ? (
          <>
            <FileJson className="w-8 h-8 text-accent" />
            <div className="flex items-center gap-2">
              <span className="text-text-primary font-medium">{fileName}</span>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  clearFile();
                }}
                className="p-1 hover:bg-bg-hover rounded"
              >
                <X className="w-4 h-4 text-text-secondary" />
              </button>
            </div>
            <span className="text-text-secondary text-sm">Click to change file</span>
          </>
        ) : (
          <>
            <Upload className="w-8 h-8 text-text-secondary" />
            <div className="text-center">
              <p className="text-text-primary font-medium mb-1">
                Drop your Spotify Extended Streaming History JSON
              </p>
              <p className="text-text-secondary text-sm">
                or click to browse (max 50MB)
              </p>
            </div>
          </>
        )}
      </label>
    </div>
  );
}