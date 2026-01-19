"use client";

import React, { useState } from 'react';
import { useLocation } from '../LocationContext';
import { Upload, X, FileText, Image as ImageIcon, ArrowRight, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function FilesMedia() {
  const { formData, updateFormData, nextStep, prevStep, setIsLoading, isLoading } = useLocation();
  const [dragActive, setDragActive] = useState(false);
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      updateFormData({ files: [...formData.files, ...newFiles] });
    }
  };

  const removeFile = (index: number) => {
    const updatedFiles = [...formData.files];
    updatedFiles.splice(index, 1);
    updateFormData({ files: updatedFiles });
  };

  const handleNext = async () => {
    setIsLoading(true);
    try {
      // API call simulation for file upload
      await new Promise(resolve => setTimeout(resolve, 1500));
      nextStep();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-10">
      <div className="space-y-6">
        <div 
          className={`relative border-2 border-dashed rounded-[2.5rem] p-16 transition-all duration-300 flex flex-col items-center justify-center text-center group ${
            dragActive ? 'border-blue-500 bg-blue-50/50' : 'border-slate-200 bg-slate-50/30'
          }`}
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => { e.preventDefault(); setDragActive(false); /* Handle drop */ }}
        >
          <input 
            type="file" 
            multiple 
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={handleFileChange}
          />
          <div className="w-20 h-20 bg-blue-100 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <Upload className="w-10 h-10 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 tracking-tight">Upload Building Maps & Images</h3>
          <p className="text-slate-400 mt-2 font-medium max-w-xs">Drag and drop your files here or click to browse</p>
          <div className="mt-8 flex gap-4 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <span>PNG</span>
            <span>JPG</span>
            <span>PDF</span>
            <span>SVG</span>
          </div>
        </div>

        {formData.files.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {formData.files.map((file, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl shadow-sm group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center">
                    {file.type.includes('image') ? <ImageIcon className="w-5 h-5 text-blue-500" /> : <FileText className="w-5 h-5 text-blue-500" />}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-700 truncate max-w-[150px]">{file.name}</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{(file.size / 1024).toFixed(1)} KB</span>
                  </div>
                </div>
                <button onClick={() => removeFile(index)} className="p-2 text-slate-300 hover:text-red-500 transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-4 pt-8 border-t border-slate-100">
        <button 
          onClick={prevStep}
          className="text-slate-400 font-bold hover:text-slate-600 transition-colors uppercase tracking-widest text-xs flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button
            onClick={handleNext}
            disabled={isLoading}
            className="w-full md:w-auto flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {isLoading ? 'Uploading...' : 'Next'}
            {!isLoading && <ArrowRight className="w-4 h-4 animate-pulse" />}
          </button>
        </div>
      </div>
    </div>
  );
}
