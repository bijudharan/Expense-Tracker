import React, { useState } from 'react';
import { Plus, DollarSign, Tag, FileText, Calendar } from 'lucide-react';
import { ExpenseFormData, EXPENSE_CATEGORIES } from '../types/expense';
import { supabase } from '../utils/supabaseClient';

interface ExpenseFormProps {
  onAddExpense?: (expense: Omit<import('../types/expense').Expense, 'id' | 'createdAt'>) => void;
}

export const ExpenseForm: React.FC<ExpenseFormProps> = ({ onAddExpense }) => {
  const [formData, setFormData] = useState<ExpenseFormData>({
    amount: '',
    category: '',
    description: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!formData.amount || !formData.category || !formData.date) return;

  setIsSubmitting(true);

  // Get current logged in user
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    alert("You must be logged in to add an expense.");
    setIsSubmitting(false);
    return;
  }

  // Insert into Supabase with user id
  const { data, error } = await supabase.from('expenses').insert([
    {
      id: user.id, // This is required by your RLS policy
      amount: parseFloat(formData.amount),
      category: formData.category,
      description: formData.description || `${formData.category} expense`,
      date: formData.date
    }
  ]);

  if (error) {
    alert('Error adding expense: ' + error.message);
  } else {
    if (onAddExpense) {
      onAddExpense({
        amount: parseFloat(formData.amount),
        category: formData.category,
        description: formData.description || `${formData.category} expense`,
        date: formData.date
      });
    }
    setFormData({
      amount: '',
      category: '',
      description: '',
      date: new Date().toISOString().split('T')[0]
    });
  }
  setIsSubmitting(false);
};


  const handleInputChange = (field: keyof ExpenseFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Add New Expense
        </h2>
      </div>
      
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-gray-500" />
              Amount *
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={formData.amount}
              onChange={(e) => handleInputChange('amount', e.target.value)}
              placeholder="0.00"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-lg font-medium"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
              <Tag className="w-4 h-4 text-gray-500" />
              Category *
            </label>
            <select
              value={formData.category}
              onChange={(e) => handleInputChange('category', e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              required
            >
              <option value="">Select category</option>
              {EXPENSE_CATEGORIES.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
            <FileText className="w-4 h-4 text-gray-500" />
            Description
          </label>
          <input
            type="text"
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            placeholder="What was this expense for?"
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-500" />
            Date *
          </label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => handleInputChange('date', e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            required
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting || !formData.amount || !formData.category}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-6 rounded-lg font-semibold
                   disabled:opacity-50 disabled:cursor-not-allowed
                   hover:from-blue-700 hover:to-blue-800 
                   transform hover:scale-[1.02] active:scale-[0.98]
                   transition-all duration-200 flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <Plus className="w-5 h-5" />
              Add Expense
            </>
          )}
        </button>
      </form>
    </div>
  );
};