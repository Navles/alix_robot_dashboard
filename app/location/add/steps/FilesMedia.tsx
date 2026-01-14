"use client";

import React, { useState } from 'react';
import { useLocation } from '../LocationContext';
import { Upload, X, FileText, Image as ImageIcon, ArrowRight, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function FilesMedia() {
  const { formData, updateFormData, nextStep, prevStep, setIsLoading, isLoading } = useLocation();
  const [dragActive, setDragActive] = useState<{ [key: string]: boolean }>({});
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'files3d' | 'files2d' | 'filesChecklist') => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      updateFormData({ [type]: [...formData[type], ...newFiles] });
    }
  };

  const removeFile = (index: number, type: 'files3d' | 'files2d' | 'filesChecklist') => {
    const updatedFiles = [...formData[type]];
    updatedFiles.splice(index, 1);
    updateFormData({ [type]: updatedFiles });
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

  const UploadSection = ({
    title,
    type,
    files,
    formats
  }: {
    title: string;
    type: 'files3d' | 'files2d' | 'filesChecklist';
    files: File[];
    formats: string[];
  }) => (
    <div className="space-y-4">
      <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">{title}</h3>
      <div
        className={`relative border-2 border-dashed rounded-[2.5rem] p-4 transition-all duration-300 flex flex-col items-center justify-center text-center group ${dragActive[type] ? 'border-blue-500 bg-blue-50/50' : 'border-slate-200 bg-slate-50/30'
          }`}
        onDragOver={(e) => { e.preventDefault(); setDragActive(prev => ({ ...prev, [type]: true })); }}
        onDragLeave={() => setDragActive(prev => ({ ...prev, [type]: false }))}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(prev => ({ ...prev, [type]: false }));
          if (e.dataTransfer.files) {
            const newFiles = Array.from(e.dataTransfer.files);
            updateFormData({ [type]: [...formData[type], ...newFiles] });
          }
        }}
      >
        <input
          type="file"
          multiple
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={(e) => handleFileChange(e, type)}
        />
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Upload className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-left">
            <p className="text-sm font-bold text-slate-700">Click or Drag to Upload</p>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{formats.join(', ')}</p>
          </div>
        </div>
      </div>

      {files.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {files.map((file, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-xl shadow-sm group">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  {file.type.includes('image') ? <ImageIcon className="w-4 h-4 text-blue-500" /> : <FileText className="w-4 h-4 text-blue-500" />}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-bold text-slate-700 truncate">{file.name}</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{(file.size / 1024).toFixed(1)} KB</span>
                </div>
              </div>
              <button onClick={() => removeFile(index, type)} className="p-2 text-slate-300 hover:text-red-500 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-10">
      <div className="space-y-8">
        <UploadSection
          title="3D Model Files (Multiple)"
          type="files3d"
          files={formData.files3d}
          formats={['GLB', 'GLTF', 'OBJ', 'FBX']}
        />

        <UploadSection
          title="2D Map File (Multiple)"
          type="files2d"
          files={formData.files2d}
          formats={['PNG', 'JPG', 'SVG', 'PDF']}
        />

        <UploadSection
          title="Checklist (Multiple)"
          type="filesChecklist"
          files={formData.filesChecklist}
          formats={['PDF', 'XLSX', 'DOCX']}
        />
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
            {isLoading ? 'Uploading...' : 'Save and Continue'}
            {!isLoading && <ArrowRight className="w-4 h-4 animate-pulse" />}
          </button>
        </div>
      </div>
    </div>
  );
}
