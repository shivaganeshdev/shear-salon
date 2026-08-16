import Header from "@/components/Header";
import HeroImage from "@/components/HeroImage";
import Philosophy from "@/components/Philosophy";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import BookingCTA from "@/components/BookingCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-grow">
        <HeroImage />
        <Philosophy />
        <Services />
        <Gallery />
        <BookingCTA />
      </main>
      <Footer />
    </>
  );
}