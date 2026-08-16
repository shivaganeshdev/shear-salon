export default function HeroImage() {
  return (
    <section className="bg-white w-full flex flex-col items-center justify-center overflow-hidden px-4 lg:px-10 pb-20">
      <div className="max-w-[1440px] w-full h-[500px] lg:h-[900px] relative overflow-hidden rounded-[140px]">
        <div className="w-full h-full overflow-hidden bg-[rgb(12,11,8)]">
          <img
            src="https://images.pexels.com/photos/4974568/pexels-photo-4974568.jpeg?w=1920&h=1080&fit=crop"
            alt="High-End Salon Interior"
            className="w-full h-full object-cover opacity-80 image-zoom-hidden"
          />
        </div>
      </div>
    </section>
  );
}