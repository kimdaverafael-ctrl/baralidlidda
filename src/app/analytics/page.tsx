import React from 'react';
import { BarChart3, PieChart, TrendingUp, Users } from 'lucide-react';

// Chart Palette from Section 17
// Institutional Blue: #2346A0
// Municipal Navy: #10184A
// Muted Blue: #7691CA
// Heritage Gold: #D2A52C
// Agricultural Green: #28734A
// Muted Slate: #8995A8
// Municipal Red: #B4232D

export default function AnalyticsDashboard() {
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="sidebar-nav w-[var(--sidebar-width)] h-screen flex flex-col overflow-hidden border-r border-brand-navy/20">
        <div className="p-6 border-b border-brand-navy/30 flex items-center space-x-3">
          <img src="/images/lidlidda-seal.webp" alt="Municipality of Lidlidda Seal" className="h-10 w-auto object-contain" />
          <div>
            <div className="font-bold text-h4-size leading-none">BaraAction</div>
            <div className="text-support-size opacity-80">Lidlidda Central</div>
            <div className="text-support-size font-medium opacity-90">Super Administrator</div>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-8">
          <div>
            <h3 className="text-support-size font-semibold opacity-50 uppercase tracking-wider mb-4">Modules</h3>
            <ul className="space-y-1">
              <li className="flex items-center px-3 py-2 text-body-size hover:bg-brand-navy/5 transition-colors cursor-pointer">
                <span className="mr-3">📁</span> Complaint Management
              </li>
              <li className="flex items-center px-3 py-2 bg-brand-navy/10 border-l-2 border-brand-gold rounded-md text-body-size font-medium">
                <span className="mr-3">📈</span> Analytics & Reports
              </li>
            </ul>
          </div>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="institutional-header px-8 border-b border-border">
          <div className="flex items-center space-x-2 text-text-secondary">
            <span>Home</span>
            <span className="text-border">/</span>
            <span className="font-medium text-text-primary">Analytics & Reports</span>
          </div>
          <div className="flex space-x-4">
            <button className="border border-border px-3 py-1 text-support-size rounded-md">Export PDF</button>
          </div>
        </header>

        <main className="flex-1 p-8 max-w-7xl w-full mx-auto">
          <div className="mb-8">
            <h1 className="text-h2-size font-bold text-text-primary mb-2">Data Analytics Interface</h1>
            <p className="text-body-size text-text-secondary">Descriptive analytics based on authorized database records.</p>
          </div>

          {/* Summary Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
              { label: "Total Complaints", val: "1,240", color: "var(--brand-blue)", icon: <Users className="w-5 h-5" /> },
              { label: "Monthly Frequency", val: "85", color: "var(--brand-navy)", icon: <TrendingUp className="w-5 h-5" /> },
              { label: "Resolved Ratio", val: "82%", color: "var(--brand-green)", icon: <CheckCircle2 className="w-5 h-5" /> },
              { label: "Category Dist.", val: "6 Types", color: "var(--brand-gold)", icon: <PieChart className="w-5 h-5" /> },
            ].map((stat, i) => (
              <div key={i} className="border-thin p-4 bg-surface flex flex-col items-center">
                <div className="w-10 h-10 rounded-sm bg-surface-muted border border-border flex items-center justify-center mb-2" style={{ color: stat.color }}>
                  {stat.icon}
                </div>
                <span className="text-support-size text-text-muted">{stat.label}</span>
                <span className="text-stat-size font-bold text-text-primary tabular-nums" style={{ color: stat.color }}>{stat.val}</span>
              </div>
            ))}
          </div>

          {/* Analytics Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Monthly Frequency Chart (Placeholder) */}
            <div className="lg:col-span-2 border-thin bg-surface p-6 rounded-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-h3-size font-bold text-text-primary flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-brand-blue" /> Monthly Complaint Frequency
                </h3>
                <select className="border border-border rounded-md text-support-size py-1 px-3 bg-surface focus:outline-none">
                  <option>2026 Annual</option>
                  <option>Last Quarter</option>
                </select>
              </div>
              <div className="h-64 border-thin bg-surface-muted/50 flex items-center justify-center text-text-muted text-support-size">
                [Institutional Bar Chart: Institutional Blue #2346A0 bars, subtle gridlines, readable axis labels]
              </div>
            </div>

            {/* Status Distribution (Placeholder) */}
            <div className="border-thin bg-surface p-6 rounded-sm">
              <h3 className="text-h3-size font-bold text-text-primary mb-6 flex items-center space-x-2">
                <PieChart className="w-5 h-5 text-brand-blue" /> Status Distribution
              </h3>
              <div className="h-64 border-thin bg-surface-muted/50 flex items-center justify-center text-text-muted text-support-size">
                [Institutional Donut Chart: Blue/Navy/Gold/Green/Red palette, accurate legends, exact values via tooltips]
              </div>
            </div>

            {/* Barangay Comparison (Placeholder) */}
            <div className="lg:col-span-3 border-thin bg-surface p-6 rounded-sm mt-8">
              <h3 className="text-h3-size font-bold text-text-primary mb-6 flex items-center space-x-2">
                <BarChart3 className="w-5 h-5 text-brand-blue" /> Complaint Distribution by Barangay
              </h3>
              <div className="h-64 border-thin bg-surface-muted/50 flex items-center justify-center text-text-muted text-support-size">
                [Institutional Bar Chart: Comparison across 15 barangays, tabular alternatives included below]
              </div>
              
              {/* Tabular Alternative */}
              <div className="mt-8 overflow-x-auto">
                <table className="table-institutional">
                  <thead className="bg-surface-muted text-text-primary font-semibold">
                    <tr>
                      <th className="py-3 px-4">Barangay</th>
                      <th className="py-3 px-4">Total</th>
                      <th className="py-3 px-4">Pending</th>
                      <th className="py-3 px-4">Resolved</th>
                      <th className="py-3 px-4">Latest Activity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { b: "Brgy. Burgos", t: "142", p: "8", r: "130", a: "2026-12-02" },
                      { b: "Brgy. San Vicente", t: "98", p: "5", r: "90", a: "2026-12-01" },
                      { b: "Brgy. Sta. Maria", t: "115", p: "12", r: "100", a: "2026-12-02" },
                    ].map((row, idx) => (
                      <tr key={idx} className="hover:bg-surface-muted transition-colors">
                        <td className="py-2 px-4 text-body-size font-medium">{row.b}</td>
                        <td className="py-2 px-4 text-body-size tabular-nums">{row.t}</td>
                        <td className="py-2 px-4 text-body-size tabular-nums">{row.p}</td>
                        <td className="py-2 px-4 text-body-size tabular-nums">{row.r}</td>
                        <td className="py-2 px-4 text-body-size tabular-nums">{row.a}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
