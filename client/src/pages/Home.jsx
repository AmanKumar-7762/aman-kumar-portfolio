import React from "react";
import { FiMail, FiLink, FiPhone, FiDownload } from "react-icons/fi";
import "./Home.css";

/* ---------- My DETAILS () ---------- */

const EMAIL = "amanaryan7762@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/aman-kumar-841ba52a4";
const GITHUB = "https://github.com/AmanKumar-7762";
const PHONE_LINK = "+918434805641";
const PHONE_TEXT = "+91 8434805641";

const details = [
  { href: `mailto:${EMAIL}`, text: EMAIL, icon: FiMail },
  {
    href: LINKEDIN,
    text: "linkedin.com/in/aman-kumar-841ba52a4",
    icon: FiLink,
    external: true,
  },
  {
    href: GITHUB,
    text: "github.com/AmanKumar-7762",
    icon: FiLink,
    external: true,
  },
  { href: `tel:${PHONE_LINK}`, text: PHONE_TEXT, icon: FiPhone },
];

const tags = ["Backend", "Full-Stack", "API Development", "Database Design"];

function Home() {
  return (
    <div className="home-page">
      {/* HEADER */}
      <header className="home-header">
        <a href="#home" className="home-brand">
          <span>&lt;/&gt;</span>
          <strong>Aman Kumar</strong>
        </a>

        <a href="#contact" className="header-contact">
          Contact Me
        </a>
      </header>

      {/* HOME LAYOUT */}
      <div className="home-layout">
        {/* PROFILE CARD */}
        <aside className="profile-card">
          <div className="profile-top">
            <img
              src="/profile.jpeg"
              alt="Aman Kumar"
              className="profile-photo"
            />

            <h2>Aman Kumar</h2>
            <p>Full-Stack Developer</p>
          </div>

          {/* PROFILE DETAILS */}
          <div className="profile-details">
            {details.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.text}
                  href={item.href}
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <span className="detail-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="detail-text">{item.text}</span>
                </a>
              );
            })}
          </div>

          {/* SKILL TAGS */}
          <div className="profile-tags">
            {tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          {/* DOWNLOAD CV */}
          <a href="/Aman-Kumar.pdf" className="download-cv" download>
            Download CV
            <FiDownload aria-hidden="true" />
          </a>
        </aside>

        {/* HERO SECTION */}
        <section className="hero-section">
          <div className="hero-content">
            <span className="hero-html">&lt;h1&gt;</span>

            <h1>
              Hey,
              <br />
              I’m <span>Aman</span>,
              <br />
              Full-Stack Developer
            </h1>

            <span className="hero-html closing">&lt;/h1&gt;</span>

            <span className="hero-html paragraph-tag">&lt;p&gt;</span>

            <p className="hero-description">
              I am a passionate Full-Stack Developer with a strong interest in Backend Engineering, Artificial Intelligence, and Generative AI. I enjoy building scalable web applications, designing efficient REST APIs, and developing backend systems that solve real-world problems. I've gained hands-on experience through internships and independent projects.
            </p>

            <span className="hero-html closing">&lt;/p&gt;</span>

            <a href="#contact" className="talk-button">
              Let’s Talk
              <span>
                <FiMail aria-hidden="true" />
              </span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;