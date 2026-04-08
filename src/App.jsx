import React, { useEffect, useState } from "react";
import DeveloperAnimation from "./DeveloperAnimation";

const projects = [
  {
    title: "Beat-District",
    subtitle: "Full-Stack Music Streaming Platform",
    description:
      "A full-stack music platform with playlist management, modern streaming workflows, and responsive dark/light UI.",
    modules: [
      "Playlist management and music browsing",
      "Streaming-ready architecture",
      "Advanced search and filtering",
      "Admin-side content controls"
    ],
    security: [
      "JWT-based authentication",
      "Secure media upload pipeline",
      "Protected user/admin routes"
    ],
    stack: "React.js, Redux Toolkit, Tailwind CSS, Node.js, MongoDB",
    link: "https://github.com/Meet2135/Beat-District---Music-Streaming-Platform"
  },
  {
    title: "Restaurant POS",
    subtitle: "Full-Stack Point of Sale System",
    description:
      "A modern POS platform with real-time synchronization across cashier, kitchen, and management dashboards.",
    modules: [
      "POS billing and order lifecycle",
      "Kitchen display and terminal synchronization",
      "Table/session and operations management",
      "Sales and performance analytics"
    ],
    security: [
      "Role-based access control (Admin/Staff)",
      "JWT and cookie-based secure auth flows",
      "Protected APIs and middleware guards"
    ],
    stack: "Next.js, TypeScript, Tailwind CSS, Node.js, PostgreSQL, Prisma",
    link: "https://github.com/Meet2135/Odoo-Restaurant-POS"
  },
  {
    title: "ReWear",
    subtitle: "Community Clothing Exchange Platform",
    description:
      "A sustainable exchange platform for clothing swaps and point-based redemption with admin moderation workflows.",
    modules: [
      "Item listing and exchange workflow",
      "Points-based redemption system",
      "Admin moderation and approvals",
      "Multi-image upload and discovery filters"
    ],
    security: [
      "JWT authentication",
      "Role-based user/admin flows",
      "Protected API architecture"
    ],
    stack: "MERN Stack, JWT Auth, MongoDB, Cloudinary",
    link: "https://github.com/Meet2135/ReWear-Community-Clothing-Exchange"
  },
  {
    title: "GearGuard",
    subtitle: "Intelligent Maintenance Management System",
    description:
      "A full-stack maintenance platform for asset tracking, team workflows, and preventive scheduling.",
    modules: [
      "Asset and team management",
      "Drag-and-drop Kanban workflow",
      "Calendar-based task scheduling",
      "Maintenance request lifecycle tracking"
    ],
    security: [
      "Role-based access control (manager/technician)",
      "Secure authentication and route protection",
      "Structured backend validation"
    ],
    stack:
      "React.js, TypeScript, Tailwind CSS, Node.js, Express.js, PostgreSQL, Prisma",
    link: "https://github.com/Meet2135/GearGuard-The-Ultimate-Maintenance-Tracker"
  },
  {
    title: "Physics-Informed ML",
    subtitle: "Material Melting Point Prediction",
    description:
      "A physics-guided machine learning system for predicting material melting points with interpretable model insights.",
    modules: [
      "Physics-informed feature engineering",
      "Stacked ensemble regression pipeline",
      "Model optimization and evaluation",
      "Interactive Streamlit prediction interface"
    ],
    security: [
      "Reliable data-driven training flow",
      "Feature importance and interpretability focus",
      "Reproducible notebook-to-app workflow"
    ],
    stack:
      "Python, Scikit-learn, Pandas, NumPy, XGBoost, LightGBM, Streamlit",
    link: "https://github.com/Meet2135/Physics-Informed-Machine-Learning-for-Predicting-Material-Melting-Points--Melting-Point-predictor"
  },
  {
    title: "Accountill",
    subtitle: "Invoice Generation Full-Stack App",
    description:
      "A full-stack invoicing platform for freelancers and businesses to manage invoices, clients, and payments.",
    modules: [
      "Invoice, receipt, and quotation generation",
      "Client management and payment tracking",
      "PDF export and email delivery",
      "Billing dashboard and workflow management"
    ],
    security: [
      "JWT authentication",
      "Multi-user access flows",
      "Secure backend APIs"
    ],
    stack: "React.js, Node.js, Express.js, MongoDB",
    link: "https://github.com/Meet2135/accountill-invoice-software"
  }
];

const otherProjects = [
  {
    title: "Excel Analytics Platform",
    subtitle: "Interactive Data Visualization Dashboard",
    description:
      "Upload, process, and visualize Excel datasets through dynamic charting and export-ready analytics reports.",
    stack: "React, TypeScript, Node.js, Express.js, MongoDB, Chart.js",
    link: "https://github.com/Meet2135/Excel-Analytics-Platform"
  },
  {
    title: "Full-Stack Blogging Platform",
    subtitle: "MERN Content Publishing System",
    description:
      "A secure blogging platform with authentication, role-based access, rich text editing, and admin moderation features.",
    stack: "MERN Stack, JWT, OAuth, Cloudinary, Tailwind CSS",
    link: "https://github.com/Meet2135/Blogging-Platform"
  },
  {
    title: "Feedback Management Dashboard",
    subtitle: "MERN Feedback and Analytics Tool",
    description:
      "Collect and analyze customer feedback with rating insights, responsive dashboards, and clean API-driven workflows.",
    stack: "React, Node.js, Express.js, MongoDB",
    link: "https://github.com/Meet2135/Upteky_Feedback_Dashboard"
  },
  {
    title: "Car Rental Management System",
    subtitle: "Booking and Fleet Operations Platform",
    description:
      "A web app for car rental workflows including booking, payments, user roles, and admin-side inventory management.",
    stack: "PHP, MySQL, JavaScript, HTML, CSS, Bootstrap",
    link: "https://github.com/Meet2135/Car-Rental-Management-System-"
  },
  {
    title: "Earthquake Prediction using ML",
    subtitle: "Seismic Data Regression Project",
    description:
      "Machine learning project focused on predicting earthquake magnitude using historical seismic attributes and model evaluation.",
    stack: "Python, Scikit-learn, Pandas, NumPy, Matplotlib, Seaborn",
    link: "https://github.com/Meet2135/Earthquake-prediction-using-Machine-learning"
  }
];

const competencies = [
  {
    title: "Frontend Engineering",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"]
  },
  {
    title: "Backend Systems",
    items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "OAuth"]
  },
  {
    title: "Database & Data",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Prisma", "Firebase"]
  },
  {
    title: "AI/ML",
    items: ["Python", "Scikit-learn", "Pandas", "NumPy", "Streamlit"]
  }
];

function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
    return "dark";
  });

  useEffect(() => {
    const revealItems = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.14 }
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="app">
      <button
        type="button"
        className="theme-toggle theme-toggle-fixed"
        onClick={toggleTheme}
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        title={theme === "dark" ? "Light mode" : "Dark mode"}
      >
        <span className="theme-icon" aria-hidden="true">
          {theme === "dark" ? "☀️" : "🌙"}
        </span>
      </button>

      <nav className="top-nav">
        <div className="container nav-inner">
          <a href="#" className="brand">
            <span className="brand-name">Meet Patel</span>
            <span className="brand-role">Full-Stack Developer</span>
          </a>
          <div className="nav-links">
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <header className="hero">
        <div className="container hero-content hero-grid">
          <div>
            <h1 className="hero-name" style={{ fontSize: "clamp(3.5rem, 6vw, 5rem)", lineHeight: 1.1, marginBottom: "12px", letterSpacing: "-0.02em" }}>Meet Patel</h1>
            <h2 className="hero-title" style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)", color: "var(--text-muted)", marginBottom: "16px", fontWeight: "600" }}>Full-Stack Developer</h2>
            <p className="hero-role">Building scalable products with full-stack and AI/ML focus</p>
            <p className="summary">
              Passionate Full-Stack Developer with strong interest in AI/ML,
              experienced in building scalable applications, secure back-end
              systems, and intuitive user interfaces. Strong problem-solver with
              a drive for innovation and continuous learning.
            </p>
            <div className="actions">
              <a href="#projects" className="btn btn-primary">
                View Work
              </a>
              <a href="#contact" className="btn btn-secondary">
                Contact
              </a>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="hero-grid-bg"></div>
            <div className="showcase-blob"></div>
            <DeveloperAnimation />
            <div className="orbit-path orbit-one"></div>
            <div className="orbit-path orbit-two"></div>
            <div className="motion-dot dot-one"></div>
            <div className="motion-dot dot-two"></div>
            <div className="motion-dot dot-three"></div>
          </div>
        </div>
      </header>

      <main>
        <section id="projects" className="container section reveal">
          <p className="section-label">Projects</p>
          <h2>Enterprise-grade systems and intelligent platforms</h2>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="card" key={project.title}>
                <h3>{project.title}</h3>
                <p className="project-sub">{project.subtitle}</p>
                <p>{project.description}</p>
                <div className="list-block">
                  <h4>Core Modules</h4>
                  <ul>
                    {project.modules.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="list-block">
                  <h4>Security Layers</h4>
                  <ul>
                    {project.security.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <p className="stack">
                  <span>Tech Stack:</span> {project.stack}
                </p>
                <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                  View GitHub
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="container section reveal">
          <p className="section-label">Other Projects</p>
          <h2>Additional full-stack and data-focused work</h2>
          <div className="project-grid">
            {otherProjects.map((project) => (
              <article className="card" key={project.title}>
                <h3>{project.title}</h3>
                <p className="project-sub">{project.subtitle}</p>
                <p>{project.description}</p>
                <p className="stack">
                  <span>Tech Stack:</span> {project.stack}
                </p>
                <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                  View GitHub
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="container section reveal">
          <p className="section-label">Core Competencies</p>
          <h2>Technical expertise across full-stack systems</h2>
          <div className="competency-grid">
            {competencies.map((group) => (
              <article className="card competency-card" key={group.title}>
                <h3>{group.title}</h3>
                <ul className="tags">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="container section reveal">
          <p className="section-label">Work Experience</p>
          <h2>Building secure products and business workflows</h2>
          <div className="timeline timeline-box">
            <article className="timeline-item card">
              <div className="timeline-head">
                <div>
                  <h3>Full Stack Intern</h3>
                  <p className="timeline-company">Techmicra IT Solutions</p>
                </div>
                <p className="timeline-date">JANUARY 2026 - PRESENT</p>
              </div>
              <ul>
                <li>Developing ERP and billing software for business operations.</li>
                <li>
                  Building secure APIs and scalable modules for invoices, inventory, and
                  customer workflows.
                </li>
                <li>Improving operational visibility through centralized dashboards.</li>
              </ul>
            </article>
            <article className="timeline-item card">
              <div className="timeline-head">
                <div>
                  <h3>Full Stack Intern</h3>
                  <p className="timeline-company">BrainyBeam Technologies Pvt. Ltd.</p>
                </div>
                <p className="timeline-date">MAY 2025 - JULY 2025</p>
              </div>
              <ul>
                <li>Built Excel analytics platform with file processing and dynamic charting.</li>
                <li>
                  Developed full-stack blogging platform with secure authentication and admin
                  features.
                </li>
                <li>Implemented report export and role-based workflows.</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="container section reveal">
          <p className="section-label">Education</p>
          <h2>Academic Timeline</h2>
          <div className="timeline timeline-box">
            <article className="timeline-item card">
              <div className="timeline-head">
                <div>
                  <h3>B.Tech in Computer Science</h3>
                  <p className="timeline-company">
                    Pandit Deendayal Energy University (PDEU), Gandhinagar
                  </p>
                </div>
                <p className="timeline-date">2022 - 2026</p>
              </div>
              <ul>
                <li>Focused on full-stack engineering, software fundamentals, and system design.</li>
                <li>Built multiple production-oriented full-stack and AI/ML projects.</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="container section reveal">
          <p className="section-label">Achievements</p>
          <h2>Highlights</h2>
          <div className="card">
            <ul>
              <li>
                2x Odoo Hackathon Finalist: Developed a full-stack project in under 9
                hours, selected among 19,000+ participants.
              </li>
            </ul>
          </div>
        </section>

        <section id="contact" className="container section contact reveal">
          <p className="section-label">Connect & Collaborate</p>
          <h2>Let&apos;s build something impactful.</h2>
          <div className="contact-links">
            <a href="mailto:patelmeet2135@gmail.com">Email</a>
            <a
              href="https://www.linkedin.com/in/meet-patel-21a376378"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a href="https://github.com/Meet2135" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
