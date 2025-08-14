import { useState, useEffect } from 'react';
import { Expense } from '../types/expense';
import { supabase } from '../utils/supabaseClient'; // <-- Import Supabase

export const useExpenses = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  // Load expenses from Supabase on mount
  useEffect(() => {
    const fetchExpenses = async () => {
      const { data, error } = await supabase.from('expenses').select('*').order('date', { ascending: false });
      if (error) {
        console.error('Error fetching expenses:', error);
        setExpenses([]);
      } else {
        setExpenses(data || []);
      }
    };
    fetchExpenses();
  }, []);

  const addExpense = async (newExpense: Omit<Expense, 'id' | 'createdAt'>) => {
    const { data, error } = await supabase.from('expenses').insert([
      {
        ...newExpense,
        amount: parseFloat(String(newExpense.amount)),
        createdAt: new Date().toISOString()
      }
    ]).select();
    if (error) {
      console.error('Error adding expense:', error);
      return;
    }
    if (data && data.length > 0) {
      setExpenses(prev => [data[0], ...prev]);
    }
  };

  const deleteExpense = async (id: string) => {
    const { error } = await supabase.from('expenses').delete().eq('id', id);
    if (error) {
      console.error('Error deleting expense:', error);
      return;
    }
    setExpenses(prev => prev.filter(expense => expense.id !== id));
  };

  const getTotalAmount = () => {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
  };

  const getExpensesByCategory = () => {
    const categoryTotals: Record<string, number> = {};
    expenses.forEach(expense => {
      categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount;
    });
    return categoryTotals;
  };

  return {
    expenses,
    addExpense,
    deleteExpense,
    getTotalAmount,
    getExpensesByCategory
  };
};