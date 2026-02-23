import { useState } from 'react';

const TABS = ['personal', 'freelancers', 'agencies', 'marketing', 'startups', 'scaleups'] as const;
const TAB_LABELS: Record<(typeof TABS)[number], string> = {
  personal: 'Personal',
  freelancers: 'Freelancers',
  agencies: 'Agencies',
  marketing: 'Marketing',
  startups: 'Startups',
  scaleups: 'Scaleups',
};

export default function BuildSitesSection() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('marketing');

  return (
    <section className="bg-white py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-5 md:px-[220px]">
        <h2 className="text-[40px] sm:text-[52px] md:text-[64px] leading-[1.1] font-bold text-black max-w-[820px] mb-8">
          Build sites of any size, solo or with your team.
        </h2>
        <div className="inline-flex items-center bg-gray-100 rounded-full p-1 mb-8 flex-wrap">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`px-5 py-2 text-sm rounded-full transition ${activeTab === tab ? 'tab-active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {TAB_LABELS[tab]}
            </button>
          ))}
        </div>
        <div className="max-w-[720px] mb-10">
          <p className="text-lg text-gray-500 leading-relaxed mb-4">
            Iterate at lightning speed. Quickly build unique landing pages or set up dedicated SEO pages to drive traffic to your website. Use built-in analytics or a 3rd party service to track everything.
          </p>
          <a href="#" className="text-framer-blue text-lg font-semibold hover:underline">Learn more</a>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-4 -mx-5 px-5 md:mx-0 md:px-0">
          <div className="flex-shrink-0 w-[756px] rounded-xl overflow-hidden card-border">
            <div className="browser-bar flex items-center gap-3 px-4 h-[34px]">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 9L8 14L15 4" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <span className="text-xs text-gray-500">Desktop · 1200</span>
              <div className="ml-auto flex items-center gap-1">
                <span className="text-xs text-gray-400">Breakpoint</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M4 6L7 9L10 6" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </div>
            </div>
            <div className="w-full h-[680px] bg-blue-500 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-blue-400 to-blue-600" />
              <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-yellow-100 to-transparent rounded-t-[100%]" />
              <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-48 h-48 bg-pink-400 rounded-full" />
              <div className="absolute top-10 right-10 text-white">
                <p className="text-4xl font-black italic">Year in<br /><span className="text-5xl">Motion</span></p>
              </div>
              <div className="absolute top-8 left-8 text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">2022</div>
            </div>
          </div>
          <div className="flex-shrink-0 w-[469px] rounded-xl overflow-hidden card-border">
            <div className="browser-bar flex items-center gap-3 px-4 h-[34px]">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 9L8 14L15 4" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <span className="text-xs text-gray-500">Tablet · 810</span>
              <div className="ml-auto flex items-center gap-1">
                <span className="text-xs text-gray-400">Breakpoint</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M4 6L7 9L10 6" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </div>
            </div>
            <div className="w-full h-[680px] bg-blue-500 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-blue-400 to-blue-600" />
              <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-yellow-100 to-transparent rounded-t-[80%]" />
              <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-36 h-36 bg-pink-400 rounded-full" />
            </div>
          </div>
          <div className="flex-shrink-0 w-[272px] rounded-xl overflow-hidden card-border">
            <div className="browser-bar flex items-center gap-3 px-4 h-[34px]">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 9L8 14L15 4" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <span className="text-xs text-gray-500">Mobile · 390</span>
            </div>
            <div className="w-full h-[680px] bg-blue-500 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-blue-400 to-blue-600" />
              <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-yellow-100 to-transparent rounded-t-[60%]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
