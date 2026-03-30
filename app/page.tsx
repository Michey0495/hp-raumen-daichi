import LoadingScreen from "./components/LoadingScreen";
import ScrollAnimator from "./components/ScrollAnimator";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Concept from "./components/Concept";
import MenuPreview from "./components/MenuPreview";
import Access from "./components/Access";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollAnimator />
      <Header />
      <main>
        <Hero />
        <Concept />
        <MenuPreview />
        <Access />
      </main>
      <Footer />
    </>
  );
}
