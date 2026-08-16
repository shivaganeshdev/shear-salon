"use client";

export default function Footer() {
  return (
    <footer className="bg-[rgb(12,11,8)] text-white pt-20 pb-10 px-6 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 mb-20">
          {/* Newsletter */}
          <div className="flex flex-col gap-6">
            <h3 className="font-[family-name:var(--font-unbounded)] text-2xl uppercase font-bold">
              Stay Sharp
            </h3>
            <p className="font-[family-name:var(--font-figtree)] text-lg opacity-60 max-w-sm">
              Join our inner circle for exclusive styling tips and seasonal lookbooks.
            </p>
            <form className="flex border-b border-white/20 pb-2 w-full max-w-md">
              <input
                type="email"
                placeholder="Your Email"
                className="bg-transparent border-none outline-none flex-grow font-[family-name:var(--font-figtree)] text-lg py-2 placeholder:text-white/40"
              />
              <button
                type="submit"
                className="font-[family-name:var(--font-unbounded)] uppercase text-sm font-bold tracking-widest hover:text-[#C5A059] transition-colors"
              >
                Join
              </button>
            </form>
          </div>

          {/* Address & Social */}
          <div className="flex flex-col lg:items-end gap-4 text-left lg:text-right">
            <p className="font-[family-name:var(--font-figtree)] text-xl">
              124 Savile Row, Mayfair<br />
              London, W1S 3PR
            </p>
            <p className="font-[family-name:var(--font-figtree)] text-xl">
              +44 (0) 20 7946 0123
            </p>
            <div className="flex gap-6 mt-4">
              {["Instagram", "Vogue", "Journal"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="hover:text-[#C5A059] transition-colors font-[family-name:var(--font-unbounded)] uppercase text-xs tracking-tighter"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Giant SHEAR Text */}
        <div className="text-center mt-10">
          <h2 className="font-[family-name:var(--font-unbounded)] font-bold text-[12vw] leading-none select-none opacity-10 pointer-events-none">
            SHEAR
          </h2>
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/20 pt-10 mt-10 opacity-40 text-sm">
          <p>© 2024 SHEAR ATELIER. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}