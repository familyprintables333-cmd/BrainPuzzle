import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`tap-bounce flex items-center justify-center gap-2 rounded-2xl bg-sky-400 text-slate-950 font-bold shadow-sm hover:bg-sky-300 focus-visible:outline-2 focus-visible:outline-sky-600 transition-colors whitespace-nowrap shrink-0 ${
          compact ? 'min-h-[44px] px-3.5 text-sm' : 'w-full min-h-[48px] px-5 text-base'
        }`}
      >
        <Download className="w-5 h-5" />
        <span>Install Brain Puzzle</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`tap-bounce flex items-center justify-center gap-2 rounded-2xl bg-sky-100 text-sky-900 border-2 border-sky-300 font-bold hover:bg-sky-200 transition-colors whitespace-nowrap shrink-0 ${
            compact ? 'min-h-[44px] px-3.5 text-sm' : 'w-full min-h-[48px] px-5 text-base'
          }`}
        >
          <Share className="w-5 h-5" />
          <span>Add to Home Screen</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
            <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-xl border-2 border-sky-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-900">Install on iPhone or iPad</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close install guide"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ol className="mt-3 space-y-2 text-base text-slate-700 list-decimal list-inside">
                <li>Tap the <strong>Share</strong> button in your Safari bar.</li>
                <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
                <li>Tap <strong>Add</strong> to play Brain Puzzle anytime!</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full min-h-[48px] rounded-2xl bg-sky-400 text-slate-950 font-bold hover:bg-sky-300"
              >
                Got It
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
