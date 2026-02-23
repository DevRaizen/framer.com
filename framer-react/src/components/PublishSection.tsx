export default function PublishSection() {
  return (
    <section
      className="publish-section relative overflow-hidden"
      style={{ height: 836, background: "url('/assets/images/Publish.png') center / 100% 100% no-repeat" }}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10">
        <h2 className="text-[44px] sm:text-[54px] md:text-[64px] leading-[1.05] font-bold text-white max-w-[745px] mb-10">
          Ready to go live? Just hit publish — no rebuilding, no code.
        </h2>
        <a href="#" className="inline-block relative group">
          <span className="block text-[48px] sm:text-[56px] md:text-[72px] font-bold text-white bg-framer-blue hover:brightness-110 transition px-10 py-4 rounded-[24px]" style={{ boxShadow: '0 0 80px rgba(0,153,255,0.6), 0 0 160px rgba(0,153,255,0.3)' }}>Publish</span>
          <svg className="absolute -bottom-8 left-1/2 -translate-x-1/2" width="28" height="34" viewBox="0 0 28 34" fill="none">
            <path d="M2 2L12 14L2 26" stroke="white" strokeWidth="3" fill="none" />
            <path d="M12 14L22 8L14 28L12 14Z" fill="white" opacity="0.9" />
          </svg>
        </a>
      </div>
    </section>
  );
}
