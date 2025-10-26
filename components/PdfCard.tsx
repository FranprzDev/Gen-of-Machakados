
import React from 'react';
import type { UploadedFile } from '../types';
import { FileIcon } from './icons/FileIcon';
import { PlusCircleIcon } from './icons/PlusCircleIcon';
import { Trash2Icon } from './icons/Trash2Icon';

interface PdfCardProps {
  fileInfo: UploadedFile;
  onAddRange: (id: string) => void;
  onRemove: (id: string) => void;
  onRangeChange: (id: string, value: string) => void;
}

export const PdfCard: React.FC<PdfCardProps> = ({ fileInfo, onAddRange, onRemove, onRangeChange }) => {
  const { id, file, pageCount, rangeInput } = fileInfo;
  
  const handleAddRange = (e: React.FormEvent) => {
    e.preventDefault();
    onAddRange(id);
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 transition-shadow hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <FileIcon className="h-6 w-6 text-primary-500 dark:text-primary-400 flex-shrink-0" />
          <div>
            <p className="font-semibold text-gray-800 dark:text-gray-200 break-all">{file.name}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{pageCount} páginas</p>
          </div>
        </div>
        <button
          onClick={() => onRemove(id)}
          className="text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors p-1"
          aria-label="Eliminar archivo"
        >
          <Trash2Icon className="h-5 w-5" />
        </button>
      </div>
      <form onSubmit={handleAddRange} className="mt-4 flex items-center space-x-2">
        <input
          type="text"
          value={rangeInput}
          onChange={(e) => onRangeChange(id, e.target.value)}
          placeholder="ej. 1-3, 5, 8-10"
          className="flex-grow w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 text-sm bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100 dark:placeholder-gray-400"
        />
        <button
          type="submit"
          className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors dark:focus:ring-offset-gray-800"
          aria-label="Añadir páginas a la preparación"
        >
          <PlusCircleIcon className="h-5 w-5" />
          <span>Añadir</span>
        </button>
      </form>
    </div>
  );
};