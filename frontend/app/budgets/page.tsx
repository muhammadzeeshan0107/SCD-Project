"use client";

import { Calendar, Car, ShoppingCart, CheckCircle2, AlertCircle } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

export default function BudgetsPage() {
  const chartData = [
    { name: 'Week 1', value: 2000 },
    { name: 'Week 2', value: 2500 },
    { name: 'Week 3', value: 1800 },
    { name: 'Week 4', value: 3200 },
    { name: 'Week 5', value: 4167 },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Budgets</h1>
          <p className="text-slate-500 mt-1">Manage your budget limits and track progress.</p>
        </div>
        <button className="flex items-center gap-2 bg-violet-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-violet-700 transition-colors shadow-md shadow-violet-200">
          Create Budget
        </button>
      </div>

      {/* Massive Header & Chart - Desktop Adapted */}
      <div className="bg-violet-600 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between shadow-xl shadow-violet-200 gap-8">
        <div className="text-white shrink-0">
          <p className="text-violet-200 font-medium mb-2 flex items-center gap-2">
            <Calendar className="w-4 h-4"/> June Budget Usage
          </p>
          <h2 className="text-6xl font-extrabold tracking-tight">$4,167.56</h2>
          <p className="text-violet-200 mt-4 text-sm max-w-[200px] leading-relaxed">
            You have used 65% of your total monthly budget.
          </p>
        </div>

        <div className="w-full h-[200px] flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '1rem', border: 'none', backgroundColor: '#ffffff', color: '#000000', fontWeight: 'bold' }}
                cursor={{ stroke: 'rgba(255,255,255,0.2)', strokeWidth: 2 }}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#ffffff" 
                strokeWidth={4} 
                dot={{ r: 4, fill: '#ffffff', strokeWidth: 0 }}
                activeDot={{ r: 8, fill: '#ffffff', stroke: '#8b5cf6', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Main Content Area Grid */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
        {/* Tabs */}
        <div className="flex items-center gap-8 border-b border-slate-100 pb-4 mb-8">
          <button className="text-violet-600 font-bold text-sm border-b-2 border-violet-600 pb-4 -mb-[17px]">CATEGORIES</button>
          <button className="text-slate-400 font-bold text-sm pb-4 -mb-[17px] hover:text-slate-600 transition-colors">MERCHANTS</button>
        </div>

        {/* Progress Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="bg-slate-50/50 rounded-3xl p-6 border border-slate-100 hover:border-slate-200 transition-colors">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="bg-pink-100 text-pink-500 p-3 rounded-2xl">
                  <Car className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Transportation</h3>
                  <p className="text-sm text-slate-500 mt-0.5">$20 Per day average</p>
                </div>
              </div>
              <div className="text-right">
                <div className="font-extrabold text-slate-900 text-xl">$500</div>
                <div className="text-xs text-slate-400 font-medium">of $1000</div>
              </div>
            </div>
            
            <div className="w-full bg-slate-200 rounded-full h-3 mb-4">
              <div className="bg-pink-500 h-3 rounded-full w-[50%] transition-all duration-500"></div>
            </div>

            <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-3 py-2 rounded-xl w-max">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-xs font-bold">On track</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-50/50 rounded-3xl p-6 border border-slate-100 hover:border-slate-200 transition-colors">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 text-blue-500 p-3 rounded-2xl">
                  <ShoppingCart className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Groceries</h3>
                  <p className="text-sm text-slate-500 mt-0.5">$35 Per day average</p>
                </div>
              </div>
              <div className="text-right">
                <div className="font-extrabold text-slate-900 text-xl">$850</div>
                <div className="text-xs text-slate-400 font-medium">of $1000</div>
              </div>
            </div>
            
            <div className="w-full bg-slate-200 rounded-full h-3 mb-4">
              <div className="bg-blue-500 h-3 rounded-full w-[85%] transition-all duration-500"></div>
            </div>

            <div className="flex items-center gap-2 text-orange-600 bg-orange-50 px-3 py-2 rounded-xl w-max">
              <AlertCircle className="w-4 h-4" />
              <span className="text-xs font-bold">Nearing limit</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
