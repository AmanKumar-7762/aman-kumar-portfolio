import React from "react";
import "./About.css";

const approach = [
  {
    number: "01",
    title: "Understand",
    description: "Understand requirements and identify the actual problem.",
  },
  {
    number: "02",
    title: "Architect",
    description: "Plan application structure, database, and data flow.",
  },
  {
    number: "03",
    title: "Build",
    description: "Convert ideas into clean and functional applications.",
  },
  {
    number: "04",
    title: "Refine",
    description: "Test, optimize, and improve the final solution.",
  },
];

function About() {
  return (
    <section className="about-page" id="about">
      <div className="about-container">
        {/* TITLE */}
        <h1 className="about-title">About Me</h1>

        <div className="about-layout">
          {/* LEFT – DESCRIPTION */}
          <article className="about-description-card">
            <span className="about-html-tag">&lt;p&gt;</span>

            <h2>Hello!</h2>

            <p>
              I’m a Computer Science and Engineering student at{" "}
              <span className="about-highlight">Techno Main, Salt Lake</span>,
              with a strong interest in building{" "}
              <span className="about-highlight">
                practical, scalable software solutions
              </span>
              . I enjoy turning real-world problems into reliable web
              applications.
            </p>

            <p>
              I enjoy working across the full stack, from creating responsive
              user interfaces to developing backend systems,{" "}
              <span className="about-highlight">REST APIs</span>, and database
              structures that power an application.
            </p>

            <p>
              My technical interests include{" "}
              <span className="about-highlight">
                React.js, Node.js, Express.js, MongoDB
              </span>
              , and <span className="about-highlight">MySQL</span>, along with
              JavaScript, C++, Java, and Python.
            </p>

            <p>
              Through academic and independent projects, I’ve built
              applications such as an{" "}
              <span className="about-highlight">
                AI-Powered Mock Interview Platform
              </span>{" "}
              and a{" "}
              <span className="about-highlight">
                Charity &amp; Donation Management Platform
              </span>
              .
            </p>

            <p>
              I believe in writing{" "}
              <span className="about-highlight">clean code</span>, learning new
              technologies, and continuously improving my development skills to
              build solutions that are not only functional but also
              maintainable as they grow.
            </p>

            <span className="about-html-tag">&lt;/p&gt;</span>
          </article>

          {/* RIGHT – MY APPROACH */}
          <aside className="approach-card">
            <span className="approach-label">MY APPROACH</span>

            <h2>
              From ideas to
              <br />
              practical solutions.
            </h2>

            {approach.map((item) => (
              <div className="approach-item" key={item.number}>
                <span className="approach-number">{item.number}</span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}

export default About;