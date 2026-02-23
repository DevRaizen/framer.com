export default function DesignCanvasSection() {
  return (
    <section className="canvas-section py-0 relative">
      <div
        className="w-full relative overflow-hidden"
        style={{ height: 880, background: "url('/assets/images/Designsites.png') center / 100% 100% no-repeat" }}
      >
        <div className="absolute top-[43%] left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-[960px] w-full text-center px-5 z-10">
          <h2 className="text-[40px] sm:text-[52px] md:text-[64px] leading-[1.05] font-bold text-black">
            Design sites on a freeform canvas. Add animations, interactions and a CMS.
          </h2>
        </div>
      </div>
    </section>
  );
}
