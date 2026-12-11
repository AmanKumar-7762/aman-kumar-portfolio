import React, { useState } from "react";
import {
  FiMail,
  FiPhone,
  FiLink,
  FiSend,
} from "react-icons/fi";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import "./Contact.css";

/* ---------- MY DETAILS---------- */

const NAME = "Aman Kumar";
const EMAIL = "amanaryan7762@gmail.com";
const PHONE_TEXT = "+91 8434805641";
const PHONE_LINK = "+918434805641";
const LINKEDIN = "https://www.linkedin.com/in/aman-kumar-841ba52a4";
const GITHUB = "https://github.com/AmanKumar-7762";

const contactLinks = [
  { label: EMAIL, href: `mailto:${EMAIL}`, icon: FiMail },
  { label: PHONE_TEXT, href: `tel:${PHONE_LINK}`, icon: FiPhone },
  { label: "LinkedIn", href: LINKEDIN, icon: FiLink, external: true },
  { label: "GitHub", href: GITHUB, icon: FiLink, external: true },
];

const socials = [
  { label: "LinkedIn", href: LINKEDIN, icon: FaLinkedin, external: true },
  { label: "GitHub", href: GITHUB, icon: FaGithub, external: true },
  { label: "Email", href: `mailto:${EMAIL}`, icon: FaEnvelope },
];

/* ---------- COMPONENT ---------- */

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  // Opens the visitor's email app with the message already written.
  // (Swap this for EmailJS / Formspree / your own API if you want
  //  messages to arrive without an email app.)
  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = `Portfolio message from ${form.name}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;

    window.location.href =
      `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    setStatus("Opening your email app…");
  };

  return (
    <div className="contact-page">
      <div className="contact-main">
        {/* HEADER */}
        <header className="contact-header">
          <h2 className="contact-title">Contact</h2>
          <span className="contact-line" aria-hidden="true" />
          <p className="contact-subtitle">
            Open to new opportunities — let's build something solid
          </p>
        </header>

        {/* "SEND ME A MESSAGE" BADGE */}
        <h3 className="contact-badge">Send Me A Message</h3>

        {/* QUICK LINKS */}
        <ul className="contact-links">
          {contactLinks.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <Icon aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* FORM */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-field">
            <label htmlFor="contact-name">
              Your name <span aria-hidden="true">★</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
              autoComplete="name"
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-email">
              Your email <span aria-hidden="true">★</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </div>

          <div className="contact-field full">
            <label htmlFor="contact-message">
              Your message <span aria-hidden="true">★</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows="3"
              placeholder="Enter your needs"
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact-actions">
            <button type="submit" className="contact-submit">
              Send Message
              <FiSend aria-hidden="true" />
            </button>

            {status && (
              <p className="contact-status" role="status">
                {status}
              </p>
            )}
          </div>
        </form>
      </div>

      {/* FOOTER */}
      <footer className="contact-footer">
        <p className="footer-copy">
          © {new Date().getFullYear()} {NAME}. All rights reserved.
        </p>

        <nav className="footer-links" aria-label="Legal">
          <a href="#contact">Privacy Policy</a>
          <a href="#contact">Terms &amp; Conditions</a>
        </nav>

        <div className="footer-socials">
          {socials.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                {...(item.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <Icon aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </footer>
    </div>
  );
}

export default Contact;