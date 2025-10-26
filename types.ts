
export interface UploadedFile {
  id: string;
  file: File;
  pageCount: number;
  rangeInput: string;
}

export interface StagedPart {
  id: string;
  sourceId: string;
  sourceName: string;
  range: string;
  pages: number[]; // 1-based page numbers
}

export interface Notification {
  message: string;
  type: 'success' | 'error';
}
