export default function Philosophy() {
  return (
    <section id="philosophy" className="py-24 lg:py-40 bg-white px-6">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h3 className="font-[family-name:var(--font-sacramento)] text-4xl text-[#C5A059]">
            The Art of the Cut
          </h3>
          <h2 className="font-[family-name:var(--font-unbounded)] text-4xl lg:text-6xl font-bold uppercase leading-tight">
            Every strand is a <span className="block">canvas.</span>
          </h2>
          <p className="font-[family-name:var(--font-figtree)] text-lg lg:text-xl text-gray-500 leading-relaxed max-w-xl">
            We don&apos;t just cut hair; we sculpt confidence. Our master stylists blend classic techniques
            with avant-garde vision to create looks that are uniquely yours.
          </p>
          <div className="pt-6">
            <a
              href="#booking"
              className="inline-block border border-[rgb(12,11,8)] rounded-[20px] px-10 py-5 font-[family-name:var(--font-unbounded)] font-bold uppercase text-sm tracking-widest hover:bg-[rgb(12,11,8)] hover:text-white transition-all duration-300"
            >
              Our Heritage
            </a>
          </div>
        </div>

        <div className="relative group">
          <div className="rounded-[40px] overflow-hidden bg-[rgb(12,11,8)] aspect-[4/5]">
            <img
              src="https://images.pexels.com/photos/29096366/pexels-photo-29096366.jpeg?w=800&h=1000&fit=crop"
              alt="Styling in progress"
              className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-1000"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 bg-white p-10 rounded-[40px] shadow-xl hidden md:block max-w-xs">
            <p className="font-[family-name:var(--font-figtree)] text-lg italic">
              &ldquo;Precision is the difference between a haircut and a transformation.&rdquo;
            </p>
            <p className="font-[family-name:var(--font-unbounded)] font-bold text-sm uppercase mt-4 text-[#C5A059]">
              — Julian Thorne, Founder
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}