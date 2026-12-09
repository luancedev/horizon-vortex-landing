import "./App.css";
import { Footer } from "./components/layout/Footer";
import { NavBar } from "./components/layout/Navbar";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { DiagnosticForm } from "./sections/DiagnosticForm";
import { Faq } from "./sections/Faq";
import { Hero } from "./sections/Hero";
import { Metodology } from "./sections/Metodology";
import { Services } from "./sections/Services";

function App() {
  return (
    <>
      <NavBar />
      <main className="items-center justify-center flex-1 min-h-screen bg-background">
        <Hero />
        <About />
        <Services />
        <Metodology />
        <DiagnosticForm />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
