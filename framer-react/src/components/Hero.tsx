const LOGOS = ['MessageBird', 'rarify', '_zapier', 'SUPERHUMAN', 'LottieFiles', 'dribbble', 'MR MARVIS', 'HODINKEE'];

export default function Hero() {
  return (
    <section className="gradient-hero pt-[60px]">
      <div className="max-w-[1440px] mx-auto px-5">
        <div className="flex flex-col items-center pt-[98px] md:pt-[148px]">
          <a href="#" className="flex items-center gap-[8px] text-[20px] font-bold mb-[46px] hover:opacity-80 transition tracking-[-0.4px]">
            <span className="gradient-badge-text">Announcing Framer AI</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2.5 6H9.5M9.5 6L6.5 3M9.5 6L6.5 9" stroke="#06CCFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <h1 className="text-center text-[42px] sm:text-[52px] md:text-[60px] lg:text-[66px] leading-[1] font-bold text-[#222] max-w-[700px] mb-[46px] tracking-[-2.5px]">
            Start your dream site with AI. Zero code, maximum speed.
          </h1>
          <div className="w-full max-w-[800px] mb-[80px]">
            <div className="rounded-[36px] p-[10px]" style={{ background: 'linear-gradient(to bottom, rgba(0,187,255,0.1), rgba(196,77,255,0.1))', boxShadow: '0 34px 200px rgba(0,0,0,0.1), 0 20px 40px rgba(0,0,0,0.15)' }}>
              <div className="flex items-center bg-gradient-to-b from-white/80 to-white rounded-[26px] shadow-[0_1px_4px_rgba(0,0,0,0.05)] h-[90px] px-5">
                <div className="flex-shrink-0 w-[48px] h-[48px] rounded-[14px] flex items-center justify-center" style={{ background: 'linear-gradient(to right, rgba(27,187,255,0.1), rgba(167,129,255,0.1))' }}>
                  <svg width="21" height="15" viewBox="0 0 21 15" fill="none">
                    <path d="M10.5 0L12.5 5.5L18 7.5L12.5 9.5L10.5 15L8.5 9.5L3 7.5L8.5 5.5L10.5 0Z" fill="url(#ai-grad)" />
                    <defs><linearGradient id="ai-grad" x1="3" y1="0" x2="18" y2="15"><stop stopColor="#0099FF" /><stop offset="1" stopColor="#CC00FF" /></linearGradient></defs>
                  </svg>
                </div>
                <input type="text" placeholder="An iOS to-do app startup called Magic" className="flex-1 text-[16px] text-gray-500 bg-transparent outline-none placeholder-gray-400 ml-4" />
                <button type="button" className="flex-shrink-0 flex items-center gap-2 ai-btn-gradient text-white px-5 py-3 rounded-[14px] font-semibold text-[20px] tracking-[-0.1px] hover:brightness-110 transition shadow-[0_0.7px_0.7px_-1.25px_rgba(0,0,0,0.18),0_2.7px_2.7px_-2.5px_rgba(0,0,0,0.16),0_12px_12px_-3.75px_rgba(0,0,0,0.06)]">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 1L12 7L18 10L12 13L10 19L8 13L2 10L8 7L10 1Z" fill="white" /></svg>
                  Start with AI
                </button>
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-500 mb-4">Large <strong className="font-semibold text-gray-700">businesses</strong> already run their site on Framer</p>
          <div className="w-full max-w-[1354px] overflow-hidden mb-[50px]">
            <div className="flex items-center gap-[48px] logo-scroll whitespace-nowrap py-3">
              {[...LOGOS, ...LOGOS].map((name, i) => (
                <span key={`${name}-${i}`} className={`text-gray-400 text-lg font-bold ${name === 'SUPERHUMAN' ? 'tracking-[0.3em]' : name === 'MessageBird' || name === 'HODINKEE' ? 'tracking-wider' : name === 'dribbble' ? 'italic' : ''}`}>
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
