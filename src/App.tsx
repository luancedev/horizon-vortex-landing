import "./App.css";
import { Footer } from "./components/layout/Footer";
import { NavBar } from "./components/layout/Navbar";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Hero } from "./sections/Hero";
import { Services } from "./sections/Services";

function App() {
  return (
    <>
      <NavBar />
      <main className="items-center justify-center flex-1 min-h-screen">
        <Hero />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
