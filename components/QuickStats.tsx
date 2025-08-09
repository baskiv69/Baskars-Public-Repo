
'use client';

interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'credit' | 'debit';
  category: string;
  balance: number;
}

interface QuickStatsProps {
  transactions: Transaction[];
}

export default function QuickStats({ transactions }: QuickStatsProps) {
  const thisMonth = new Date();
  const thisMonthTransactions = transactions.filter(t => {
    const transactionDate = new Date(t.date);
    return transactionDate.getMonth() === thisMonth.getMonth() && 
           transactionDate.getFullYear() === thisMonth.getFullYear();
  });

  const monthlyIncome = thisMonthTransactions
    .filter(t => t.type === 'credit')
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyExpenses = thisMonthTransactions
    .filter(t => t.type === 'debit')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalTransactions = transactions.length;
  const averageTransaction = transactions.length > 0 
    ? transactions.reduce((sum, t) => sum + t.amount, 0) / transactions.length 
    : 0;

  const stats = [
    {
      title: 'Monthly Income',
      value: `$${monthlyIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      icon: 'ri-arrow-down-line',
      color: 'green',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Monthly Expenses',
      value: `$${monthlyExpenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      icon: 'ri-arrow-up-line',
      color: 'red',
      bgColor: 'bg-red-50',
      textColor: 'text-red-600'
    },
    {
      title: 'Total Transactions',
      value: totalTransactions.toString(),
      icon: 'ri-file-list-line',
      color: 'blue',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Average Transaction',
      value: `$${averageTransaction.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      icon: 'ri-calculator-line',
      color: 'purple',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
            <div className={`w-12 h-12 ${stat.bgColor} rounded-full flex items-center justify-center`}>
              <i className={`${stat.icon} text-xl ${stat.textColor}`}></i>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
