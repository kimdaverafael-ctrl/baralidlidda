import React from 'react';

export default function AdministrativeSidebar({ role = "Super Administrator", workspace = "Lidlidda Central" }) {
  return (
    <aside className="sidebar-nav w-[var(--sidebar-width)] h-screen flex flex-col overflow-hidden border-r border-brand-navy/20">
      <div className="p-6 border-b border-brand-navy/30 flex items-center space-x-3">
        <img 
          src="/images/lidlidda-seal.webp" 
          alt="Municipality of Lidlidda Seal" 
          className="h-10 w-auto object-contain"
        />
        <div>
          <div className="font-bold text-h4-size leading-none">BaraAction</div>
          <div className="text-support-size opacity-80">{workspace}</div>
          <div className="text-support-size font-medium opacity-90">{role}</div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-8">
        <div>
          <h3 className="text-support-size font-semibold opacity-50 uppercase tracking-wider mb-4">Modules</h3>
          <ul className="space-y-1">
            <li className="flex items-center px-3 py-2 bg-brand-navy/10 border-l-2 border-brand-gold rounded-md text-body-size font-medium">
              <span className="mr-3">📊</span> Municipal Overview
            </li>
            <li className="flex items-center px-3 py-2 text-body-size hover:bg-brand-navy/5 transition-colors cursor-pointer">
              <span className="mr-3">📁</span> Complaint Management
            </li>
            <li className="flex items-center px-3 py-2 text-body-size hover:bg-brand-navy/5 transition-colors cursor-pointer">
              <span className="mr-3">📈</span> Analytics & Reports
            </li>
            <li className="flex items-center px-3 py-2 text-body-size hover:bg-brand-navy/5 transition-colors cursor-pointer">
              <span className="mr-3">👥</span> Barangay Administration
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-support-size font-semibold opacity-50 uppercase tracking-wider mb-4">Account</h3>
          <ul className="space-y-1">
            <li className="flex items-center px-3 py-2 text-body-size hover:bg-brand-navy/5 transition-colors cursor-pointer">
              <span className="mr-3">⚙️</span> Settings
            </li>
            <li className="flex items-center px-3 py-2 text-body-size hover:bg-brand-navy/5 transition-colors cursor-pointer">
              <span className="mr-3">🚪</span> Sign Out
            </li>
          </ul>
        </div>
      </nav>
    </aside>
  );
}
