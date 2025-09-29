'use client';

import { useState } from 'react';
// This assumes you have a file at `app/components/PdfUploader.tsx`
import { PdfUploader } from './components/PdfUploader';
import { Button } from '@/components/ui/button';

export default function Home() {
  // State to hold the uploaded file object
  const [pdfFile, setPdfFile] = useState<File | null>(null);

  return (
    <main className="container mx-auto p-4 sm:p-8 flex flex-col items-center">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold tracking-tight">NovoSign</h1>
      </div>

      {/* This is a conditional render.
        - If `pdfFile` is null (no file uploaded yet), it shows the PdfUploader.
        - If `pdfFile` has a value, it shows the success message.
      */}
      {!pdfFile ? (
        <PdfUploader onFileSelect={setPdfFile} />
      ) : (
        <div className="text-center p-8 border-2 border-dashed rounded-lg max-w-lg w-full">
          <h2 className="text-2xl font-semibold text-green-600">File Uploaded Successfully!</h2>
          <p className="mt-2 text-gray-700">
            You have selected: <span className="font-medium">{pdfFile.name}</span>
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Size: {(pdfFile.size / 1024).toFixed(2)} KB
          </p>
          <Button onClick={() => setPdfFile(null)} className="mt-6">
            Upload Another File
          </Button>
        </div>
      )}
    </main>
  );
}

