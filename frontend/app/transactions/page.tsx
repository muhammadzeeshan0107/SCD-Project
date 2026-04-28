"use client";

import { useState } from 'react';
import { Filter, Coffee, ShoppingBag, Car, Trash2, Search, Plus, X } from 'lucide-react';

const initialExpenses = [
  { id: 1, title: 'Starbucks', category: 'Dining', date: 'June 12, 2024', time: '09:41 AM', amount: 5.50, status: 'Completed', icon: Coffee },
  { id: 2, title: 'Whole Foods', category: 'Groceries', date: 'June 11, 2024', time: '04:20 PM', amount: 120.00, status: 'Completed', icon: ShoppingBag },
  { id: 3, title: 'Uber Rides', category: 'Transport', date: 'June 10, 2024', time: '11:15 PM', amount: 15.00, status: 'Pending', icon: Car },
];

export default function TransactionsPage() {
  const [expenses, setExpenses] = useState(initialExpenses);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newExpense, setNewExpense] = useState({ title: '', category: 'Dining', amount: '' });

  const handleDelete = (id: number) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
  };

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExpense.title || !newExpense.amount) return;

    const expense = {
      id: Date.now(),
      title: newExpense.title,
      category: newExpense.category,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      amount: parseFloat(newExpense.amount),
      status: 'Completed',
      icon: newExpense.category === 'Transport' ? Car : newExpense.category === 'Groceries' ? ShoppingBag : Coffee,
    };

    setExpenses([expense, ...expenses]);
    setIsModalOpen(false);
    setNewExpense({ title: '', category: 'Dining', amount: '' });
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Transactions</h1>
          <p className="text-slate-500 mt-1">Review your recent expenses and income.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative hidden md:block">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 text-sm w-64"
            />
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-violet-600 px-4 py-2 rounded-xl text-white hover:bg-violet-700 font-bold text-sm transition-colors shadow-md shadow-violet-200"
          >
            <Plus className="w-4 h-4" />
            Add Expense
          </button>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
              <th className="py-4 px-6 font-semibold text-slate-500 text-sm w-[40%]">Transaction</th>
              <th className="py-4 px-6 font-semibold text-slate-500 text-sm">Date & Time</th>
              <th className="py-4 px-6 font-semibold text-slate-500 text-sm">Status</th>
              <th className="py-4 px-6 font-semibold text-slate-500 text-sm text-right">Amount</th>
              <th className="py-4 px-6 font-semibold text-slate-500 text-sm w-16"></th>
            </tr>
          </thead>
          <tbody>
            {expenses.length === 0 && (
              <tr>
                <td colSpan={5} className="py-8 text-center text-slate-500">No transactions found. Add one!</td>
              </tr>
            )}
            {expenses.map((expense) => {
              const Icon = expense.icon;
              return (
                <tr key={expense.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors group">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-blue-50 text-blue-500 p-3 rounded-2xl">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{expense.title}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{expense.category}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-sm font-medium text-slate-700">{expense.date}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{expense.time}</div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      expense.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'
                    }`}>
                      {expense.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <span className="font-bold text-slate-900">-${expense.amount.toFixed(2)}</span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button 
                      onClick={() => handleDelete(expense.id)}
                      className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 transition-all p-2 rounded-lg hover:bg-red-50"
                      title="Delete expense"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] p-8 w-full max-w-md shadow-2xl relative">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600"
            >
              <X className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Add Expense</h2>
            
            <form onSubmit={handleAddExpense} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Title</label>
                <input 
                  type="text" 
                  required
                  value={newExpense.title}
                  onChange={(e) => setNewExpense({...newExpense, title: e.target.value})}
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-slate-900 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                  placeholder="e.g. Starbucks"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Category</label>
                  <select 
                    value={newExpense.category}
                    onChange={(e) => setNewExpense({...newExpense, category: e.target.value})}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-slate-900 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all appearance-none"
                  >
                    <option value="Dining">Dining</option>
                    <option value="Groceries">Groceries</option>
                    <option value="Transport">Transport</option>
                    <option value="Shopping">Shopping</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Amount</label>
                  <input 
                    type="number" 
                    step="0.01"
                    min="0"
                    required
                    value={newExpense.amount}
                    onChange={(e) => setNewExpense({...newExpense, amount: e.target.value})}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-slate-900 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                    placeholder="0.00"
                  />
                </div>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-violet-600 text-white rounded-xl py-4 mt-6 font-bold shadow-md shadow-violet-200 hover:bg-violet-700 transition-colors"
              >
                Save Expense
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
