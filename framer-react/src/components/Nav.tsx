import { useState, useEffect } from 'react';
import MobileMenu from './MobileMenu';

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navStyle = scrolled ? { borderBottom: '1px solid rgba(0, 0, 0, 0.06)' as const } : undefined;

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 nav-blur" style={navStyle}>
        <div className="max-w-[1440px] mx-auto px-5">
          <div className="flex items-center justify-between h-[60px]">
            <div className="flex items-center gap-[54px]">
              <a href="#" className="flex items-center gap-[10px]">
                <svg width="12" height="18" viewBox="0 0 12 18" fill="none">
                  <path d="M0 12H4V18L12 6H8V0L0 12Z" fill="#0099FF" />
                </svg>
                <span className="text-[17px] font-semibold text-[#191919] leading-[18px]">Framer</span>
              </a>
              <div className="hidden lg:flex items-center gap-[20px] xl:gap-[36px] 2xl:gap-[54px]">
                <a href="#" className="flex items-center gap-[6px] text-[15px] xl:text-[17px] font-semibold text-[#191919] leading-[18px] hover:opacity-70 transition whitespace-nowrap">Why Framer
                  <svg width="6" height="3" viewBox="0 0 6 3" fill="none"><path d="M0.5 0.5L3 2.5L5.5 0.5" stroke="#191919" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </a>
                <a href="#" className="text-[15px] xl:text-[17px] font-semibold text-[#191919] leading-[18px] hover:opacity-70 transition whitespace-nowrap">Templates</a>
                <a href="#" className="text-[15px] xl:text-[17px] font-semibold text-[#191919] leading-[18px] hover:opacity-70 transition whitespace-nowrap">Community</a>
                <a href="#" className="flex items-center gap-[6px] text-[15px] xl:text-[17px] font-semibold text-[#191919] leading-[18px] hover:opacity-70 transition whitespace-nowrap">Resources
                  <svg width="6" height="3" viewBox="0 0 6 3" fill="none"><path d="M0.5 0.5L3 2.5L5.5 0.5" stroke="#191919" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </a>
                <a href="#" className="text-[15px] xl:text-[17px] font-semibold text-[#191919] leading-[18px] hover:opacity-70 transition whitespace-nowrap">Awards</a>
                <a href="#" className="text-[15px] xl:text-[17px] font-semibold text-[#191919] leading-[18px] hover:opacity-70 transition whitespace-nowrap">Feed</a>
                <a href="#" className="text-[15px] xl:text-[17px] font-semibold text-[#191919] leading-[18px] hover:opacity-70 transition whitespace-nowrap">Business</a>
                <a href="#" className="text-[15px] xl:text-[17px] font-semibold text-[#191919] leading-[18px] hover:opacity-70 transition whitespace-nowrap">Pricing</a>
              </div>
            </div>
            <div className="flex items-center gap-[14px]">
              <a href="#" className="hidden sm:block text-[17px] font-semibold text-[#191919] opacity-60 leading-[18px] hover:opacity-100 transition">Log in</a>
              <a href="#" className="signup-btn text-[18px] font-semibold text-white px-4 py-[9.5px] rounded-[12px] tracking-[-0.2px] leading-[18px] border border-white/10 hover:brightness-110 transition">Sign up</a>
              <button type="button" className="lg:hidden ml-1 p-1" onClick={() => setMenuOpen(true)} aria-label="Open menu">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 6H21M3 12H21M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              </button>
            </div>
          </div>
        </div>
      </nav>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
