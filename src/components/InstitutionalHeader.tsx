import React from 'react';

export default function InstitutionalHeader() {
  return (
    <header className="institutional-header flex items-center justify-between px-8 py-4 border-thin bg-surface">
      <div className="flex items-center space-x-4">
        {/* Municipal Seal Placeholder */}
        <img 
          src="/images/lidlidda-seal.webp" 
          alt="Municipality of Lidlidda Seal" 
          className="h-12 w-auto object-contain"
        />
        <div>
          <h1 className="font-semibold text-brand-navy text-h2-size leading-tight">
            BaraAction
          </h1>
          <p className="text-text-secondary text-support-size font-medium">
            Community Complaint Handling System
          </p>
          <p className="text-text-muted text-support-size">
            Municipality of Lidlidda, Ilocos Sur
          </p>
          <p className="text-text-muted text-support-size">
            Under the supervision of the DILG Municipal Office
          </p>
        </div>
      </div>
      
      <nav className="flex space-x-6 text-text-primary font-medium text-body-size">
        <a href="/" className="hover:text-brand-blue transition-colors">Home</a>
        <a href="/about" className="hover:text-brand-blue transition-colors">About</a>
        <a href="/how-to-file" className="hover:text-brand-blue transition-colors">How to File</a>
        <a href="/track" className="hover:text-brand-blue transition-colors">Track Complaint</a>
        <a href="/help" className="hover:text-brand-blue transition-colors">Help and Support</a>
        <a href="/sign-in" className="hover:text-brand-blue transition-colors">Sign In</a>
      </nav>
      
      {/* Heritage Gold accent line indicator */}
      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-gold" style={{ opacity: 0.6 }}></div>
    </header>
  );
}
