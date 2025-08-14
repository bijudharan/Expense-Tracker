import React from 'react';
import { TrendingUp, DollarSign, Calendar, PieChart } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

interface ExpenseSummaryProps {
  totalAmount: number;
  expenseCount: number;
  categoryTotals: Record<string, number>;
}

export const ExpenseSummary: React.FC<ExpenseSummaryProps> = ({ 
  totalAmount, 
  expenseCount,
  categoryTotals 
}) => {
  const topCategory = Object.entries(categoryTotals).reduce(
    (max, [category, amount]) => amount > max.amount ? { category, amount } : max,
    { category: 'None', amount: 0 }
  );

  const currentMonth = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Total Spending */}
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-600 text-sm font-medium mb-1">Total Spent</p>
            <p className="text-2xl font-bold text-blue-900">{formatCurrency(totalAmount)}</p>
          </div>
          <div className="bg-blue-500 p-3 rounded-lg">
            <DollarSign className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      {/* Expense Count */}
      <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-600 text-sm font-medium mb-1">Total Expenses</p>
            <p className="text-2xl font-bold text-green-900">{expenseCount}</p>
          </div>
          <div className="bg-green-500 p-3 rounded-lg">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      {/* Average per Expense */}
      <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-600 text-sm font-medium mb-1">Average Expense</p>
            <p className="text-2xl font-bold text-purple-900">
              {formatCurrency(expenseCount > 0 ? totalAmount / expenseCount : 0)}
            </p>
          </div>
          <div className="bg-purple-500 p-3 rounded-lg">
            <Calendar className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      {/* Top Category */}
      <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border border-orange-200 hover:shadow-lg transition-all duration-300">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-orange-600 text-sm font-medium mb-1">Top Category</p>
            <p className="text-lg font-bold text-orange-900 truncate">{topCategory.category}</p>
            <p className="text-sm text-orange-700">{formatCurrency(topCategory.amount)}</p>
          </div>
          <div className="bg-orange-500 p-3 rounded-lg">
            <PieChart className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};