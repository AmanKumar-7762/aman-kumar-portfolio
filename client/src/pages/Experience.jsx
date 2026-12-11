
import React from "react";
import "./Experience.css";

function Experience() {
  return (
    <div className="experience-page">
      <div className="experience-container">

        {/* Section Heading */}
        <div className="experience-header">
          <h1>Experience</h1>

          <div className="experience-underline"></div>

          <p>My Journey, Activities & Learning</p>
        </div>

        {/* Experience Details */}
        <div className="experience-content">

          <div className="experience-top">
            <h2>College Hackathon Participant</h2>

            <span className="experience-date">
              College Activities
            </span>
          </div>

          <ul className="experience-details">
            <li>
              Participated in college-level hackathons to explore
              innovative ideas and technology-driven solutions.
            </li>

            <li>
              Explored real-world problem statements and learned
              creative approaches to problem-solving.
            </li>

            <li>
              Gained practical exposure to teamwork, technical
              discussions, and collaborative learning.
            </li>

            <li>
              Improved communication, creativity, and
              time-management skills through hackathon activities.
            </li>
          </ul>

        </div>

        {/* Tags */}
        <div className="experience-tags">
          <span>Hackathon</span>
          <span>Innovation</span>
          <span>Problem Solving</span>
          <span>Teamwork</span>
          <span>Learning</span>
        </div>

        {/* Bottom Buttons */}
        <div className="experience-bottom">

          <div className="experience-indicator">
            <span className="active-line"></span>
            <span className="inactive-line"></span>
          </div>

          <div className="experience-buttons">

            <a
              href="YOUR_LINKEDIN_PROFILE_URL"
              target="_blank"
              rel="noopener noreferrer"
              className="experience-btn primary-btn"
            >
              View LinkedIn
            </a>

            <a
              href="#contact"
              className="experience-btn secondary-btn"
            >
              Contact Me
            </a>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Experience;
