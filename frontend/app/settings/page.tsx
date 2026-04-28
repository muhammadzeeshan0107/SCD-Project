"use client";

import { User, LogOut, Bell, Shield, Key } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500 mt-1">Manage your account preferences and profile.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-4">
        {/* Settings Navigation Sidebar */}
        <div className="col-span-1 flex flex-col gap-2">
          <button className="flex items-center gap-3 px-4 py-3 bg-violet-50 text-violet-700 rounded-2xl font-bold w-full text-left transition-colors">
            <User className="w-5 h-5" />
            Profile Details
          </button>
          <button className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-2xl font-medium w-full text-left transition-colors">
            <Bell className="w-5 h-5" />
            Notifications
          </button>
          <button className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-2xl font-medium w-full text-left transition-colors">
            <Shield className="w-5 h-5" />
            Privacy
          </button>
          <button className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-2xl font-medium w-full text-left transition-colors">
            <Key className="w-5 h-5" />
            Security
          </button>
          
          <div className="h-px bg-slate-200 my-4"></div>
          
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 hover:text-red-600 rounded-2xl font-bold w-full text-left transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Log Out
          </button>
        </div>

        {/* Profile Card / Content Area */}
        <div className="col-span-1 md:col-span-3">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
            <div className="flex items-start gap-8">
              {/* Avatar Section */}
              <div className="flex flex-col items-center gap-4">
                <div className="w-32 h-32 bg-violet-100 text-violet-600 rounded-full flex items-center justify-center shadow-inner">
                  <User className="w-12 h-12" />
                </div>
                <button className="text-sm font-bold text-violet-600 hover:text-violet-700">Change Avatar</button>
              </div>

              {/* Form Section */}
              <div className="flex-1 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">First Name</label>
                    <input 
                      type="text" 
                      defaultValue="John"
                      className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 w-full outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all font-medium text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Last Name</label>
                    <input 
                      type="text" 
                      defaultValue="Doe"
                      className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 w-full outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all font-medium text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    defaultValue="john@example.com"
                    className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 w-full outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all font-medium text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">New Password</label>
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 w-full outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                  />
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <button className="bg-violet-600 text-white rounded-xl px-8 py-3 font-bold shadow-md shadow-violet-200 hover:bg-violet-700 transition-colors">
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
