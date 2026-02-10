import React from 'react';

export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <div>
              <h1 className="text-lg font-semibold text-slate-900">UW AI Assistant</h1>
              <p className="text-xs text-slate-500 -mt-0.5">Business Loan Underwriting</p>
            </div>
          </div>

          {/* User */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium text-slate-900">Rahul Sharma</p>
              <p className="text-xs text-slate-500">Senior Underwriter</p>
            </div>
            <div className="w-9 h-9 bg-slate-200 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-slate-600">RS</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
