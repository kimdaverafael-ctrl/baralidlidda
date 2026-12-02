import React from 'react';
import { Search, Filter, Calendar, Download } from 'lucide-react';

export default function ComplaintManagement() {
  const sampleData = [
    { trackingNumber: "LID-2026-001", title: "Road Repair - Brgy. Burgos", category: "Infrastructure", channel: "Online", dateFiled: "2026-12-01", personnel: "Eng. Santos", status: "In Progress" },
    { trackingNumber: "LID-2026-002", title: "Water Supply Interruption", category: "Utilities", channel: "Walk-in", dateFiled: "2026-12-01", personnel: "Admin Cruz", status: "Assigned" },
    { trackingNumber: "LID-2026-003", title: "Street Lighting - Brgy. San Vicente", category: "Infrastructure", channel: "Online", dateFiled: "2026-12-02", personnel: "", status: "Submitted" },
  ];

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
              <li className="flex items-center px-3 py-2 text-body-size hover:bg-brand-navy/5 transition-colors cursor-pointer">
                <span className="mr-3">📊</span> Municipal Overview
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
            <span className="font-medium text-text-primary">Complaint Management</span>
          </div>
          <div className="flex space-x-4">
            <button className="border border-border px-3 py-1 text-support-size rounded-md flex items-center space-x-2">
              <Download className="w-3 h-3" /> Export Records
            </button>
            <button className="btn-primary px-3 py-1 text-support-size font-medium flex items-center space-x-2">
              Record Walk-in Complaint
            </button>
          </div>
        </header>

        <main className="flex-1 p-8 max-w-7xl w-full mx-auto">
          <div className="mb-8">
            <h1 className="text-h2-size font-bold text-text-primary mb-2">Complaint Management</h1>
            <p className="text-body-size text-text-secondary">Manage and monitor complaint records across participating barangays.</p>
          </div>

          {/* Filter Toolbar */}
          <div className="border-thin bg-surface p-4 rounded-sm mb-8 flex flex-wrap gap-4 items-center">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input type="text" className="w-full pl-10 pr-4 py-2 border border-border rounded-md text-body-size focus:outline-none focus:ring-2 focus:ring-brand-blue/30 transition-colors" placeholder="Search by title or tracking number" />
            </div>
            <div className="flex-1 min-w-[150px]">
              <label className="block text-label-size text-text-secondary mb-1 font-medium">Category</label>
              <select className="w-full border border-border rounded-md text-body-size py-2 px-3 bg-surface focus:outline-none focus:ring-2 focus:ring-brand-blue/30">
                <option>All Categories</option>
                <option>Infrastructure</option>
                <option>Utilities</option>
                <option>Health</option>
              </select>
            </div>
            <div className="flex-1 min-w-[150px]">
              <label className="block text-label-size text-text-secondary mb-1 font-medium">Status</label>
              <select className="w-full border border-border rounded-md text-body-size py-2 px-3 bg-surface focus:outline-none focus:ring-2 focus:ring-brand-blue/30">
                <option>All Statuses</option>
                <option>Submitted</option>
                <option>In Progress</option>
                <option>Resolved</option>
              </select>
            </div>
            <div className="flex-1 min-w-[150px]">
              <label className="block text-label-size text-text-secondary mb-1 font-medium">Date Range</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input type="date" className="w-full pl-10 pr-4 py-2 border border-border rounded-md text-body-size focus:outline-none focus:ring-2 focus:ring-brand-blue/30" />
              </div>
            </div>
          </div>

          {/* Data Table */}
          <div className="overflow-x-auto bg-surface border-thin rounded-sm">
            <table className="table-institutional">
              <thead className="bg-surface-muted text-text-primary font-semibold">
                <tr>
                  <th className="py-3 px-4">Tracking Number</th>
                  <th className="py-3 px-4">Complaint Title</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Channel</th>
                  <th className="py-3 px-4">Date Filed</th>
                  <th className="py-3 px-4">Assigned Personnel</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {sampleData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-surface-muted transition-colors">
                    <td className="py-2 px-4 font-medium tabular-nums text-brand-navy">{row.trackingNumber}</td>
                    <td className="py-2 px-4 text-body-size">{row.title}</td>
                    <td className="py-2 px-4 text-body-size">{row.category}</td>
                    <td className="py-2 px-4 text-body-size">{row.channel}</td>
                    <td className="py-2 px-4 text-body-size tabular-nums">{row.dateFiled}</td>
                    <td className="py-2 px-4 text-body-size">{row.personnel}</td>
                    <td className="py-2 px-4">
                      <span className={`px-2 py-0.5 rounded-sm text-support-size font-medium ${
                        row.status === 'Submitted' ? 'status-submitted' :
                        row.status === 'Under Review' ? 'status-under-review' :
                        row.status === 'Assigned' ? 'status-assigned' :
                        row.status === 'In Progress' ? 'status-in-progress' :
                        row.status === 'Resolved' ? 'status-resolved' :
                        row.status === 'Closed' ? 'status-closed' :
                        row.status === 'Rejected' ? 'status-rejected' :
                        row.status === 'Reopened' ? 'status-reopened' : ''
                      }`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="py-2 px-4">
                      <button className="btn-primary px-3 py-1 text-support-size">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
