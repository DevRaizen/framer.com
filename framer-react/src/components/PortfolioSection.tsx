export default function PortfolioSection() {
  return (
    <section className="relative hidden md:block bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto relative pb-[80px] px-4 lg:px-[60px] xl:px-[120px] Portfolio-Section">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1440px] h-[835px] pointer-events-none">
          <div className="absolute bottom-0 left-[-100px] w-[834px] h-[485px] rounded-[50%] bg-[radial-gradient(ellipse_at_center,_#4AB8FF_0%,_#0066CC_60%,_transparent_100%)] opacity-50 blur-[60px]" />
          <div className="absolute bottom-0 right-[-100px] w-[834px] h-[485px] rounded-[50%] bg-[radial-gradient(ellipse_at_center,_#C56AFF_0%,_#8000CC_60%,_transparent_100%)] opacity-50 blur-[60px]" />
        </div>
        <img src="/assets/images/Portfolio-Frame.png" alt="Framer Editor — Creative Portfolio" className="relative z-10 w-full max-w-[1200px] mx-auto rounded-[17px] shadow-[0px_17px_33px_rgba(0,0,0,0.1)]" />
      </div>
    </section>
  );
}
