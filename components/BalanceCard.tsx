
'use client';

interface BalanceCardProps {
  balance: number;
  accountNumber: string;
  accountType: string;
}

export default function BalanceCard({ balance, accountNumber, accountType }: BalanceCardProps) {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-blue-100 text-sm">Current Balance</p>
          <h2 className="text-3xl font-bold">${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h2>
        </div>
        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
          <i className="ri-wallet-line text-2xl"></i>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-blue-100 text-xs">Account Number</p>
          <p className="text-sm font-medium">**** **** **** {accountNumber.slice(-4)}</p>
        </div>
        <div>
          <p className="text-blue-100 text-xs">Account Type</p>
          <p className="text-sm font-medium">{accountType}</p>
        </div>
      </div>
    </div>
  );
}
