import React, { useState } from "react";
import { useLocation } from "../LocationContext";
import {
  Upload,
  X,
  FileText,
  Image as ImageIcon,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Select } from "@/components/common/Select";
import { Snackbar, Alert } from "@mui/material";

type FileCategory = "files3d" | "files2d" | "filesChecklist";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export default function FilesMedia() {
  const {
    formData,
    updateFormData,
    nextStep,
    prevStep,
    setIsLoading,
    isLoading,
  } = useLocation();
  const [selectedType, setSelectedType] = useState<FileCategory>("files3d");
  const [dragActive, setDragActive] = useState(false);
  const [showError, setShowError] = useState(false);
  const router = useRouter();

  const handleFiles = (files: File[]) => {
    const validFiles: File[] = [];
    let hasInvalidFile = false;

    files.forEach((file) => {
      if (file.size <= MAX_FILE_SIZE) {
        validFiles.push(file);
      } else {
        hasInvalidFile = true;
      }
    });

    if (hasInvalidFile) {
      setShowError(true);
    }

    if (validFiles.length > 0) {
      updateFormData({
        [selectedType]: [...formData[selectedType], ...validFiles],
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(Array.from(e.target.files));
    }
  };

  const removeFile = (index: number, type: FileCategory) => {
    const updatedFiles = [...formData[type]];
    updatedFiles.splice(index, 1);
    updateFormData({ [type]: updatedFiles });
  };

  const handleNext = async () => {
    setIsLoading(true);
    try {
      // API call simulation for file upload
      await new Promise((resolve) => setTimeout(resolve, 1500));
      nextStep();
    } finally {
      setIsLoading(false);
    }
  };

  const FileList = ({
    title,
    files,
    type,
  }: {
    title: string;
    files: File[];
    type: FileCategory;
  }) => {
    if (files.length === 0) return null;
    return (
      <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-500">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-1">
          {title}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {files.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-50 transition-colors">
                  {file.type.includes("image") ? (
                    <ImageIcon className="w-5 h-5 text-blue-500" />
                  ) : (
                    <FileText className="w-5 h-5 text-blue-500" />
                  )}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-bold text-slate-700 truncate">
                    {file.name}
                  </span>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    {(file.size / 1024).toFixed(1)} KB
                  </span>
                </div>
              </div>
              <button
                onClick={() => removeFile(index, type)}
                className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-10">
      <div className="space-y-8">
        {/* Upload Interface */}
        <div className="grid grid-cols-1 gap-6">
          {/* File Type Dropdown */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Select File Type
            </label>
            <Select
              name="fileType"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as FileCategory)}
              options={[
                { label: "3D Model Files", value: "files3d" },
                { label: "2D Map Files", value: "files2d" },
                { label: "Checklists", value: "filesChecklist" },
              ]}
            />
          </div>

          {/* File Upload */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Upload File
            </label>

            <div
              className={`relative border-2 border-dashed rounded-2xl p-6 transition-all duration-300 flex flex-col items-center justify-center text-center group min-h-[120px]
        ${dragActive ? "border-blue-500 bg-blue-50/50" : "border-slate-200 bg-slate-50/30"}
      `}
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                if (e.dataTransfer.files) {
                  handleFiles(Array.from(e.dataTransfer.files));
                }
              }}
            >
              <input
                type="file"
                multiple
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={handleFileChange}
              />

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm">
                  <Upload className="w-6 h-6 text-blue-600" />
                </div>

                <div className="text-left">
                  <p className="text-sm font-bold text-slate-700">
                    Click or Drag to Upload
                  </p>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.15em]">
                    {selectedType === "files3d" && "GLB, GLTF, OBJ, FBX"}
                    {selectedType === "files2d" && "PNG, JPG, SVG, PDF"}
                    {selectedType === "filesChecklist" && "PDF, XLSX, DOCX"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Categorized File Display */}
        <div className="space-y-8 pt-4">
          <FileList
            title="3D Model Files"
            files={formData.files3d}
            type="files3d"
          />
          <FileList
            title="2D Map Files"
            files={formData.files2d}
            type="files2d"
          />
          <FileList
            title="Checklists"
            files={formData.filesChecklist}
            type="filesChecklist"
          />
        </div>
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
            className="w-full md:w-auto flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg shadow-blue-600/20 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {isLoading ? "Uploading..." : "Save and Continue"}
            {!isLoading && <ArrowRight className="w-4 h-4 animate-pulse" />}
          </button>
        </div>
      </div>

      <Snackbar
        open={showError}
        autoHideDuration={4000}
        onClose={() => setShowError(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={() => setShowError(false)}
          severity="error"
          variant="filled"
          sx={{ width: "100%" }}
        >
          The file should be in 5 mb
        </Alert>
      </Snackbar>
    </div>
  );
}
