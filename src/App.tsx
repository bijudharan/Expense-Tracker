import React, { useEffect, useState } from 'react';
import { Calculator, TrendingDown } from 'lucide-react';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { ExpenseSummary } from './components/ExpenseSummary';
import { useExpenses } from './hooks/useExpenses';
import { Auth } from './components/Auth'; // <-- Import Auth
import { supabase } from './utils/supabaseClient'; // <-- Import supabase

function App() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Check for user on mount
    supabase.auth.getUser().then(({ data }) => setUser(data.user));

    // Listen for auth changes
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const {
    expenses,
    addExpense,
    deleteExpense,
    getTotalAmount,
    getExpensesByCategory
  } = useExpenses();

  if (!user) {
    return <Auth />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-3 rounded-xl">
                <Calculator className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">ExpenseTracker</h1>
                <p className="text-gray-600">Take control of your spending</p>
              </div>
            </div>
            {/* <div className="hidden sm:flex items-center gap-2 text-gray-500">
              <TrendingDown className="w-5 h-5" />
              <span className="text-sm font-medium">Smart Financial Management</span>
            </div> */}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <ExpenseSummary
          totalAmount={getTotalAmount()}
          expenseCount={expenses.length}
          categoryTotals={getExpensesByCategory()}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Expense Form */}
          <div className="lg:col-span-1">
            <ExpenseForm onAddExpense={addExpense} />
          </div>

          {/* Expenses List */}
          <div className="lg:col-span-2">
            <ExpenseList
              expenses={expenses}
              onDeleteExpense={deleteExpense}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-500">
            <p className="text-sm">© Expense Tracker All rights reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;