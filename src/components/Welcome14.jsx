import React from "react";
import "../stylesheets/Welcome14.css";

const technologies = [
  { icon: "☁️", name: "AWS", desc: "Cloud Computing" },
  { icon: "🐳", name: "Docker", desc: "Containerization" },
  { icon: "☸️", name: "Kubernetes", desc: "Container Orchestration" },
  { icon: "🖥️", name: "AWS EC2", desc: "Cloud Servers" },
  { icon: "⚙️", name: "AWS EKS", desc: "Managed Kubernetes" },
  { icon: "🚀", name: "AWS ECS", desc: "Container Services" },
  { icon: "📦", name: "AWS ECR", desc: "Container Registry" },
  { icon: "🔧", name: "Jenkins", desc: "CI/CD Automation" },
  { icon: "🐙", name: "GitHub Actions", desc: "Workflow Automation" },
  { icon: "🌿", name: "Git", desc: "Version Control" },
];

function Welcome14() {
  return (
    <div className="welcome14">

      <nav className="welcome14-nav">
        <div className="welcome14-logo">
          <span>☁</span> DevOps<span className="logo-highlight">Hub</span>
        </div>
        <div className="nav-tag">LEARN • BUILD • DEPLOY</div>
      </nav>

      <section className="welcome14-hero">
        <div className="hero-badge">
          ✨ YOUR DEVOPS JOURNEY STARTS HERE
        </div>

        <h1>
          Welcome to the World of
          <span> DevOps & Cloud Computing</span>
        </h1>

        <p>
          Explore modern DevOps technologies, automate deployments,
          manage cloud infrastructure, build containers, and master
          continuous integration and continuous delivery.
        </p>

        <div className="hero-buttons">
          <a href="#technologies" className="primary-btn">
            Explore Technologies →
          </a>
          <a href="#about" className="secondary-btn">
            Learn More
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <h2>10+</h2>
            <span>Technologies</span>
          </div>
          <div>
            <h2>Cloud</h2>
            <span>Infrastructure</span>
          </div>
          <div>
            <h2>CI/CD</h2>
            <span>Automation</span>
          </div>
        </div>
      </section>

      <section className="technology-section" id="technologies">
        <div className="section-heading">
          <span>OUR TECHNOLOGY STACK</span>
          <h2>Master the DevOps Ecosystem</h2>
          <p>
            Learn the tools and technologies powering modern
            software development and cloud infrastructure.
          </p>
        </div>

        <div className="technology-grid">
          {technologies.map((tech, index) => (
            <div className="technology-card" key={index}>
              <div className="tech-icon">{tech.icon}</div>
              <h3>{tech.name}</h3>
              <p>{tech.desc}</p>
              <span className="card-arrow">Explore →</span>
            </div>
          ))}
        </div>
      </section>

      <section className="welcome14-about" id="about">
        <div>
          <span className="about-label">BUILD YOUR FUTURE</span>
          <h2>From Code to Cloud, Automate Everything!</h2>
          <p>
            Discover how Git, Jenkins, GitHub Actions, Docker,
            Kubernetes and AWS work together to create powerful
            DevOps pipelines and scalable applications.
          </p>
        </div>
        <div className="about-symbol">🚀</div>
      </section>

      <footer className="welcome14-footer">
        <p>© 2026 DevOpsHub | Learn. Practice. Automate. Deploy.</p>
      </footer>

    </div>
  );
}

export default Welcome14;