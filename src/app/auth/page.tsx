import { Lock, User } from 'lucide-react';

export default function AuthPage() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Left Section: Branding */}
      <div className="hidden md:flex w-1/2 bg-brand-navy flex-col items-center justify-center p-12 text-center text-surface">
        <img src="/images/lidlidda-seal.webp" alt="Seal" className="h-20 w-auto mb-6" />
        <h1 className="text-h2-size font-bold mb-2">BaraAction</h1>
        <p className="text-body-size opacity-80 mb-8 max-w-sm">
          Community Complaint Handling System<br/>
          Municipality of Lidlidda, Ilocos Sur
        </p>
        <div className="w-12 h-0.5 bg-brand-gold opacity-60"></div>
      </div>

      {/* Right Section: Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md bg-surface border-thin p-8 rounded-md shadow-sm">
          <h2 className="text-h3-size font-bold text-text-primary mb-6 text-center">Sign In</h2>
          
          <form className="space-y-6">
            <div>
              <label className="block text-label-size text-text-secondary mb-1 font-medium">Username or Email</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input type="text" className="w-full pl-10 pr-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue/30 transition-colors" placeholder="Enter username or email" />
              </div>
            </div>

            <div>
              <label className="block text-label-size text-text-secondary mb-1 font-medium">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input type="password" className="w-full pl-10 pr-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue/30 transition-colors" placeholder="Enter password" />
              </div>
            </div>

            <button type="submit" className="btn-primary w-full py-3 font-medium">Sign In</button>
            
            <div className="flex justify-between text-support-size">
              <a href="#" className="text-brand-blue hover:underline">Account recovery</a>
              <a href="#" className="text-brand-blue hover:underline">Resident registration</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
