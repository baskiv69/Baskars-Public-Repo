'use client';

import { useState, useEffect } from 'react';
import Header from '../components/Header';
import BalanceCard from '../components/BalanceCard';
import ExcelUploader from '../components/ExcelUploader';
import TransactionList from '../components/TransactionList';
import QuickStats from '../components/QuickStats';
import BankSettings from '../components/BankSettings';

interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'credit' | 'debit';
  category: string;
  balance: number;
}

export default function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [hasData, setHasData] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [bankName, setBankName] = useState('Bank of America');
  const [bankLogo, setBankLogo] = useState<string | null>(null);

  useEffect(() => {
    const savedBankName = localStorage.getItem('bankName');
    const savedBankLogo = localStorage.getItem('bankLogo');
    
    if (savedBankName) {
      setBankName(savedBankName);
    }
    if (savedBankLogo) {
      setBankLogo(savedBankLogo);
    }
  }, []);

  const handleDataLoaded = (newTransactions: Transaction[]) => {
    setTransactions(newTransactions);
    setHasData(true);
  };

  const handleSettingsUpdate = (newName: string, newLogo: string | null) => {
    setBankName(newName);
    setBankLogo(newLogo);
    
    localStorage.setItem('bankName', newName);
    if (newLogo) {
      localStorage.setItem('bankLogo', newLogo);
    } else {
      localStorage.removeItem('bankLogo');
    }
  };

  const currentBalance = transactions.length > 0 
    ? transactions[transactions.length - 1].balance 
    : 0;

  const accountInfo = {
    accountNumber: '1234567890123456',
    accountType: 'Checking Account'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        bankName={bankName}
        bankLogo={bankLogo}
        onSettingsClick={() => setShowSettings(true)}
      />
      
      <main className="px-6 py-8">
        <div className="max-w-7xl mx-auto">
          {!hasData ? (
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Welcome to {bankName}</h1>
                <p className="text-gray-600">Upload your Excel transaction file to get started with your banking dashboard</p>
              </div>
              <ExcelUploader onDataLoaded={handleDataLoaded} />
            </div>
          ) : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <BalanceCard 
                    balance={currentBalance}
                    accountNumber={accountInfo.accountNumber}
                    accountType={accountInfo.accountType}
                  />
                </div>
                <div className="flex items-center justify-center">
                  <button
                    onClick={() => {
                      setTransactions([]);
                      setHasData(false);
                    }}
                    className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap cursor-pointer flex items-center space-x-2"
                  >
                    <i className="ri-upload-line"></i>
                    <span>Upload New File</span>
                  </button>
                </div>
              </div>

              <QuickStats transactions={transactions} />

              <TransactionList transactions={transactions} />
            </div>
          )}
        </div>
      </main>

      {showSettings && (
        <BankSettings
          currentName={bankName}
          currentLogo={bankLogo}
          onSettingsUpdate={handleSettingsUpdate}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}