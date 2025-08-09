'use client';

import { useState, useRef } from 'react';

interface BankSettingsProps {
  currentName: string;
  currentLogo: string | null;
  onSettingsUpdate: (name: string, logo: string | null) => void;
  onClose: () => void;
}

export default function BankSettings({ currentName, currentLogo, onSettingsUpdate, onClose }: BankSettingsProps) {
  const [bankName, setBankName] = useState(currentName);
  const [logoPreview, setLogoPreview] = useState<string | null>(currentLogo);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target?.result as string;
          setLogoPreview(result);
        };
        reader.readAsDataURL(file);
      } else {
        alert('Please upload an image file (PNG, JPG, etc.)');
      }
    }
  };

  const handleSave = () => {
    onSettingsUpdate(bankName, logoPreview);
    onClose();
  };

  const handleRemoveLogo = () => {
    setLogoPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Bank Settings</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 cursor-pointer"
          >
            <i className="ri-close-line text-xl"></i>
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bank Name
            </label>
            <input
              type="text"
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter bank name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bank Logo
            </label>
            
            {logoPreview ? (
              <div className="mb-4">
                <div className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                  <img
                    src={logoPreview}
                    alt="Logo preview"
                    className="w-12 h-12 object-contain rounded"
                  />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">Logo uploaded</p>
                  </div>
                  <button
                    onClick={handleRemoveLogo}
                    className="w-8 h-8 flex items-center justify-center text-red-500 hover:text-red-700 cursor-pointer"
                  >
                    <i className="ri-delete-bin-line"></i>
                  </button>
                </div>
              </div>
            ) : (
              <div className="mb-4">
                <div className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                    <i className="ri-bank-line text-white text-xl"></i>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">Default icon</p>
                  </div>
                </div>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="hidden"
            />
            
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer flex items-center justify-center space-x-2"
            >
              <i className="ri-upload-line"></i>
              <span>Upload Logo</span>
            </button>
            <p className="text-xs text-gray-500 mt-1">Supports PNG, JPG, GIF files</p>
          </div>
        </div>

        <div className="flex space-x-3 mt-8">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}