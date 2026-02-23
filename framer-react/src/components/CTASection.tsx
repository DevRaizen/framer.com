const CHECKS = ['Active community', '100 Free CMS Items', 'Publish for free', 'Unlimited Projects', 'Mac & Windows'];

export default function CTASection() {
  return (
    <section className="gradient-cta py-24 md:py-32 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 text-center relative z-10">
        <h2 className="text-[48px] sm:text-[64px] md:text-[80px] leading-[1.05] font-bold text-white max-w-[810px] mx-auto mb-10">
          Start your dream site with AI.
        </h2>
        <div className="max-w-[850px] mx-auto mb-10">
          <div className="bg-white/10 backdrop-blur-sm rounded-[24px] p-2.5 border border-white/10">
            <div className="flex items-center gap-4 bg-white/95 rounded-[18px] px-5 py-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="white" />
                </svg>
              </div>
              <input type="text" placeholder="An iOS to-do app startup called Magic" className="flex-1 text-base text-gray-500 bg-transparent outline-none placeholder-gray-400" />
              <button type="button" className="flex-shrink-0 flex items-center gap-2 bg-black text-white px-5 py-3 rounded-xl font-medium text-sm hover:bg-gray-800 transition">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1L10 6L15 8L10 10L8 15L6 10L1 8L6 6L8 1Z" fill="white" /></svg>
                Start with AI
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
          {CHECKS.map((label) => (
            <div key={label} className="flex items-center gap-2">
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none" className="check-icon">
                <path d="M1 6L6 11L15 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-white/80 text-base">{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-purple-700/30 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-700/20 rounded-full blur-[100px]" />
    </section>
  );
}
