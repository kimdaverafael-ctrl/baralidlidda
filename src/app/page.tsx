import InstitutionalHeader from '@/components/InstitutionalHeader';
import { ChevronRight } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <InstitutionalHeader />
      
      {/* Hero Section - Two Column Editorial Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="text-text-muted text-support-size font-semibold uppercase tracking-widest border-l-4 border-brand-gold pl-4 py-1">
              Municipality of Lidlidda, Ilocos Sur
            </div>
            <div>
              <h1 className="text-h1-size font-bold text-text-primary leading-tight mb-4">
                Community complaints, handled with accountability.
              </h1>
              <p className="text-body-size text-text-secondary leading-relaxed mb-8 max-w-2xl">
                BaraAction provides residents of participating barangays in Lidlidda with an accessible platform for filing complaints, monitoring progress, and receiving updates on actions taken.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/file" className="btn-primary px-8 py-3 text-body-size font-medium flex items-center justify-center">
                File a Complaint
              </a>
              <a href="/track" className="border border-brand-navy text-brand-navy px-8 py-3 text-body-size font-medium flex items-center justify-center hover:bg-surface-muted transition-colors">
                Track My Complaint
              </a>
            </div>
          </div>

          {/* Right Column - Authentic Photograph Panel */}
          <div className="relative aspect-[4/3] bg-surface-muted border-thin rounded-sm overflow-hidden flex items-center justify-center">
            {/* In production, replace with authentic photo of Lidlidda Municipal Hall */}
            <div className="text-center p-8">
              <div className="border-2 border-dashed border-border p-12 rounded-sm">
                <p className="text-text-muted text-body-size">
                  Authentic photograph of Municipality of Lidlidda<br/>
                  (Municipal Hall or Community)
                </p>
              </div>
            </div>
            {/* Information Panel alternative if no photo */}
            <div className="absolute inset-0 bg-surface/90 flex flex-col items-center justify-center p-8 text-center">
              <h2 className="text-h3-size font-bold text-text-primary mb-4">Complaint Handling Process</h2>
              <ul className="space-y-4 text-body-size text-text-secondary text-left max-w-md">
                <li className="flex items-start"><ChevronRight className="w-4 h-4 mt-1 mr-2 text-brand-blue"/> Submit complaint via portal or walk-in</li>
                <li className="flex items-start"><ChevronRight className="w-4 h-4 mt-1 mr-2 text-brand-blue"/> Barangay office reviews and assigns</li>
                <li className="flex items-start"><ChevronRight className="w-4 h-4 mt-1 mr-2 text-brand-blue"/> Action taken and documented</li>
                <li className="flex items-start"><ChevronRight className="w-4 h-4 mt-1 mr-2 text-brand-blue"/> Resolution communicated</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Quick Service Section */}
        <section className="mt-24 border-t border-border pt-12">
          <h2 className="text-h2-size font-bold text-text-primary mb-8">Quick Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "File an Online Complaint", desc: "Submit a new report through the secure portal.", link: "/file" },
              { title: "Track an Existing Complaint", desc: "Monitor the progress using your tracking number.", link: "/track" },
              { title: "Visit Your Barangay Office", desc: "Locate the nearest office for walk-in filing.", link: "#" },
              { title: "Learn How BaraAction Works", desc: "Review the institutional process and guidelines.", link: "#" }
            ].map((item, i) => (
              <div key={i} className="border-thin p-6 bg-surface flex flex-col">
                <h3 className="text-h4-size font-bold text-text-primary mb-2">{item.title}</h3>
                <p className="text-body-size text-text-secondary mb-4">{item.desc}</p>
                <a href={item.link} className="text-brand-blue font-medium text-support-size hover:underline">Learn More</a>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-brand-navy text-surface py-12 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <img src="/images/lidlidda-seal.webp" alt="Seal" className="h-10 w-auto" />
            <h3 className="text-h3-size font-bold">BaraAction</h3>
            <p className="text-support-size opacity-80">Municipality of Lidlidda, Ilocos Sur</p>
            <p className="text-support-size opacity-80">Under the supervision of the DILG Municipal Office</p>
          </div>
          <div>
            <h4 className="text-support-size font-bold mb-4 uppercase tracking-wider">Links</h4>
            <ul className="space-y-2 text-support-size opacity-90">
              <li><a href="#" className="hover:text-brand-gold">Privacy Notice</a></li>
              <li><a href="#" className="hover:text-brand-gold">Assistance</a></li>
              <li><a href="#" className="hover:text-brand-gold">System Info</a></li>
            </ul>
          </div>
          <div className="col-span-2">
            <h4 className="text-support-size font-bold mb-4 uppercase tracking-wider">Contact</h4>
            <p className="text-support-size opacity-90">Municipality of Lidlidda, Ilocos Sur</p>
            <p className="text-support-size opacity-90">Email: info@lidlidda.gov.ph (Example)</p>
            <p className="text-support-size opacity-90">Phone: (077) XXX-XXXX</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-brand-navy/30 text-support-size opacity-60 text-center">
          © 2026 Municipality of Lidlidda. BaraAction System.
        </div>
      </footer>
    </div>
  );
}
