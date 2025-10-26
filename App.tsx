
import React, { useState, useCallback, useEffect } from 'react';
import { PDFDocument } from 'pdf-lib';
import type { UploadedFile, StagedPart, Notification } from './types';
import { FileIcon } from './components/icons/FileIcon';
import { LoaderIcon } from './components/icons/LoaderIcon';
import { SunIcon } from './components/icons/SunIcon';
import { MoonIcon } from './components/icons/MoonIcon';
import { FileUpload } from './components/FileUpload';
import { PdfCard } from './components/PdfCard';
import { StagingArea } from './components/StagingArea';
import { generateMashupPdf, parsePageRanges } from './services/pdfService';

export default function App() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [stagedParts, setStagedParts] = useState<StagedPart[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [notification, setNotification] = useState<Notification | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);
  
  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    const newFiles: UploadedFile[] = [];
    for (const file of Array.from(files)) {
      if (file.type !== 'application/pdf') {
        showNotification(`El archivo "${file.name}" no es un PDF y fue omitido.`, 'error');
        continue;
      }
      try {
        const fileBuffer = await file.arrayBuffer();
        const pdfDoc = await PDFDocument.load(fileBuffer);
        const pageCount = pdfDoc.getPageCount();
        newFiles.push({
          id: `${file.name}-${Date.now()}`,
          file,
          pageCount,
          rangeInput: '',
        });
      } catch (error) {
        showNotification(`Error al cargar "${file.name}". Podría estar corrupto.`, 'error');
      }
    }

    setUploadedFiles(prev => [...prev, ...newFiles]);
  };

  const updateRangeInput = (id: string, value: string) => {
    setUploadedFiles(files =>
      files.map(f => (f.id === id ? { ...f, rangeInput: value } : f))
    );
  };

  const removeFile = (id: string) => {
    setUploadedFiles(files => files.filter(f => f.id !== id));
    setStagedParts(parts => parts.filter(p => p.sourceId !== id));
  };
  
  const addPagesToStage = (id: string) => {
    const fileInfo = uploadedFiles.find(f => f.id === id);
    if (!fileInfo) return;

    try {
      const pages = parsePageRanges(fileInfo.rangeInput, fileInfo.pageCount);
      if (pages.length === 0) {
        showNotification('Por favor, introduce un rango de páginas válido.', 'error');
        return;
      }
      
      const newPart: StagedPart = {
        id: `${fileInfo.id}-${Date.now()}`,
        sourceId: fileInfo.id,
        sourceName: fileInfo.file.name,
        range: fileInfo.rangeInput,
        pages
      };
      
      setStagedParts(prev => [...prev, newPart]);
      showNotification(`Páginas ${fileInfo.rangeInput} de ${fileInfo.file.name} añadidas.`, 'success');
      updateRangeInput(id, ''); // Clear input after adding

    } catch (error) {
        if(error instanceof Error) {
            showNotification(error.message, 'error');
        } else {
            showNotification('Ocurrió un error desconocido al procesar los rangos de páginas.', 'error');
        }
    }
  };

  const removeStagedPart = (id: string) => {
    setStagedParts(parts => parts.filter(p => p.id !== id));
  };

  const handleGeneratePdf = async () => {
    if (stagedParts.length === 0) {
      showNotification('Por favor, añade algunas páginas al área de preparación primero.', 'error');
      return;
    }
    setIsLoading(true);
    try {
      const pdfBytes = await generateMashupPdf(stagedParts, uploadedFiles);
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `machacado_${Date.now()}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showNotification('¡PDF generado con éxito!', 'success');
      setStagedParts([]); // Clear staging area after success
    } catch (error) {
      console.error('Failed to generate PDF:', error);
      showNotification('Ocurrió un error al generar el PDF.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 font-sans text-gray-800 dark:text-gray-200 transition-colors duration-300">
      {notification && (
        <div className={`fixed top-5 right-5 z-50 p-4 rounded-lg shadow-lg text-white ${notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
          {notification.message}
        </div>
      )}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <FileIcon className="h-8 w-8 text-primary-700"/>
            <h1 className="text-2xl font-bold text-primary-800 dark:text-primary-200 tracking-tight">
              Generador de Machacados
            </h1>
          </div>
          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
            aria-label="Alternar modo oscuro"
          >
            {isDarkMode ? <SunIcon className="h-6 w-6 text-yellow-400" /> : <MoonIcon className="h-6 w-6 text-gray-700" />}
          </button>
        </div>
      </header>
      <main className="container mx-auto p-4 sm:p-6 lg:p-8 flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Uploads and Controls */}
          <div className="space-y-6">
            <FileUpload onFileChange={handleFileChange} />
            
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 border-b border-gray-300 dark:border-gray-600 pb-2">PDFs Subidos</h2>
              {uploadedFiles.length === 0 ? (
                <div className="text-center py-10 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
                  <p className="text-gray-500 dark:text-gray-400">Tus PDFs subidos aparecerán aquí.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {uploadedFiles.map(file => (
                    <PdfCard 
                      key={file.id} 
                      fileInfo={file} 
                      onAddRange={addPagesToStage}
                      onRemove={removeFile}
                      onRangeChange={updateRangeInput}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Staging Area */}
          <StagingArea 
            stagedParts={stagedParts}
            onRemovePart={removeStagedPart}
            onGenerate={handleGeneratePdf}
            isLoading={isLoading}
          />
        </div>
      </main>
       <footer className="bg-white dark:bg-gray-800 py-4 border-t border-gray-200 dark:border-gray-700">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 dark:text-gray-400 text-sm">
              <p>&copy; {new Date().getFullYear()} Generador de Machacados. Todos los derechos reservados.</p>
          </div>
      </footer>
       {isLoading && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl flex items-center space-x-4">
            <LoaderIcon className="h-8 w-8 animate-spin text-primary-600" />
            <span className="text-lg font-medium text-gray-700 dark:text-gray-300">Generando tu PDF...</span>
          </div>
        </div>
      )}
    </div>
  );
}