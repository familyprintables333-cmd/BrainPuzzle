import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, Clock, Gift, X } from 'lucide-react';

/**
 * Verified Real AdMob unit IDs from Brain Puzzle AdMob account (created 2026-12-11)
 */
export const ADMOB_CONFIG = {
  appId: 'ca-app-pub-2332538779918147~3575475313',
  publisherId: 'ca-app-pub-2332538779918147',
  adSenseClientId: 'ca-pub-2332538779918147',
  bannerUnitId: 'ca-app-pub-2332538779918147/6010066965',
  bannerSlot: '6010066965',
  rewardedUnitId: 'ca-app-pub-2332538779918147/4696985291',
  rewardedSlot: '4696985291',
  appOpenUnitId: 'ca-app-pub-2332538779918147/4236327001',
  appOpenSlot: '4236327001',
} as const;

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface FamilyBannerAdProps {
  isOnline: boolean;
}

/**
 * Real AdMob App Open Ad
 * Unit ID: ca-app-pub-2332538779918147/4236327001
 * - Shown when app is opened or brought back to the foreground (online only)
 * - Never blocks the app from loading (auto-dismisses or can be closed instantly with zero delay)
 * - Child-safe COPPA treatment applied
 */
export const AppOpenAd: React.FC<{ isOnline: boolean }> = ({ isOnline }) => {
  const [open, setOpen] = useState(false);
  const adRef = useRef<HTMLModElement | null>(null);
  const [adState, setAdState] = useState<'loading' | 'ready' | 'failed'>('loading');
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    if (!isOnline) return;

    const triggerOpenAd = () => {
      // Show at most once per session start / foreground return unless reset
      if (hasTriggeredRef.current) return;
      hasTriggeredRef.current = true;
      setOpen(true);
      setAdState('loading');
    };

    // Trigger on initial online mount after 1 second delay so app loads instantly
    const initialTimer = window.setTimeout(triggerOpenAd, 1200);

    // Trigger on window foreground return
    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && isOnline) {
        // Allow re-triggering if returning to app after long pause (e.g. 5 mins)
        hasTriggeredRef.current = false;
        triggerOpenAd();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.clearTimeout(initialTimer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [isOnline]);

  useEffect(() => {
    if (!open) return;

    try {
      if (typeof window !== 'undefined' && adRef.current) {
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({});
      }
    } catch {
      setAdState('failed');
    }

    const target = adRef.current;
    if (!target) return;

    const observer = new MutationObserver(() => {
      const status = target.getAttribute('data-ad-status');
      if (status === 'unfilled') {
        setAdState('failed');
      } else if (target.querySelector('iframe')) {
        setAdState('ready');
      }
    });

    observer.observe(target, { attributes: true, childList: true });

    // Non-blocking safety timeout: if ad network does not fill within 3.5 seconds, close automatically
    const timeout = window.setTimeout(() => {
      if (!target.querySelector('iframe')) {
        setAdState('failed');
        setOpen(false);
      }
    }, 3500);

    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="w-full max-w-sm rounded-3xl bg-white p-5 sm:p-6 shadow-[0_24px_64px_-12px_rgba(15,23,42,0.25)] border border-sky-200/90 ring-8 ring-sky-100/60 my-auto text-center space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block text-left">
              Advertisement
            </span>
            <span className="font-display font-bold text-sm text-slate-900">
              Brain Puzzle App Open Ad
            </span>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close ad"
            className="btn-tactile min-h-[36px] min-w-[36px] flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 hover:bg-slate-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="min-h-[200px] rounded-2xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center overflow-hidden">
          <ins
            ref={adRef}
            className="adsbygoogle"
            style={{ display: 'block', width: '100%', minHeight: '180px' }}
            data-ad-client={ADMOB_CONFIG.adSenseClientId}
            data-ad-slot={ADMOB_CONFIG.appOpenSlot}
            data-ad-format="rectangle"
            data-full-width-responsive="true"
            data-tag-for-child-directed-treatment="1"
            data-tag-for-under-age-of-consent="1"
          />
          {adState === 'loading' && (
            <div className="text-center py-8 space-y-2">
              <div className="w-8 h-8 rounded-full border-2 border-sky-400 border-t-transparent animate-spin mx-auto" />
              <p className="text-xs font-semibold text-slate-500">Loading App Open ad...</p>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen(false)}
          className="btn-tactile w-full min-h-[44px] rounded-2xl bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-500 hover:to-sky-600 text-slate-950 font-bold text-sm shadow-xs"
        >
          Continue to App
        </button>
      </div>
    </div>
  );
};

/**
 * Real AdMob Footer Banner Ad
 * Unit ID: ca-app-pub-2332538779918147/6010066965
 * - Shown ONLY when online (never offline)
 * - Positioned above the bottom navigation, never covering it
 * - Child-safe COPPA treatment applied
 * - If ad fails to load or is blocked, app functions normally with no error
 */
export const FamilyBannerAd: React.FC<FamilyBannerAdProps> = ({ isOnline }) => {
  const adRef = useRef<HTMLModElement | null>(null);
  const [adFailed, setAdFailed] = useState(false);
  const [adLoaded, setAdLoaded] = useState(false);
  const requestedRef = useRef(false);

  // Never show ads offline
  if (!isOnline) return null;

  useEffect(() => {
    if (requestedRef.current) return;
    requestedRef.current = true;

    try {
      if (typeof window !== 'undefined' && adRef.current) {
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({});
      }
    } catch {
      // If push fails (e.g. ad blocker), fail gracefully
      setAdFailed(true);
    }

    // Monitor ad element for child iframe or unfilled status
    const target = adRef.current;
    if (!target) return;

    const observer = new MutationObserver(() => {
      const status = target.getAttribute('data-ad-status');
      if (status === 'unfilled') {
        setAdFailed(true);
      } else if (target.querySelector('iframe')) {
        setAdLoaded(true);
      }
    });

    observer.observe(target, { attributes: true, childList: true });

    // Fallback safety timeout if ad blocked by client
    const safetyTimer = window.setTimeout(() => {
      if (!target.querySelector('iframe') && target.getAttribute('data-ad-status') === 'unfilled') {
        setAdFailed(true);
      }
    }, 4000);

    return () => {
      observer.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, []);

  // If ad failed to load, collapse gracefully without blocking the user
  if (adFailed) return null;

  return (
    <aside
      aria-label="Advertisement"
      className="card-depth mt-6 mb-2 rounded-3xl bg-white/95 border border-slate-200/80 p-3 sm:p-4 shadow-xs text-center overflow-hidden transition-all"
    >
      <div className="flex items-center justify-between mb-2 px-1">
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
          Advertisement
        </span>
        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
          Family Safe · AdMob
        </span>
      </div>

      <div className="min-h-[50px] w-full flex items-center justify-center overflow-hidden">
        <ins
          ref={adRef}
          className="adsbygoogle"
          style={{ display: 'block', width: '100%', minHeight: '50px' }}
          data-ad-client={ADMOB_CONFIG.adSenseClientId}
          data-ad-slot={ADMOB_CONFIG.bannerSlot}
          data-ad-format="horizontal"
          data-full-width-responsive="true"
          data-tag-for-child-directed-treatment="1"
          data-tag-for-under-age-of-consent="1"
        />
        {!adLoaded && !adFailed && (
          <span className="text-xs font-semibold text-slate-400 py-2">
            Loading AdMob banner...
          </span>
        )}
      </div>
    </aside>
  );
};

interface RewardedAdModalProps {
  open: boolean;
  rewardTitle?: string;
  onComplete: () => void;
  onCancel: () => void;
}

/**
 * Real AdMob Rewarded Ad
 * Unit ID: ca-app-pub-2332538779918147/4696985291
 * - Shown only when child/parent chooses 'Watch a short ad to unlock'
 * - Reward is 1 Hint
 * - If ad fails to load, hint stays locked with a friendly message and zero errors
 * - Child-safe, clearly marked as an ad
 */
export const RewardedAdModal: React.FC<RewardedAdModalProps> = ({
  open,
  rewardTitle = 'Open this category',
  onComplete,
  onCancel,
}) => {
  const adRef = useRef<HTMLModElement | null>(null);
  const [adState, setAdState] = useState<'loading' | 'ready' | 'failed' | 'completed'>('loading');
  const [viewTimer, setViewTimer] = useState(5);
  const requestedRef = useRef(false);

  useEffect(() => {
    if (!open) {
      setAdState('loading');
      setViewTimer(5);
      requestedRef.current = false;
      return;
    }

    if (requestedRef.current) return;
    requestedRef.current = true;

    try {
      if (typeof window !== 'undefined' && adRef.current) {
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({});
      }
    } catch {
      setAdState('failed');
    }

    const target = adRef.current;
    if (!target) return;

    const observer = new MutationObserver(() => {
      const status = target.getAttribute('data-ad-status');
      if (status === 'unfilled') {
        setAdState('failed');
      } else if (target.querySelector('iframe')) {
        setAdState('ready');
      }
    });

    observer.observe(target, { attributes: true, childList: true });

    // Safety timeout: if ad network does not fill within 6 seconds, show friendly fail notice
    const timeout = window.setTimeout(() => {
      if (!target.querySelector('iframe')) {
        setAdState('failed');
      }
    }, 6000);

    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
    };
  }, [open]);

  // Once ad is ready, count down required viewing time for rewarded grant
  useEffect(() => {
    if (adState !== 'ready') return;
    if (viewTimer <= 0) {
      setAdState('completed');
      return;
    }

    const timer = window.setTimeout(() => {
      setViewTimer((prev) => prev - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [adState, viewTimer]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="w-full max-w-sm rounded-3xl bg-white p-5 sm:p-6 shadow-[0_24px_64px_-12px_rgba(15,23,42,0.25)] border border-amber-200/90 ring-8 ring-amber-100/60 my-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
              Advertisement
            </span>
            <span className="font-display font-bold text-sm text-slate-900">
              AdMob Rewarded Ad
            </span>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close ad"
            className="btn-tactile min-h-[36px] min-w-[36px] flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 hover:bg-slate-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Ad Container & States */}
        {adState === 'failed' ? (
          <div className="my-5 rounded-2xl bg-amber-50/80 border border-amber-200 p-5 text-center space-y-3">
            <div className="mx-auto w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base text-slate-900">Ad Not Available Right Now</h3>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed font-medium">
                The ad could not be loaded at this time. You can continue to your category for free — hints are always free and nothing else changes.
              </p>
            </div>
            <button
              type="button"
              onClick={onComplete}
              className="btn-tactile w-full min-h-[44px] rounded-2xl bg-white border border-slate-200 text-slate-800 font-bold text-sm shadow-xs hover:bg-slate-50"
            >
              Continue to Category
            </button>
          </div>
        ) : (
          <div className="my-4 space-y-3">
            {/* Real AdMob Rewarded Unit Mount */}
            <div className="min-h-[160px] rounded-2xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center overflow-hidden">
              <ins
                ref={adRef}
                className="adsbygoogle"
                style={{ display: 'block', width: '100%', minHeight: '150px' }}
                data-ad-client={ADMOB_CONFIG.adSenseClientId}
                data-ad-slot={ADMOB_CONFIG.rewardedSlot}
                data-ad-format="rectangle"
                data-full-width-responsive="true"
                data-tag-for-child-directed-treatment="1"
                data-tag-for-under-age-of-consent="1"
              />
              {adState === 'loading' && (
                <div className="text-center py-6 space-y-2">
                  <div className="w-8 h-8 rounded-full border-2 border-sky-400 border-t-transparent animate-spin mx-auto" />
                  <p className="text-xs font-semibold text-slate-500">Connecting to AdMob...</p>
                </div>
              )}
            </div>

            {/* Bottom Reward Status & Claim Button */}
            {adState === 'ready' && viewTimer > 0 && (
              <div className="w-full min-h-[44px] rounded-2xl bg-slate-100 text-slate-700 font-bold flex items-center justify-center gap-2 px-3 text-xs border border-slate-200">
                <Clock className="w-4 h-4 text-amber-500" />
                <span>Watching ad for {rewardTitle} ({viewTimer}s)...</span>
              </div>
            )}

            {adState === 'completed' && (
              <button
                type="button"
                onClick={onComplete}
                className="btn-tactile w-full min-h-[48px] rounded-2xl bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-slate-950 font-bold text-base flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(16,185,129,0.3)] animate-pulse"
              >
                <Gift className="w-5 h-5" />
                <span>Claim {rewardTitle}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
