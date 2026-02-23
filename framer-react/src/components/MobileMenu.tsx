import { useEffect } from 'react';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const links = ['Why Framer', 'Templates', 'Community', 'Resources', 'Awards', 'Feed', 'Business', 'Pricing'];

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <div
      className={`fixed inset-0 z-[60] bg-white transform transition-transform duration-300 lg:hidden ${open ? 'translate-x-0' : 'translate-x-full'}`}
    >
      <div className="flex items-center justify-between p-5">
        <a href="#" className="flex items-center gap-[10px]">
          <svg width="12" height="18" viewBox="0 0 12 18" fill="none"><path d="M0 12H4V18L12 6H8V0L0 12Z" fill="#0099FF" /></svg>
          <span className="text-[17px] font-semibold text-[#191919]">Framer</span>
        </a>
        <button type="button" onClick={onClose} className="p-2" aria-label="Close menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
      </div>
      <div className="flex flex-col gap-1 px-5 pt-4">
        {links.map((label) => (
          <a key={label} href="#" className="text-lg font-semibold py-3 border-b border-gray-100" onClick={onClose}>
            {label}
          </a>
        ))}
        <div className="flex items-center gap-4 pt-6">
          <a href="#" className="text-[17px] font-semibold text-[#191919] opacity-60" onClick={onClose}>Log in</a>
          <a href="#" className="signup-btn text-[17px] font-semibold text-white px-5 py-2.5 rounded-[12px]" onClick={onClose}>Sign up</a>
        </div>
      </div>
    </div>
  );
}
