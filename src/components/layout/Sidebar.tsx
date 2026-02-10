'use client';

import { type ReactNode } from 'react';
import Link from 'next/link';
import { PanelLeftClose, PanelLeft, X } from 'lucide-react';
import { useSidebar } from './SidebarContext';

interface SidebarProps {
  children: ReactNode;
  header?: ReactNode;
}

export default function Sidebar({ children, header }: SidebarProps) {
  const { isCollapsed, isMobileOpen, toggleCollapsed, closeMobile } = useSidebar();

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={closeMobile}
        />
      )}

      {/* Spacer — pushes main content to the right on desktop to account for fixed sidebar */}
      <div
        className={`hidden lg:block shrink-0 transition-all duration-300 ${isCollapsed ? 'w-17' : 'w-64'}`}
      />

      {/* Sidebar — fixed position so it never scrolls */}
      <aside
        className={`
          fixed top-16 left-0 bottom-0
          bg-white border-r border-slate-200 flex flex-col
          z-40 transition-all duration-300 ease-in-out
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${isCollapsed ? 'lg:w-17' : 'lg:w-64'}
          w-64
        `}
      >
        {/* Collapse toggle bar */}
        <div className={`flex items-center px-3 py-2 border-b border-slate-100 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
          {!isCollapsed && (
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Menu
            </span>
          )}
          {/* Desktop toggle */}
          <button
            onClick={toggleCollapsed}
            className="hidden lg:flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <PanelLeft className="w-5 h-5" /> : <PanelLeftClose className="w-5 h-5" />}
          </button>
          {/* Mobile close */}
          <button
            onClick={closeMobile}
            className="lg:hidden flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Optional header (e.g. loan info) */}
        {header && (
          <div className={`border-b border-slate-200 overflow-hidden transition-all duration-300 ${isCollapsed ? 'lg:hidden' : ''}`}>
            {header}
          </div>
        )}

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto p-2">
          {children}
        </nav>
      </aside>
    </>
  );
}

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
  href?: string;
}

export function SidebarItem({ icon: Icon, label, isActive, onClick, href }: SidebarItemProps) {
  const { isCollapsed, closeMobile } = useSidebar();

  const classes = `
    w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
    ${isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
    ${isCollapsed ? 'lg:justify-center lg:px-0' : ''}
  `;

  const content = (
    <>
      <Icon className="w-5 h-5 shrink-0" />
      <span className={`truncate transition-opacity duration-300 ${isCollapsed ? 'lg:hidden' : ''}`}>
        {label}
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} onClick={closeMobile} title={isCollapsed ? label : undefined}>
        {content}
      </Link>
    );
  }

  return (
    <button
      onClick={() => { closeMobile(); onClick?.(); }}
      className={classes}
      title={isCollapsed ? label : undefined}
    >
      {content}
    </button>
  );
}
