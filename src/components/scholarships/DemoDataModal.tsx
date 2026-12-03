import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Database, Plus, RotateCcw, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function DemoDataModal() {
  const {
    isDemoDataModalOpen,
    closeDemoDataModal,
    scholarships,
    addMockScholarship,
    resetScholarshipsDataset,
  } = useApp();

  useEffect(() => {
    if (!isDemoDataModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDemoDataModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isDemoDataModalOpen, closeDemoDataModal]);

  if (!isDemoDataModalOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-data-modal-title"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeDemoDataModal}
          className="fixed inset-0 bg-[#0A2540]/65 backdrop-blur-xs"
        />

        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        >
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-slate-50 px-6 py-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1E40AF]">
                <Database className="h-5 w-5" />
              </div>
              <div>
                <h2 id="demo-data-modal-title" className="font-display text-lg font-bold text-[#0A2540]">
                  Demo Prototype Data Management
                </h2>
                <p className="text-xs text-slate-500">
                  Evaluate, inspect, or test scholarship records locally in browser memory &amp; LocalStorage.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeDemoDataModal}
              aria-label="Close"
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-6">
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <div>
                <strong>Prototype Disclaimer:</strong> This demonstration manager runs completely in client-side memory and LocalStorage. No changes are sent to any external server.
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#0A2540]">
                  Active Dataset ({scholarships.length} Schemes)
                </h3>
              </div>
              <pre className="max-h-72 overflow-auto rounded-xl border border-slate-200 bg-slate-900 p-4 text-xs leading-relaxed text-slate-200">
                {JSON.stringify(scholarships, null, 2)}
              </pre>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={addMockScholarship}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E40AF] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <Plus className="h-4 w-4" />
                <span>Add Test Scheme Record</span>
              </button>
              <button
                type="button"
                onClick={resetScholarshipsDataset}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset to Default Dataset</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-6 py-3.5">
            <span className="text-xs text-slate-500">Changes persist locally in this browser.</span>
            <button
              type="button"
              onClick={closeDemoDataModal}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

