const portfolio = [
  {
    title: "Silver Sculpt",
    image: "https://images.pexels.com/photos/19311021/pexels-photo-19311021.jpeg?w=600&h=800&fit=crop",
    offset: "",
  },
  {
    title: "The Gentleman",
    image: "https://images.pexels.com/photos/17897804/pexels-photo-17897804.jpeg?w=600&h=800&fit=crop",
    offset: "lg:translate-y-20",
  },
  {
    title: "Tapestry Braid",
    image: "https://images.pexels.com/photos/7190007/pexels-photo-7190007.jpeg?w=600&h=800&fit=crop",
    offset: "",
  },
];

export default function Gallery() {
  return (
    <section className="py-24 lg:py-40 bg-white px-6">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-[family-name:var(--font-unbounded)] text-4xl lg:text-7xl font-bold uppercase">
            The Portfolio
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal-stagger">
          {portfolio.map((item) => (
            <div
              key={item.title}
              className={`rounded-[40px] overflow-hidden bg-[rgb(12,11,8)] aspect-[3/4] relative group ${item.offset}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-black/40 flex items-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <p className="font-[family-name:var(--font-unbounded)] font-bold uppercase tracking-widest text-white">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}