import { useState } from 'react'
import "./Welcomepage13.css";
import serverBg from "./assets/devops.png";

function Welcomepage13() {
  return (
    <div className="home">

      {/* Navbar */}
      <nav className="navbar">
        <h2>DevNova Technologies</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#courses">Courses</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="hero"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(5, 12, 30, 0.55),
              rgba(5, 12, 30, 0.65)
            ),
            url(${serverBg})
          `
        }}
      >
        <div className="hero-content">

          <h4>WELCOME TO DEVNOVA TECHNOLOGIES</h4>

          <h1>
            Build Your Future
            <br />
            With <span>DevOps</span>
          </h1>

          <p>
            Learn modern DevOps tools and technologies.
            Become a professional DevOps Engineer.
          </p>



        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        © 2026 DevNova Technologies.
        All Rights Reserved.
      </footer>

    </div>
  );
}

export default Welcomepage13;
