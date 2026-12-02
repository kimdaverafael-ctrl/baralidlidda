import React, { useState } from 'react';
import InstitutionalHeader from '@/components/InstitutionalHeader';
import { ChevronRight } from 'lucide-react';

export default function ComplaintFilingForm() {
  const [step, setStep] = useState(1);

  const steps = [
    "Complaint Information",
    "Incident Details",
    "Supporting Evidence",
    "Review and Submit"
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <InstitutionalHeader />
      
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-8">
        {/* Compact Progress Indicator */}
        <div className="flex justify-between mb-12 border-b border-border pb-6">
          {steps.map((s, i) => (
            <div key={i} className="flex flex-col items-center flex-1">
              <div className={`w-6 h-6 rounded-sm flex items-center justify-center text-support-size font-bold mb-2 transition-colors ${
                step > i ? 'bg-brand-blue text-primary-foreground' : 
                step === i + 1 ? 'border-2 border-brand-blue text-brand-blue' : 
                'border border-border text-text-muted'
              }`}>
                {step > i ? '✓' : i + 1}
              </div>
              <span className={`text-support-size font-medium ${
                step >= i + 1 ? 'text-text-primary' : 'text-text-muted'
              }`}>
                {s}
              </span>
            </div>
          ))}
        </div>

        {/* Form Layout */}
        <div className="max-w-2xl mx-auto space-y-8">
          <h1 className="text-h3-size font-bold text-text-primary">
            {step === 1 && "Describe your complaint."}
            {step === 2 && "Where did the incident happen?"}
            {step === 3 && "Upload supporting evidence, if available."}
            {step === 4 && "Review your information before submitting."}
          </h1>

          <div className="border-thin bg-surface p-8 rounded-sm space-y-6">
            {/* Step 1: Complaint Information */}
            {step === 1 && (
              <div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-label-size text-text-secondary mb-1 font-medium">Complaint Title</label>
                    <input type="text" className="w-full border border-border rounded-md text-body-size py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-blue/30" placeholder="e.g., Road Repair Request" />
                  </div>
                  <div>
                    <label className="block text-label-size text-text-secondary mb-1 font-medium">Category</label>
                    <select className="w-full border border-border rounded-md text-body-size py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-blue/30">
                      <option>Infrastructure</option>
                      <option>Utilities</option>
                      <option>Health</option>
                      <option>Safety</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-label-size text-text-secondary mb-1 font-medium">Description</label>
                    <textarea rows={4} className="w-full border border-border rounded-md text-body-size py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-blue/30" placeholder="Provide a clear description of the issue..."></textarea>
                  </div>
                </div>
                <div className="flex justify-end mt-8">
                  <button onClick={() => setStep(2)} className="btn-primary px-8 py-2 text-body-size font-medium">Next: Incident Details</button>
                </div>
              </div>
            )}

            {/* Step 2: Incident Details */}
            {step === 2 && (
              <div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-label-size text-text-secondary mb-1 font-medium">Barangay</label>
                    <select className="w-full border border-border rounded-md text-body-size py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-blue/30">
                      <option>Brgy. Burgos</option>
                      <option>Brgy. San Vicente</option>
                      <option>Brgy. Sta. Maria</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-label-size text-text-secondary mb-1 font-medium">Location / Address</label>
                    <input type="text" className="w-full border border-border rounded-md text-body-size py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-blue/30" placeholder="Specific street or landmark" />
                  </div>
                  <div>
                    <label className="block text-label-size text-text-secondary mb-1 font-medium">Incident Date</label>
                    <input type="date" className="w-full border border-border rounded-md text-body-size py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-blue/30" />
                  </div>
                </div>
                <div className="flex justify-between mt-8">
                  <button onClick={() => setStep(1)} className="border border-border px-8 py-2 text-body-size font-medium hover:bg-surface-muted transition-colors">Back</button>
                  <button onClick={() => setStep(3)} className="btn-primary px-8 py-2 text-body-size font-medium">Next: Evidence</button>
                </div>
              </div>
            )}

            {/* Step 3: Supporting Evidence */}
            {step === 3 && (
              <div>
                <div className="space-y-4">
                  <p className="text-body-size text-text-secondary">Attach photos, documents, or other relevant files (Optional).</p>
                  <div className="border-2 border-dashed border-border p-8 rounded-sm text-center">
                    <p className="text-text-muted text-support-size mb-2">Drag and drop files here or click to browse</p>
                    <p className="text-support-size text-text-muted">Maximum file size: 5MB</p>
                  </div>
                </div>
                <div className="flex justify-between mt-8">
                  <button onClick={() => setStep(2)} className="border border-border px-8 py-2 text-body-size font-medium hover:bg-surface-muted transition-colors">Back</button>
                  <button onClick={() => setStep(4)} className="btn-primary px-8 py-2 text-body-size font-medium">Next: Review</button>
                </div>
              </div>
            )}

            {/* Step 4: Review and Submit */}
            {step === 4 && (
              <div>
                <div className="border-thin bg-surface-muted p-6 rounded-sm mb-8">
                  <h3 className="text-h4-size font-bold text-text-primary mb-4">Review Information</h3>
                  <div className="space-y-3 text-body-size">
                    <p><strong>Title:</strong> Road Repair Request (Example)</p>
                    <p><strong>Category:</strong> Infrastructure</p>
                    <p><strong>Barangay:</strong> Brgy. Burgos</p>
                    <p><strong>Location:</strong> Main Street, near the plaza</p>
                    <p><strong>Date:</strong> 2026-12-02</p>
                    <p><strong>Description:</strong> The road surface is damaged and causing traffic issues.</p>
                  </div>
                </div>
                <div className="flex justify-between mt-8">
                  <button onClick={() => setStep(3)} className="border border-border px-8 py-2 text-body-size font-medium hover:bg-surface-muted transition-colors">Back</button>
                  <button className="btn-primary px-8 py-2 text-body-size font-medium bg-brand-green hover:bg-brand-green/90">Submit Complaint</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
