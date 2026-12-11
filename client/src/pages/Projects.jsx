
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./Projects.css";

/* =========================================
   PROJECT DATA
========================================= */

const projects = [
  {
    id: "prepnexa-ai",
    title: "AI-Powered Mock Interview & Candidate Assessment Platform",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "AI APIs",
    ],
    status: "IN DEVELOPMENT",
    summary:
      "An intelligent interview preparation platform that helps students and job seekers practice job-role-based mock interviews, analyze their answers, and improve their interview performance.",

    details: [
      "PrepNexa AI is an AI-powered mock interview and candidate assessment platform designed to help students and job seekers prepare for technical and professional interviews.",

      "Candidates can select a target job role, upload their resume, practice interview questions, and review performance insights. The platform is currently under development, with backend services and AI integration being progressively developed.",
    ],

    features: [
      "Resume-based interview preparation",
      "Job-role-based interview preparation",
      "AI-generated interview questions",
      "Interactive mock interview experience",
      "AI-powered answer evaluation (in development)",
      "Performance analysis and personalized feedback",
      "Personalized candidate dashboard",
      "Responsive user interface",
      "Light and dark mode",
    ],

    images: [
      "/projects/ai-interview-1.webp",
      "/projects/ai-interview-2.webp",
      "/projects/ai-interview-3.webp",
      "/projects/ai-interview-4.webp",
    ],

    githubUrl:
      "https://github.com/AmanKumar-7762/PrepNexa-AI",
  },

  {
    id: "customer-support-analytics",

    title: "Customer Support & Helpdesk Analytics",

    tech: [
      "SQL",
      "MySQL",
      "Data Analytics",
      "Data Visualization",
    ],

    status: "COMPLETED",

    summary:
      "An SQL-based analytics project focused on analyzing customer support tickets, resolution performance, agent productivity, and customer satisfaction.",

    details: [
      "Customer Support & Helpdesk Analytics is a data analytics project that uses SQL to explore support operations and understand ticket resolution performance.",

      "The project focuses on ticket priorities, resolved and open tickets, customer satisfaction, service-level performance, agent productivity, and daily ticket volume.",
    ],

    features: [
      "Customer support ticket analysis",
      "Ticket priority analysis",
      "Resolved and open ticket tracking",
      "Customer satisfaction analysis",
      "SLA performance analysis",
      "Agent productivity analysis",
      "Average resolution time analysis",
      "Daily ticket volume analysis",
    ],

    images: [
      "/projects/customer-support-analytics.png",
    ],

    githubUrl:
      "https://github.com/AmanKumar-7762/Customer-Support-Helpdesk-Analytics",
  },
];

function Projects() {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);
  const viewerRef = useRef(null);

  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState(0);

  const project = projects[activeProjectIndex];

  /* =========================================
     INTERACTIVE MOUSE-REACTIVE GRID BACKGROUND
  ========================================= */

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;

    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let animationFrame;

    const spacing = 65;
    const influenceRadius = 190;
    const maxDisplacement = 48;
    const spring = 0.12;

    const mouse = {
      x: -1000,
      y: -1000,
      active: false,
    };

    let points = [];

    const resizeCanvas = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      points = [];

      const columns = Math.ceil(width / spacing) + 2;
      const rows = Math.ceil(height / spacing) + 2;

      for (let row = -1; row < rows; row++) {
        const line = [];

        for (let col = -1; col < columns; col++) {
          line.push({
            baseX: col * spacing,
            baseY: row * spacing,
            offsetX: 0,
            offsetY: 0,
            x: col * spacing,
            y: row * spacing,
            strength: 0,
          });
        }

        points.push(line);
      }
    };

    const handleMouseMove = (event) => {
      const rect = section.getBoundingClientRect();

      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      points.forEach((line) => {
        line.forEach((point) => {
          let targetX = 0;
          let targetY = 0;
          let strength = 0;

          if (mouse.active) {
            const dx = point.baseX - mouse.x;
            const dy = point.baseY - mouse.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < influenceRadius && distance > 0) {
              strength = 1 - distance / influenceRadius;

              const force =
                Math.pow(strength, 2) * maxDisplacement;

              targetX = (dx / distance) * force;
              targetY = (dy / distance) * force;
            }
          }

          point.offsetX +=
            (targetX - point.offsetX) * spring;

          point.offsetY +=
            (targetY - point.offsetY) * spring;

          point.x = point.baseX + point.offsetX;
          point.y = point.baseY + point.offsetY;

          point.strength +=
            (strength - point.strength) * spring;
        });
      });

      ctx.lineWidth = 1;

      // Horizontal lines
      points.forEach((line) => {
        for (let i = 0; i < line.length - 1; i++) {
          const a = line[i];
          const b = line[i + 1];

          const strength = Math.max(
            a.strength,
            b.strength
          );

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);

          ctx.strokeStyle =
            strength > 0.03
              ? `rgba(0, 230, 195, ${0.15 + strength * 0.55})`
              : "rgba(190, 210, 220, 0.15)";

          ctx.stroke();
        }
      });

      // Vertical lines
      if (points.length) {
        for (
          let col = 0;
          col < points[0].length;
          col++
        ) {
          for (
            let row = 0;
            row < points.length - 1;
            row++
          ) {
            const a = points[row][col];
            const b = points[row + 1][col];

            const strength = Math.max(
              a.strength,
              b.strength
            );

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);

            ctx.strokeStyle =
              strength > 0.03
                ? `rgba(0, 230, 195, ${0.15 + strength * 0.55})`
                : "rgba(190, 210, 220, 0.15)";

            ctx.stroke();
          }
        }
      }

      // Glowing intersection dots
      points.forEach((line) => {
        line.forEach((point) => {
          const isActive = point.strength > 0.04;

          ctx.beginPath();

          ctx.arc(
            point.x,
            point.y,
            isActive ? 2.1 : 1.5,
            0,
            Math.PI * 2
          );

          ctx.fillStyle = isActive
            ? `rgba(0, 255, 220, ${0.5 + point.strength * 0.5})`
            : "rgba(210, 225, 230, 0.35)";

          ctx.shadowBlur = isActive ? 12 : 0;
          ctx.shadowColor = "#00e6c3";

          ctx.fill();
        });
      });

      ctx.shadowBlur = 0;

      // Cursor glow
      if (mouse.active) {
        const glow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          influenceRadius
        );

        glow.addColorStop(
          0,
          "rgba(0, 230, 195, 0.09)"
        );

        glow.addColorStop(
          1,
          "rgba(0, 230, 195, 0)"
        );

        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      animationFrame = requestAnimationFrame(draw);
    };

    const resizeObserver = new ResizeObserver(resizeCanvas);

    resizeObserver.observe(section);

    section.addEventListener("mousemove", handleMouseMove);
    section.addEventListener("mouseleave", handleMouseLeave);

    resizeCanvas();
    draw();

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();

      section.removeEventListener(
        "mousemove",
        handleMouseMove
      );

      section.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );
    };
  }, []);

  /* =========================================
     PROJECT NAVIGATION
  ========================================= */

  const changeProject = (direction) => {
    setActiveProjectIndex((prev) => {
      return (
        (prev + direction + projects.length) %
        projects.length
      );
    });

    setModalImage(0);
  };

  /* =========================================
     PROJECT DETAILS MODAL
  ========================================= */

  const openModal = () => {
    setModalImage(0);
    setModalOpen(true);
  };

  const closeModal = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
    }

    setModalOpen(false);
  };

  const changeModalImage = (direction) => {
    const total = project.images.length;

    setModalImage(
      (prev) => (prev + direction + total) % total
    );
  };

  const toggleFullscreen = () => {
    const element = viewerRef.current;

    if (!element) return;

    if (!document.fullscreenElement) {
      element.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  /* =========================================
     MODAL KEYBOARD CONTROLS
  ========================================= */

  useEffect(() => {
    if (!modalOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKey = (event) => {
      if (event.key === "Escape") {
        closeModal();
      }

      if (event.key === "ArrowLeft") {
        changeModalImage(-1);
      }

      if (event.key === "ArrowRight") {
        changeModalImage(1);
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleKey);
    };
  }, [modalOpen, activeProjectIndex]);

  /* =========================================
     MAIN PROJECT SECTION
  ========================================= */

  return (
    <section
      className="projects-page"
      ref={sectionRef}
    >
      {/* Interactive background canvas */}

      <canvas
        ref={canvasRef}
        className="interactive-grid-canvas"
        aria-hidden="true"
      />

      <div className="projects-container">

        {/* Section heading */}

        <div className="projects-header">
          <h1>Projects</h1>

          <div
            className="projects-divider"
            aria-hidden="true"
          />

          <p className="projects-subtitle">
            Things I've designed, built and developed
          </p>
        </div>

        {/* Project information */}

        <div className="project-info" key={project.id}>
          <span className="project-status">
            {project.status}
          </span>

          <h2>{project.title}</h2>

          <p className="project-tech-line">
            {project.tech.join(" · ")}
          </p>

          <p className="project-summary">
            {project.summary}
          </p>
        </div>

        {/* Project preview */}

        <div className="project-stage">

          <div className="project-viewport">
            <div className="project-track">

              <div
                className="project-slide is-active"
                onClick={openModal}
                role="button"
                tabIndex={0}
                aria-label={`Open ${project.title} details`}
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" ||
                    event.key === " "
                  ) {
                    event.preventDefault();
                    openModal();
                  }
                }}
              >
                <img
                  src={project.images[0]}
                  alt={`${project.title} preview`}
                  draggable="false"
                  onError={(event) => {
                    event.currentTarget.style.visibility =
                      "hidden";
                  }}
                />
              </div>

            </div>
          </div>

        </div>

        {/* Project action buttons */}

        <div className="project-actions">

          <button
            type="button"
            className="project-btn project-btn-primary"
            onClick={openModal}
          >
            View Details
          </button>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-btn project-btn-outline"
          >
            View Code
          </a>

        </div>

        {/* Project navigation */}

        <div className="project-navigation">

          <button
            type="button"
            className="project-nav-btn"
            onClick={() => changeProject(-1)}
            aria-label="Previous project"
          >
            &#10094;
          </button>

          <span className="project-count">
            {activeProjectIndex + 1} / {projects.length}
          </span>

          <button
            type="button"
            className="project-nav-btn"
            onClick={() => changeProject(1)}
            aria-label="Next project"
          >
            &#10095;
          </button>

        </div>

      </div>

      {/* =====================================
          PROJECT DETAILS MODAL
      ===================================== */}

      {modalOpen &&
        createPortal(
          <div
            className="pm-overlay"
            onClick={closeModal}
          >
            <button
              type="button"
              className="pm-close"
              onClick={closeModal}
              aria-label="Close details"
            >
              &#10005;
            </button>

            <div
              className="pm-dialog"
              role="dialog"
              aria-modal="true"
              aria-label={project.title}
              onClick={(event) => event.stopPropagation()}
            >

              {/* Left side: Image gallery */}

              <div
                className="pm-viewer"
                ref={viewerRef}
              >
                <button
                  type="button"
                  className="pm-fullscreen"
                  onClick={toggleFullscreen}
                  aria-label="Toggle fullscreen"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M8 3H5a2 2 0 0 0-2 2v3" />
                    <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
                    <path d="M3 16v3a2 2 0 0 0 2 2h3" />
                    <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
                  </svg>
                </button>

                <div className="pm-image-wrap">
                  <img
                    key={project.images[modalImage]}
                    src={project.images[modalImage]}
                    alt={`${project.title} screenshot ${modalImage + 1}`}
                    draggable="false"
                  />

                  {project.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="pm-nav pm-nav-prev"
                        onClick={() => changeModalImage(-1)}
                        aria-label="Previous image"
                      >
                        &#10094;
                      </button>

                      <button
                        type="button"
                        className="pm-nav pm-nav-next"
                        onClick={() => changeModalImage(1)}
                        aria-label="Next image"
                      >
                        &#10095;
                      </button>
                    </>
                  )}
                </div>

                <span className="pm-counter">
                  {modalImage + 1} / {project.images.length}
                </span>
              </div>

              {/* Right side: Project details */}

              <div className="pm-details">

                <span className="pm-label">
                  PROJECT DETAILS
                </span>

                <h2>{project.title}</h2>

                <p className="pm-tech">
                  {project.tech.join(" · ")}
                </p>

                {project.details.map((text) => (
                  <p className="pm-text" key={text}>
                    {text}
                  </p>
                ))}

                <h3>Key Features</h3>

                <ul className="pm-features">
                  {project.features.map((feature) => (
                    <li key={feature}>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn project-btn-primary pm-visit"
                >
                  View Code on GitHub
                </a>

              </div>

            </div>
          </div>,
          document.body
        )}

    </section>
  );
}

export default Projects;
