'use client';

import { Menu } from 'lucide-react';
import { useSidebar } from './SidebarContext';

export default function Header() {
  const { toggleMobileOpen, toggleCollapsed } = useSidebar();

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="px-4 lg:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Left: Hamburger + Logo */}
          <div className="flex items-center gap-3">
            {/* Hamburger — mobile: opens drawer, desktop: toggles collapse */}
            <button
              onClick={() => {
                if (window.innerWidth < 1024) {
                  toggleMobileOpen();
                } else {
                  toggleCollapsed();
                }
              }}
              className="flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="w-9 h-9 bg-linear-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-semibold text-slate-900">UW AI Assistant</h1>
              <p className="text-xs text-slate-500 -mt-0.5">Business Loan Underwriting</p>
            </div>
          </div>

          {/* User */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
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
