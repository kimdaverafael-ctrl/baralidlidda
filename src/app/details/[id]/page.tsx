import React from 'react';
import InstitutionalHeader from '@/components/InstitutionalHeader';
import { Clock, User, MapPin, FileText, Calendar, CheckCircle2 } from 'lucide-react';

export default function ComplaintDetails() {
  const trackingRef = "LID-2026-001";
  const title = "Road Repair - Brgy. Burgos";
  const status = "In Progress";
  const filingDate = "2026-12-01";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <InstitutionalHeader />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8 border-b border-border pb-6 flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-1">
              <span className="text-support-size font-medium text-brand-navy tabular-nums">{trackingRef}</span>
              <span className={`px-2 py-0.5 rounded-sm text-support-size font-medium ${
                status === 'In Progress' ? 'status-in-progress' : 'status-submitted'
              }`}>
                {status}
              </span>
            </div>
            <h1 className="text-h2-size font-bold text-text-primary mb-1">{title}</h1>
            <div className="flex space-x-4 text-support-size text-text-secondary">
              <span>Filed: {filingDate}</span>
              <span>Barangay: Brgy. Burgos</span>
            </div>
          </div>
          <div className="flex space-x-3 mt-4 md:mt-0">
            <button className="border border-border px-4 py-2 text-support-size font-medium rounded-md hover:bg-surface-muted transition-colors">Update Status</button>
            <button className="border border-border px-4 py-2 text-support-size font-medium rounded-md hover:bg-surface-muted transition-colors">Document Action</button>
            <button className="btn-primary px-4 py-2 text-support-size font-medium rounded-md">Export Record</button>
          </div>
        </div>

        {/* Main Layout: Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Content Area (2/3) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Complaint Description */}
            <section>
              <h2 className="text-h3-size font-bold text-text-primary mb-4 flex items-center space-x-2">
                <FileText className="w-5 h-5 text-brand-blue" /> Description
              </h2>
              <div className="border-thin bg-surface p-6 rounded-sm text-body-size text-text-primary leading-relaxed">
                The road surface along the main street of Brgy. Burgos is severely damaged, causing traffic congestion and safety hazards for residents and vehicles. Immediate repair is requested to restore safe passage.
              </div>
            </section>

            {/* Complainant Information */}
            <section>
              <h2 className="text-h3-size font-bold text-text-primary mb-4 flex items-center space-x-2">
                <User className="w-5 h-5 text-brand-blue" /> Complainant Information
              </h2>
              <div className="border-thin bg-surface p-6 rounded-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-body-size">
                  <div>
                    <span className="text-text-secondary font-medium">Name:</span>
                    <p className="text-text-primary">Juan Dela Cruz</p>
                  </div>
                  <div>
                    <span className="text-text-secondary font-medium">Contact:</span>
                    <p className="text-text-primary">+63 917 XXX XXXX</p>
                  </div>
                  <div>
                    <span className="text-text-secondary font-medium">Barangay:</span>
                    <p className="text-text-primary">Brgy. Burgos</p>
                  </div>
                  <div>
                    <span className="text-text-secondary font-medium">Channel:</span>
                    <p className="text-text-primary">Online Portal</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Incident Information */}
            <section>
              <h2 className="text-h3-size font-bold text-text-primary mb-4 flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-brand-blue" /> Incident Information
              </h2>
              <div className="border-thin bg-surface p-6 rounded-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-body-size">
                  <div>
                    <span className="text-text-secondary font-medium">Location:</span>
                    <p className="text-text-primary">Main Street, near the Plaza</p>
                  </div>
                  <div>
                    <span className="text-text-secondary font-medium">Date Occurred:</span>
                    <p className="text-text-primary">2026-11-30</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Documented Actions & Resolution */}
            <section>
              <h2 className="text-h3-size font-bold text-text-primary mb-4 flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-brand-blue" /> Documented Actions
              </h2>
              <div className="border-thin bg-surface p-6 rounded-sm space-y-4">
                <div className="flex space-x-4 border-l-2 border-brand-blue pl-4 py-1">
                  <div className="w-8 h-8 rounded-sm bg-brand-blue/10 flex items-center justify-center text-support-size font-medium text-brand-blue shrink-0">1</div>
                  <div>
                    <h4 className="text-body-size font-bold text-text-primary">Initial Review</h4>
                    <p className="text-body-size text-text-secondary mt-1">Complaint received and categorized by Barangay Office. Assigned to Eng. Santos.</p>
                    <p className="text-support-size text-text-muted mt-1">2026-12-01 09:30 AM</p>
                  </div>
                </div>
                <div className="flex space-x-4 border-l-2 border-brand-blue/30 pl-4 py-1">
                  <div className="w-8 h-8 rounded-sm bg-surface-muted flex items-center justify-center text-support-size font-medium text-text-muted shrink-0">2</div>
                  <div>
                    <h4 className="text-body-size font-bold text-text-primary">Site Inspection</h4>
                    <p className="text-body-size text-text-secondary mt-1">Personnel visited the site. Damage confirmed. Repair materials ordered.</p>
                    <p className="text-support-size text-text-muted mt-1">2026-12-01 02:00 PM</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Right Content Area (1/3) */}
          <div className="space-y-8">
            {/* Assigned Personnel */}
            <section>
              <h2 className="text-h3-size font-bold text-text-primary mb-4 flex items-center space-x-2">
                <User className="w-5 h-5 text-brand-blue" /> Assigned Personnel
              </h2>
              <div className="border-thin bg-surface p-6 rounded-sm flex items-center space-x-4">
                <div className="w-12 h-12 rounded-sm bg-surface-muted border border-border flex items-center justify-center text-h4-size font-bold text-brand-navy">ES</div>
                <div>
                  <p className="text-body-size font-bold text-text-primary">Eng. Santos</p>
                  <p className="text-support-size text-text-secondary">Municipal Engineer</p>
                </div>
              </div>
            </section>

            {/* Important Dates */}
            <section>
              <h2 className="text-h3-size font-bold text-text-primary mb-4 flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-brand-blue" /> Important Dates
              </h2>
              <div className="border-thin bg-surface p-6 rounded-sm space-y-3">
                <div className="flex justify-between text-body-size">
                  <span className="text-text-secondary">Filed</span>
                  <span className="text-text-primary tabular-nums">{filingDate}</span>
                </div>
                <div className="flex justify-between text-body-size">
                  <span className="text-text-secondary">Assigned</span>
                  <span className="text-text-primary tabular-nums">2026-12-01</span>
                </div>
                <div className="flex justify-between text-body-size">
                  <span className="text-text-secondary">Target Resolution</span>
                  <span className="text-text-primary tabular-nums">2026-12-15</span>
                </div>
              </div>
            </section>

            {/* Administrative Metadata */}
            <section>
              <h2 className="text-h3-size font-bold text-text-primary mb-4 flex items-center space-x-2">
                <Clock className="w-5 h-5 text-brand-blue" /> Metadata
              </h2>
              <div className="border-thin bg-surface p-6 rounded-sm text-support-size space-y-2">
                <div className="flex justify-between"><span className="text-text-secondary">Tracking Ref</span><span className="text-text-primary tabular-nums">{trackingRef}</span></div>
                <div className="flex justify-between"><span className="text-text-secondary">Status</span><span className="text-text-primary">{status}</span></div>
                <div className="flex justify-between"><span className="text-text-secondary">Priority</span><span className="text-text-primary">Medium</span></div>
                <div className="flex justify-between"><span className="text-text-secondary">Last Update</span><span className="text-text-primary tabular-nums">2026-12-01 02:00 PM</span></div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
