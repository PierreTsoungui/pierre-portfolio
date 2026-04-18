import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SkillsBar from "./components/SkillsBar";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./index.css";

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <SkillsBar />
        <About />
        <Projects />
        <Experience />
        <Certificates />
        <Contact  />
        <Footer />
      </main>
    </div>
  );
}

export default App;