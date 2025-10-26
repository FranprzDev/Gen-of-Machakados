
import { PDFDocument } from 'pdf-lib';
import type { StagedPart, UploadedFile } from '../types';

/**
 * Parses a page range string (e.g., "1-3, 5, 8-10") into an array of numbers.
 * @param rangeStr The string to parse.
 * @param maxPage The total number of pages in the PDF for validation.
 * @returns A sorted array of unique page numbers.
 * @throws An error if the range string is invalid.
 */
export const parsePageRanges = (rangeStr: string, maxPage: number): number[] => {
  const pages = new Set<number>();
  const parts = rangeStr.split(',').map(part => part.trim());

  if (rangeStr.trim() === '') {
    throw new Error('El rango de páginas no puede estar vacío.');
  }

  for (const part of parts) {
    if (!part) continue;

    if (part.includes('-')) {
      const [startStr, endStr] = part.split('-').map(s => s.trim());
      const start = parseInt(startStr, 10);
      const end = parseInt(endStr, 10);

      if (isNaN(start) || isNaN(end) || start <= 0 || end > maxPage || start > end) {
        throw new Error(`Rango inválido "${part}". Las páginas deben estar entre 1 y ${maxPage}.`);
      }

      for (let i = start; i <= end; i++) {
        pages.add(i);
      }
    } else {
      const page = parseInt(part, 10);
      if (isNaN(page) || page <= 0 || page > maxPage) {
        throw new Error(`Número de página inválido "${part}". La página debe estar entre 1 y ${maxPage}.`);
      }
      pages.add(page);
    }
  }

  return Array.from(pages).sort((a, b) => a - b);
};


/**
 * Generates a single PDF by merging pages from multiple source PDFs.
 * @param stagedParts An array of parts to include in the final PDF.
 * @param uploadedFiles The master list of uploaded files to retrieve file data from.
 * @returns A Uint8Array containing the bytes of the generated PDF.
 */
export const generateMashupPdf = async (stagedParts: StagedPart[], uploadedFiles: UploadedFile[]): Promise<Uint8Array> => {
  const finalPdfDoc = await PDFDocument.create();
  const sourcePdfCache: { [key: string]: PDFDocument } = {};

  const getSourceDoc = async (file: File): Promise<PDFDocument> => {
    if (sourcePdfCache[file.name]) {
      return sourcePdfCache[file.name];
    }
    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    sourcePdfCache[file.name] = pdfDoc;
    return pdfDoc;
  };
  
  for (const part of stagedParts) {
    const uploadedFile = uploadedFiles.find(f => f.id === part.sourceId);
    if (!uploadedFile) {
        console.warn(`Source file not found for part: ${part.sourceName}. Skipping.`);
        continue;
    }

    const sourceDoc = await getSourceDoc(uploadedFile.file);
    
    // pdf-lib uses 0-indexed pages, so we subtract 1
    const pagesToCopy = part.pages.map(p => p - 1); 

    const copiedPages = await finalPdfDoc.copyPages(sourceDoc, pagesToCopy);
    copiedPages.forEach(page => {
      finalPdfDoc.addPage(page);
    });
  }

  return finalPdfDoc.save();
};