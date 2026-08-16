export default function BookingCTA() {
  return (
    <section id="booking" className="py-24 lg:py-40 bg-white px-6">
      <div className="max-w-[1440px] mx-auto rounded-[140px] bg-[rgb(12,11,8)] p-12 lg:p-32 text-center text-white overflow-hidden relative">
        {/* Floating background letter */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <span className="font-[family-name:var(--font-unbounded)] font-bold text-[40vw] leading-none">S</span>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto space-y-10">
          <h3 className="font-[family-name:var(--font-sacramento)] text-5xl text-[#C5A059]">
            Secure Your Session
          </h3>
          <h2 className="font-[family-name:var(--font-unbounded)] text-4xl lg:text-6xl font-bold uppercase leading-tight">
            Define Your Look
          </h2>
          <p className="font-[family-name:var(--font-figtree)] text-lg opacity-70">
            Experience the transformation. Private consultations available by appointment only.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 pt-6">
            <a
              href="#"
              className="bg-white text-[rgb(12,11,8)] rounded-[20px] px-12 py-6 font-[family-name:var(--font-unbounded)] font-bold uppercase text-sm tracking-widest hover:bg-[#C5A059] hover:text-[rgb(12,11,8)] transition-all duration-300"
            >
              Book Online
            </a>
            <a
              href="tel:+442079460123"
              className="border border-white rounded-[20px] px-12 py-6 font-[family-name:var(--font-unbounded)] font-bold uppercase text-sm tracking-widest hover:bg-white hover:text-[rgb(12,11,8)] transition-all duration-300"
            >
              Call Atelier
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}