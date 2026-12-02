import InstitutionalHeader from '@/components/InstitutionalHeader';

export default function ResidentDashboard() {
  const myComplaints = [
    { tracking: "LID-2026-088", title: "Drainage Issue - Brgy. Sta. Maria", date: "2026-11-28", status: "Resolved", update: "Completed on Dec 1" },
    { tracking: "LID-2026-102", title: "Noise Complaint - Brgy. San Pedro", date: "2026-12-01", status: "In Progress", update: "Assigned to personnel" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <InstitutionalHeader />
      
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-h2-size font-bold text-text-primary mb-2">My Complaints</h1>
          <p className="text-body-size text-text-secondary">View your submitted complaints and monitor their handling progress.</p>
        </div>

        <div className="flex justify-end mb-6">
          <button className="btn-primary px-6 py-2 text-body-size font-medium">File a Complaint</button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Submitted", val: "2", color: "var(--brand-blue)" },
            { label: "In Progress", val: "1", color: "var(--warning)" },
            { label: "Resolved", val: "1", color: "var(--brand-green)" },
          ].map((s, i) => (
            <div key={i} className="border-thin p-4 bg-surface flex flex-col items-center">
              <span className="text-support-size text-text-muted">{s.label}</span>
              <span className="text-h3-size font-bold tabular-nums" style={{ color: s.color }}>{s.val}</span>
            </div>
          ))}
        </div>

        {/* Complaint List */}
        <div className="space-y-4">
          {myComplaints.map((c, i) => (
            <div key={i} className="border-thin bg-surface p-4 flex flex-col md:flex-row md:items-center justify-between">
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-support-size font-medium text-brand-navy tabular-nums">{c.tracking}</span>
                  <span className={`px-2 py-0.5 rounded-sm text-support-size font-medium ${
                    c.status === 'Resolved' ? 'status-resolved' : 'status-in-progress'
                  }`}>{c.status}</span>
                </div>
                <h3 className="text-h4-size font-bold text-text-primary mb-1">{c.title}</h3>
                <div className="flex space-x-4 text-support-size text-text-secondary">
                  <span>Filed: {c.date}</span>
                  <span>Latest: {c.update}</span>
                </div>
              </div>
              <button className="mt-4 md:mt-0 btn-primary px-4 py-1 text-support-size font-medium">View Details</button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
