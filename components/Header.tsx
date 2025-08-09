
'use client';

interface HeaderProps {
  bankName: string;
  bankLogo: string | null;
  onSettingsClick: () => void;
}

export default function Header({ bankName, bankLogo, onSettingsClick }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {bankLogo ? (
              <img
                src={bankLogo}
                alt="Bank logo"
                className="w-24 h-24 object-contain rounded-lg"
              />
            ) : (
              <div className="w-24 h-24 bg-blue-600 rounded-lg flex items-center justify-center">
                <i className="ri-bank-line text-white text-4xl"></i>
              </div>
            )}
            <h1 className="text-2xl font-bold text-gray-900">{bankName}</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={onSettingsClick}
              className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-300 transition-colors"
            >
              <i className="ri-settings-line text-gray-600"></i>
            </button>
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer">
              <i className="ri-notification-line text-gray-600"></i>
            </div>
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer">
              <i className="ri-user-line text-gray-600"></i>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
