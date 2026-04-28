"use client";

import { Car, Coffee, ShoppingCart, TrendingUp, DollarSign, Target } from 'lucide-react';

const topSpendingItems = [
  { icon: Car, name: "Transport", amount: "$120" },
  { icon: ShoppingCart, name: "Groceries", amount: "$350" },
  { icon: Coffee, name: "Dining", amount: "$150" },
  { icon: Car, name: "Gas", amount: "$80" },
];

const monthlyBudgetCards = [
  { title: 'Groceries', value: '$870.00', subtitle: 'Used 58% this month' },
  { title: 'Transport', value: '$430.00', subtitle: 'Used 43% this month' },
  { title: 'Dining Out', value: '$510.00', subtitle: 'Used 68% this month' },
  { title: 'Shopping', value: '$290.00', subtitle: 'Used 36% this month' },
];

export default function DashboardPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-violet-600 text-white rounded-3xl p-6 shadow-lg flex flex-col justify-between">
          <div>
            <p className="text-violet-200 text-sm font-medium">Today's Balance</p>
            <h2 className="text-4xl font-extrabold mt-2">$180.75</h2>
          </div>
          <div className="mt-8 flex items-center gap-2 text-violet-200 text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>+2.4% from yesterday</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 col-span-2 flex flex-col justify-between">
          <div>
            <p className="text-slate-500 text-sm font-medium">March Savings</p>
            <h2 className="text-4xl font-extrabold text-slate-900 mt-2">$7,456.00</h2>
          </div>
          
          <div className="mt-8 grid grid-cols-2 gap-8">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm font-medium text-slate-600">
                <span className="flex items-center gap-2"><Target className="w-4 h-4 text-blue-500"/> Income Goal</span>
                <span className="text-blue-600 font-bold">74%</span>
              </div>
              <div className="h-3 rounded-full bg-blue-50">
                <div className="h-3 rounded-full bg-blue-500" style={{ width: '74%' }} />
              </div>
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between text-sm font-medium text-slate-600">
                <span className="flex items-center gap-2"><DollarSign className="w-4 h-4 text-pink-500"/> Expense Cap</span>
                <span className="text-pink-600 font-bold">45%</span>
              </div>
              <div className="h-3 rounded-full bg-pink-50">
                <div className="h-3 rounded-full bg-pink-500" style={{ width: '45%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Two Column Layout for the rest */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Monthly Budget - Spans 2 cols */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xl font-bold text-slate-900">Monthly Budget</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {monthlyBudgetCards.map((card) => (
              <div key={card.title} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <h4 className="text-slate-500 font-medium">{card.title}</h4>
                <p className="mt-2 text-3xl font-extrabold text-slate-900">{card.value}</p>
                <p className="mt-3 text-sm text-slate-400 font-medium">{card.subtitle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Spending */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900">Top Spending</h3>
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col gap-4">
            {topSpendingItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="bg-pink-50 text-pink-500 p-3 rounded-xl">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-bold text-slate-700">{item.name}</span>
                  </div>
                  <span className="font-bold text-slate-900">{item.amount}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
