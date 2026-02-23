import { testimonials } from '../data/testimonials';

function linkifyQuote(quote: string) {
  const parts = quote.split(/(@\w+)|(https?:\S+)/g).filter(Boolean);
  return parts.map((part, i) => {
    if (part!.startsWith('@') || part!.startsWith('http')) {
      return <a key={i} href="#" className="text-framer-blue">{part}</a>;
    }
    return <span key={i}>{part}</span>;
  });
}

export default function TestimonialsSection() {
  const cols = 5;
  const perCol = Math.ceil(testimonials.length / cols);
  const columns = Array.from({ length: cols }, (_, colIndex) =>
    testimonials.slice(colIndex * perCol, colIndex * perCol + perCol)
  );

  return (
    <section className="bg-white py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-5">
        <div className="mb-16 max-w-[700px] px-5 md:px-[50px]">
          <h2 className="text-[40px] sm:text-[52px] md:text-[64px] leading-[1.05] font-bold text-black mb-6">
            Tons of others love building and shipping sites with Framer.
          </h2>
          <a href="#" className="text-framer-blue text-lg font-semibold hover:underline">Join the Community</a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 px-5 md:px-0">
          {columns.map((col, colIdx) => (
            <div key={colIdx} className="masonry-col">
              {col.map((t) => (
                <div key={t.handle} className="testimonial-card p-[30px]">
                  <div className="flex items-center gap-3 mb-4">
                    <img src={t.avatar} alt={t.name} className="w-[50px] h-[50px] rounded-full object-cover" />
                    <div>
                      <p className="font-semibold text-sm">{t.name}</p>
                      <p className="text-gray-500 text-sm">{t.handle}</p>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed">{linkifyQuote(t.quote)}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
