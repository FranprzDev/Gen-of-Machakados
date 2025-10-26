
import React from 'react';
import { UploadCloudIcon } from './icons/UploadCloudIcon';

interface FileUploadProps {
  onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileChange }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow border border-gray-200 dark:border-gray-700">
      <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">1. Sube tus PDFs</h2>
      <div className="border-2 border-dashed border-primary-300 dark:border-primary-700 rounded-lg p-8 text-center bg-primary-50 dark:bg-gray-700/50 hover:bg-primary-100 dark:hover:bg-gray-700 transition-colors">
        <label htmlFor="file-upload" className="cursor-pointer">
          <div className="flex flex-col items-center justify-center space-y-2 text-primary-700 dark:text-primary-400">
            <UploadCloudIcon className="w-12 h-12" />
            <span className="font-medium">Haz clic para subir o arrastra y suelta</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">Solo archivos PDF</span>
          </div>
          <input
            id="file-upload"
            name="file-upload"
            type="file"
            className="sr-only"
            accept="application/pdf"
            multiple
            onChange={onFileChange}
          />
        </label>
      </div>
    </div>
  );
};