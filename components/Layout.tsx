import React, { ReactNode } from 'react';
import { Beaker, ShieldCheck, HeartPulse } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-600 p-2 rounded-lg text-white">
              <Beaker size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">SuppleScience</h1>
              <p className="text-xs text-slate-500 font-medium">Evidence-Based Reference</p>
            </div>
          </div>
          <nav className="hidden sm:flex items-center gap-6">
            <span className="flex items-center gap-1 text-sm font-medium text-slate-600">
              <ShieldCheck size={16} className="text-emerald-500" />
              Verificado
            </span>
            <span className="flex items-center gap-1 text-sm font-medium text-slate-600">
              <HeartPulse size={16} className="text-rose-500" />
              Clínico
            </span>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500">© 2024 SuppleScience AI. Powered by Gemini.</p>
            <div className="max-w-md text-center md:text-right">
              <p className="text-xs text-slate-400">
                ADVERTENCIA: Esta aplicación utiliza inteligencia artificial para resumir información científica. 
                No sustituye el consejo médico profesional. Consulte siempre a un especialista antes de iniciar cualquier suplementación.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;