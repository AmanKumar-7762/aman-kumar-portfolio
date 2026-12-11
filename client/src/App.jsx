
import React, { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Contact from "./pages/Contact";

function App() {
  const [activePage, setActivePage] = useState("home");

  const sections = [
    "home",
    "about",
    "skills",
    "projects",
    "experience",
    "contact",
  ];

  // Navbar icon click par section tak scroll
  const handleNavigate = (page) => {
    document.getElementById(page)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Scroll karne par active navbar icon update
  useEffect(() => {
    const handleScroll = () => {
      let current = "home";

      sections.forEach((section) => {
        const element = document.getElementById(section);

        if (element) {
          const position = element.getBoundingClientRect();

          if (position.top <= window.innerHeight * 0.45) {
            current = section;
          }
        }
      });

      setActivePage(current);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      {/* ALL PAGES */}
      <main className="page-container">

        <section id="home" className="portfolio-section">
          <Home />
        </section>

        <section id="about" className="portfolio-section">
          <About />
        </section>

        <section id="skills" className="portfolio-section">
          <Skills />
        </section>

        <section id="projects" className="portfolio-section">
          <Projects />
        </section>

        <section id="experience" className="portfolio-section">
          <Experience />
        </section>

        <section id="contact" className="portfolio-section">
          <Contact />
        </section>

      </main>
    </div>
  );
}

export default App;
