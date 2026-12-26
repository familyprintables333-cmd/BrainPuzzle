import React from 'react';
import { ArrowLeft, ShieldCheck, Star, Heart, Puzzle } from 'lucide-react';
import { MASCOT_IMAGE } from '../data/puzzlesCatalog';

interface PageProps {
  onBack: () => void;
}

export const AboutPage: React.FC<PageProps> = ({ onBack }) => (
  <div className="space-y-6 pb-8">
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={onBack}
        className="btn-tactile min-h-[44px] px-4 rounded-2xl bg-white border border-slate-200 text-slate-800 font-bold text-sm flex items-center gap-1.5 hover:bg-sky-50 hover:border-sky-300 shadow-xs"
      >
        <ArrowLeft className="w-4 h-4 text-sky-600" />
        <span>Back</span>
      </button>
      <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">About Brain Puzzle</h1>
    </div>

    <div className="card-depth rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 space-y-5 shadow-sm">
      <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
        <img
          src={MASCOT_IMAGE}
          alt="Brain Puzzle mascot"
          referrerPolicy="no-referrer"
          className="w-16 h-16 rounded-2xl object-cover ring-2 ring-sky-200 shadow-xs"
        />
        <div>
          <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900">Brain Puzzle</h2>
          <p className="text-sm font-bold text-sky-600">Play. Think. Grow.</p>
        </div>
      </div>

      <p className="text-base text-slate-700 leading-relaxed font-medium">
        Brain Puzzle is a cheerful, free learning playground designed for children, along with parents and teachers.
      </p>

      <div className="space-y-3 text-sm sm:text-base text-slate-700">
        <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/60">
          <Star className="w-5 h-5 text-amber-500 shrink-0 mt-0.5 fill-amber-300" />
          <span>Fourteen unique activity categories with three sequential levels: Basic, Intermediate, and Difficult — 630 original 3D puzzles &amp; activities in total.</span>
        </div>
        <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/60">
          <Puzzle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5 fill-emerald-300" />
          <span>Basic puzzles, Crossword Fun, Picture Story Builder, and Recognize &amp; Name work offline anytime after your first visit.</span>
        </div>
        <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-sky-50/70 border border-sky-200/60">
          <Heart className="w-5 h-5 text-sky-500 shrink-0 mt-0.5 fill-sky-300" />
          <span>100% free with zero sign-ups, zero paid upgrades, and zero pop-up or interstitial ads.</span>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 text-center space-y-0.5">
        <img
          src="/assets/aistudio/zeenix-logo-circular-profile_8105af0f.png"
          alt="Zeenix Technologies"
          className="w-11 h-11 rounded-full object-cover mx-auto mb-2 shadow-xs ring-1 ring-slate-200/70 select-none"
        />
        <p className="text-xs text-slate-400 font-medium">
          © 2026 Zeenix Technologies — Innovating Beyond Limits.
        </p>
        <p className="text-[11px] text-slate-400/90 font-normal">
          Worldwide: United States of America, United Kingdom, Canada, Australia, Brazil, Turkey.
        </p>
      </div>
    </div>
  </div>
);

export const PrivacyPolicyPage: React.FC<PageProps> = ({ onBack }) => (
  <div className="space-y-6 pb-8">
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={onBack}
        className="btn-tactile min-h-[44px] px-4 rounded-2xl bg-white border border-slate-200 text-slate-800 font-bold text-sm flex items-center gap-1.5 hover:bg-sky-50 hover:border-sky-300 shadow-xs"
      >
        <ArrowLeft className="w-4 h-4 text-sky-600" />
        <span>Back</span>
      </button>
      <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">Kids Privacy Policy</h1>
    </div>

    <div className="card-depth rounded-3xl bg-white border border-emerald-200/80 p-6 sm:p-8 space-y-5 shadow-sm">
      <div className="flex items-center gap-3 text-emerald-900 pb-4 border-b border-emerald-100">
        <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
          <ShieldCheck className="w-7 h-7" />
        </div>
        <div>
          <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900">What Is Stored on This Device</h2>
          <p className="text-xs sm:text-sm font-semibold text-emerald-700">Information for parents and guardians · Safe for kids and classrooms</p>
        </div>
      </div>

      <div className="space-y-3.5 text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
          <p className="font-bold text-slate-900 mb-0.5">No Accounts or Sign-Up</p>
          <p className="text-sm text-slate-600">Brain Puzzle has no accounts and never asks for email addresses, passwords, phone numbers, real photos, or precise location. A parent or guardian may enter a first name or nickname and age range for the local child profile; this is optional and is not sent to us.</p>
        </div>
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
          <p className="font-bold text-slate-900 mb-0.5">Saved Only on Your Device</p>
          <p className="text-sm text-slate-600">Profile name or nickname, age range, avatar, stars, badges, stickers, progress and sound preferences are stored only in this browser or device storage. They stay there until a parent deletes them by using reset or clear-data controls where available, or by clearing the browser or app data. We do not receive or retain this information on our servers.</p>
        </div>
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
          <p className="font-bold text-slate-900 mb-0.5">No Microphone Use</p>
          <p className="text-sm text-slate-600">Brain Puzzle does not request or use microphone access. Picture Story Builder uses picture choices only, and children can tell the story in their own words without recording.</p>
        </div>
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
          <p className="font-bold text-slate-900 mb-0.5">Advertising and Third Parties</p>
          <p className="text-sm text-slate-600">When offline, no ads are shown. When online, Brain Puzzle shows only a small banner or footer ad. There are no app-open, interstitial, pop-up, or rewarded ads, and hints are free. Ads are provided through Google advertising services such as AdSense or AdMob, which may process device information, approximate location derived from IP address, and ad interaction data under Google policies. External social links in the footer open the Zeenix Technologies social pages.</p>
        </div>
      </div>
    </div>
  </div>
);
