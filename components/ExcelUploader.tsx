
'use client';

import { useState, useRef } from 'react';
import * as XLSX from 'xlsx';

interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'credit' | 'debit';
  category: string;
  balance: number;
}

interface ExcelUploaderProps {
  onDataLoaded: (transactions: Transaction[]) => void;
}

export default function ExcelUploader({ onDataLoaded }: ExcelUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileRead = (file: File) => {
    setIsLoading(true);
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        const transactions: Transaction[] = jsonData.map((row: any, index) => ({
          id: `txn_${index + 1}`,
          date: row.Date || row.date || new Date().toISOString().split('T')[0],
          description: row.Description || row.description || row.Memo || 'Transaction',
          amount: Math.abs(parseFloat(row.Amount || row.amount || 0)),
          type: (parseFloat(row.Amount || row.amount || 0) >= 0 ? 'credit' : 'debit') as 'credit' | 'debit',
          category: row.Category || row.category || 'General',
          balance: parseFloat(row.Balance || row.balance || 0)
        }));

        onDataLoaded(transactions);
        setIsLoading(false);
      } catch (error) {
        console.error('Error reading Excel file:', error);
        setIsLoading(false);
      }
    };

    reader.readAsArrayBuffer(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileRead(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileRead(files[0]);
    }
  };

  return (
    <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-8">
      <div
        className={`text-center ${isDragging ? 'border-blue-500 bg-blue-50' : ''}`}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onDragEnter={() => setIsDragging(true)}
        onDragLeave={() => setIsDragging(false)}
      >
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <i className="ri-file-excel-line text-2xl text-green-600"></i>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload Excel File</h3>
        <p className="text-gray-600 mb-4">
          Drag and drop your transaction Excel file here, or click to browse
        </p>
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isLoading}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
        >
          {isLoading ? 'Processing...' : 'Choose File'}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={handleFileSelect}
          className="hidden"
        />
        <p className="text-xs text-gray-500 mt-2">
          Supports Excel (.xlsx, .xls) and CSV files
        </p>
      </div>
    </div>
  );
}
