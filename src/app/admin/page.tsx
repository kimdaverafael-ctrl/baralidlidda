import AdministrativeSidebar from '@/components/AdministrativeSidebar';
import ComplaintTable from '@/components/ComplaintTable';

export default function AdminDashboard() {
  const sampleData = [
    { trackingNumber: "LID-2026-001", title: "Road Repair - Brgy. Burgos", category: "Infrastructure", channel: "Online", dateFiled: "2026-12-01", personnel: "Eng. Santos", status: "In Progress" },
    { trackingNumber: "LID-2026-002", title: "Water Supply Interruption", category: "Utilities", channel: "Walk-in", dateFiled: "2026-12-01", personnel: "Admin Cruz", status: "Assigned" },
    { trackingNumber: "LID-2026-003", title: "Street Lighting - Brgy. San Vicente", category: "Infrastructure", channel: "Online", dateFiled: "2026-12-02", personnel: "", status: "Submitted" },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <AdministrativeSidebar role="Super Administrator" workspace="Lidlidda Central" />
      
      <div className="flex-1 flex flex-col">
        <header className="institutional-header px-8 border-b border-border">
          <div className="flex items-center space-x-2 text-text-secondary">
            <span>Home</span>
            <span className="text-border">/</span>
            <span className="font-medium text-text-primary">Municipal Overview</span>
          </div>
          <div className="flex space-x-4">
            <button className="border border-border px-3 py-1 text-support-size rounded-md">Export Report</button>
          </div>
        </header>

        <main className="flex-1 p-8 max-w-7xl w-full mx-auto">
          <div className="mb-8">
            <h1 className="text-h2-size font-bold text-text-primary mb-2">Municipal Overview</h1>
            <p className="text-body-size text-text-secondary">Monitor complaint handling activities across participating barangays.</p>
          </div>

          {/* Summary Statistics Row */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
            {[
              { label: "Participating Barangays", value: "15", info: "Active" },
              { label: "Total Complaints", value: "1,240", info: "Year-to-date" },
              { label: "Pending", value: "85", info: "Unassigned" },
              { label: "In Progress", value: "42", info: "Active" },
              { label: "Resolved", value: "1,020", info: "Closed" },
              { label: "Closed", value: "93", info: "Archived" },
            ].map((stat, i) => (
              <div key={i} className="border-thin p-4 bg-surface flex flex-col">
                <span className="text-support-size text-text-muted">{stat.label}</span>
                <span className="text-stat-size font-bold text-text-primary tabular-nums">{stat.value}</span>
                <span className="text-support-size text-text-secondary">{stat.info}</span>
              </div>
            ))}
          </div>

          {/* Main Content Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h3 className="text-h3-size font-bold text-text-primary mb-4">Barangay Monitoring Table</h3>
              <ComplaintTable data={sampleData} />
            </div>
            <div>
              <h3 className="text-h3-size font-bold text-text-primary mb-4">Analytics Summary</h3>
              <div className="border-thin bg-surface p-6 rounded-sm h-64 flex items-center justify-center text-text-muted">
                [Chart Placeholder: Monthly Complaint Frequency]
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
