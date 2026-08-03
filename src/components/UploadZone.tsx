import React, { useState, useRef } from 'react';
import { Upload, FileText, Sparkles, CheckCircle2, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { ResearchPaper } from '../types';

interface UploadZoneProps {
  onPaperLoaded: (paper: ResearchPaper) => void;
  samplePapers: ResearchPaper[];
}

export const UploadZone: React.FC<UploadZoneProps> = ({ onPaperLoaded, samplePapers }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await processFile(file);
    }
  };

  const processFile = async (file: File) => {
    if (file.type !== 'application/pdf' && !file.name.endsWith('.pdf')) {
      setUploadError('Please select a valid PDF file (.pdf).');
      return;
    }

    setUploadError(null);
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append('pdfFile', file);

      const response = await fetch('/api/upload-pdf', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to parse PDF.');
      }

      onPaperLoaded(data.paper);
    } catch (err: any) {
      console.error('File upload error:', err);
      setUploadError(err.message || 'Error processing PDF document.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      await processFile(file);
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Primary Drag and Drop Box */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative group cursor-pointer border-2 border-dashed rounded-3xl p-8 sm:p-12 text-center transition-all duration-300 ${
          isDragging
            ? 'border-pink-500 bg-pink-50/80 scale-[1.01]'
            : 'border-pink-200 hover:border-pink-400 bg-gradient-to-b from-white via-pink-50/20 to-amber-50/20 shadow-sm hover:shadow-md'
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".pdf,application/pdf"
          className="hidden"
        />

        <div className="flex flex-col items-center justify-center space-y-4 max-w-md mx-auto">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-pink-200 via-rose-100 to-amber-100 p-0.5 shadow-md shadow-pink-200/50 group-hover:scale-110 transition-transform">
              <div className="w-full h-full bg-white/90 rounded-[14px] flex items-center justify-center text-pink-600">
                {isUploading ? (
                  <Loader2 className="w-8 h-8 animate-spin text-pink-500" />
                ) : (
                  <Upload className="w-8 h-8 text-pink-500 group-hover:-translate-y-1 transition-transform" />
                )}
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 bg-amber-200 text-amber-900 rounded-full p-1 text-xs shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-800">
              {isUploading ? 'Extracting & Parsing Paper...' : 'Upload Research Paper PDF'}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Drag & drop your PDF file here, or{' '}
              <span className="text-pink-600 font-semibold underline underline-offset-2">browse files</span>
            </p>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium">
            <span className="px-2 py-0.5 bg-slate-100 rounded-md">Supports PDF up to 15MB</span>
            <span>•</span>
            <span className="px-2 py-0.5 bg-slate-100 rounded-md">Full Text Extraction</span>
          </div>
        </div>

        {uploadError && (
          <div className="mt-4 p-3 bg-rose-50 border border-rose-200 rounded-2xl flex items-center justify-center gap-2 text-rose-700 text-xs font-medium animate-shake">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{uploadError}</span>
          </div>
        )}
      </div>

      {/* Quick Sample Papers Selection */}
      <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 border border-pink-100/70 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-xl bg-amber-100 text-amber-800">
              <FileText className="w-4 h-4" />
            </span>
            <h4 className="text-sm font-bold text-slate-800">
              Or Try Pre-Loaded Benchmark Papers
            </h4>
          </div>
          <span className="text-[11px] text-slate-500 font-medium hidden sm:inline">
            Click to analyze immediately
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {samplePapers.map((sample) => (
            <div
              key={sample.id}
              onClick={() => onPaperLoaded(sample)}
              className="group p-4 bg-gradient-to-r from-amber-50/40 via-white to-pink-50/40 border border-amber-100/80 hover:border-pink-300 rounded-2xl cursor-pointer hover:shadow-md transition-all flex items-start justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-100 text-amber-800 rounded-md uppercase">
                    Sample Paper
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {sample.pageCount} Pages • {sample.wordCount} Words
                  </span>
                </div>
                <h5 className="text-xs font-bold text-slate-900 group-hover:text-pink-600 transition-colors line-clamp-1">
                  {sample.title}
                </h5>
                <p className="text-[11px] text-slate-500 line-clamp-2">
                  {sample.abstract}
                </p>
              </div>

              <div className="p-2 rounded-xl bg-pink-100/60 group-hover:bg-pink-500 group-hover:text-white text-pink-700 transition-colors shrink-0 self-center">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
