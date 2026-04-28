"use client";

import { Calendar, ShoppingBag, Utensils, Zap, Car, Download } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export default function AnalyticsPage() {
  const data = [
    { name: 'Housing', value: 4000, color: '#3b82f6' }, // blue
    { name: 'Food', value: 3000, color: '#ec4899' },    // pink
    { name: 'Transport', value: 1500, color: '#f97316' }, // orange
    { name: 'Utilities', value: 1000, color: '#a855f7' }, // purple
  ];

  const categories = [
    { id: 1, name: 'Shopping', transactions: 12, amount: '$1,200', icon: ShoppingBag, colorClass: 'bg-blue-50 text-blue-500' },
    { id: 2, name: 'Dining', transactions: 8, amount: '$850', icon: Utensils, colorClass: 'bg-pink-50 text-pink-500' },
    { id: 3, name: 'Transport', transactions: 15, amount: '$450', icon: Car, colorClass: 'bg-orange-50 text-orange-500' },
    { id: 4, name: 'Utilities', transactions: 3, amount: '$300', icon: Zap, colorClass: 'bg-purple-50 text-purple-500' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Analytics</h1>
          <p className="text-slate-500 mt-1">Detailed breakdown of your spending habits.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white border border-slate-200 rounded-xl p-1 flex">
            {['April', 'May', 'June', 'July'].map(month => (
              <button 
                key={month} 
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${month === 'June' ? 'bg-violet-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                {month}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-slate-700 hover:bg-slate-50 font-medium text-sm transition-colors">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
        {/* Chart Section */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 flex flex-col">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Spending by Category</h2>
          <div className="relative flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  innerRadius={90}
                  outerRadius={130}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: any) => `$${value}`}
                  contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Centered Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-sm text-slate-400 font-medium">Total Spent</span>
              <span className="text-3xl font-extrabold text-slate-900 mt-1">$9,500</span>
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Category Details</h2>
          <div className="flex flex-col gap-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <div key={category.id} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl ${category.colorClass}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900">{category.name}</span>
                      <span className="text-sm text-slate-400 mt-0.5">{category.transactions} transactions</span>
                    </div>
                  </div>
                  <span className="font-bold text-slate-900 text-lg">{category.amount}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}