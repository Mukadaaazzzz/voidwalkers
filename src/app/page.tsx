import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EnterVoid from "@/components/EnterVoid";
import Collection from "@/components/Collection";
import TheOrder from "@/components/TheOrder";
import Gathering from "@/components/Gathering";
import FAQ from "@/components/FAQ";
import JoinVoid from "@/components/JoinVoid";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <EnterVoid />
        <Collection />
        <TheOrder />
        <Gathering />
        <FAQ />
        <JoinVoid />
      </main>
      <Footer />
    </>
  );
}
