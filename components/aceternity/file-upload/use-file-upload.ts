import { useEffect, useRef, useState } from "react";
import { useDropzone } from "react-dropzone";

export const useFileUpload = ({ onChange, defaultFiles }: {
  onChange?: (files: File[]) => void;
  placeholder?: string;
  defaultFiles?: File[];
  disabled?: boolean;
  max?: number;
}) => {
const fileInputRef = useRef<HTMLInputElement>(null);
const [files, setFiles] = useState<File[]>([]);
useEffect(() => {
    if (defaultFiles) setFiles(defaultFiles);
  }, [defaultFiles]);
const handleFileChange = (newFiles: File[]) => {
    setFiles((prevFiles) => [...prevFiles, ...newFiles]);
    if (onChange) {
      onChange(newFiles);
    }
  };
const handleClick = () => {
    fileInputRef.current?.click();
  };
const { getRootProps, isDragActive } = useDropzone({ multiple: false, noClick: true, onDrop: handleFileChange, onDropRejected: (_error) => {} });
  return { fileInputRef, files, setFiles, handleFileChange, handleClick, getRootProps, isDragActive };
};
