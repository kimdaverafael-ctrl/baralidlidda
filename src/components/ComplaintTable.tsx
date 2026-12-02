import React from 'react';

interface ComplaintRow {
  trackingNumber: string;
  title: string;
  category: string;
  channel: string;
  dateFiled: string;
  personnel: string;
  status: 'Submitted' | 'Under Review' | 'Assigned' | 'In Progress' | 'Resolved' | 'Closed' | 'Rejected' | 'Reopened';
}

export default function ComplaintTable({ data }: { data: ComplaintRow[] }) {
  return (
    <div className="overflow-x-auto bg-surface border-thin rounded-md">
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
          {data.map((row, idx) => (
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
  );
}
