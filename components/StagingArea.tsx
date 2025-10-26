
import React from 'react';
import type { StagedPart } from '../types';
import { DownloadIcon } from './icons/DownloadIcon';
import { FileIcon } from './icons/FileIcon';
import { LoaderIcon } from './icons/LoaderIcon';
import { Trash2Icon } from './icons/Trash2Icon';

interface StagingAreaProps {
  stagedParts: StagedPart[];
  onRemovePart: (id: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

export const StagingArea: React.FC<StagingAreaProps> = ({ stagedParts, onRemovePart, onGenerate, isLoading }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow space-y-4 h-fit border border-gray-200 dark:border-gray-700">
      <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300">2. Área de Preparación</h2>
      <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg min-h-[200px] p-4 space-y-3">
        {stagedParts.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500 dark:text-gray-400">Las páginas que añadas aparecerán aquí.</p>
          </div>
        ) : (
          stagedParts.map((part, index) => (
            <div key={part.id} className="bg-primary-50 dark:bg-gray-700/60 p-3 rounded-md flex items-center justify-between animate-fade-in">
              <div className="flex items-center space-x-3">
                <span className="text-sm font-bold text-primary-700 dark:text-primary-200 bg-primary-200 dark:bg-primary-800/70 rounded-full h-6 w-6 flex items-center justify-center">{index + 1}</span>
                <FileIcon className="h-5 w-5 text-primary-600 dark:text-primary-400 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-800 dark:text-gray-200 text-sm truncate" title={part.sourceName}>{part.sourceName}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Páginas: {part.range}</p>
                </div>
              </div>
              <button
                onClick={() => onRemovePart(part.id)}
                className="text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors p-1"
                aria-label="Eliminar parte"
              >
                <Trash2Icon className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>
      <button
        onClick={onGenerate}
        disabled={isLoading || stagedParts.length === 0}
        className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed dark:focus:ring-offset-gray-800 dark:disabled:bg-gray-500"
      >
        {isLoading ? (
          <LoaderIcon className="h-5 w-5 animate-spin"/>
        ) : (
          <DownloadIcon className="h-5 w-5" />
        )}
        <span>{isLoading ? 'Generando...' : 'Generar y Descargar PDF'}</span>
      </button>
    </div>
  );
};