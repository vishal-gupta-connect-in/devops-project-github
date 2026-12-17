import { useState } from 'react'
import './App.css'
import './components/Welcome1.jsx'
import './components/AboutUs.jsx'
import Welcome1 from './components/Welcome1.jsx'
import Login from "./components/Login.jsx"

import Welcome14 from "./components/Welcome14.jsx";

import Welcome6 from './components/Welcome6.jsx'

import ImportantTask from './components/ImportantTask.jsx'
import RegistrationPage from './components/RegistrationPage.jsx'

import Header from './components/Header';
import AboutUs from "./components/AboutUs.jsx"
import Welcome3 from "./components/Welcome3.jsx"
import Welcome2 from './components/Welcome2.jsx'
import Welcome4 from './components/welcome4.jsx'
import AdminPage from './Pages/AdminPage/AdminPage.jsx'
import Welcome13 from './Pages/Welcome13/Welcome13.jsx'
// Siddharth
import Welcome8 from './components/Welcome8.jsx'
import Welcome9 from './components/Welcome9.jsx'
function Welcome9 () {
  
import React from "react";
import "./App.css";

function App() {
  const features = [
    {
      icon: "📁",
      title: "Version Control",
      description:
        "Track every change in your project and easily restore previous versions."
    },
    {
      icon: "🌿",
      title: "Branching",
      description:
        "Create separate branches to develop new features without affecting the main project."
    },
    {
      icon: "🤝",
      title: "Collaboration",
      description:
        "Work together with developers and share your code efficiently."
    },
    {
      icon: "🚀",
      title: "Fast & Secure",
      description:
        "Manage your projects efficiently with fast operations and reliable tracking."
    }
  ];

  return (
    <div className="app">

      {/* Navigation Bar */}
      <header className="navbar">
        <div className="logo">Git World</div>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#features">Features</a>
        </nav>
      </header>

      {/* Welcome Section */}
      <section className="hero" id="home">

        <img
          src="https://git-scm.com/images/logos/downloads/Git-Icon-1788C.png"
          alt="Git Logo"
          className="git-logo"
        />

        <h1>
          Welcome to <span>Git World!</span>
        </h1>

        <p>
          Discover the power of Git, the world's most popular
          distributed version control system. Track changes,
          manage projects, collaborate with developers and
          build amazing software together.
        </p>

        <a href="#about" className="explore-btn">
          Explore Git →
        </a>

      </section>

      {/* About Section */}
      <section className="about" id="about">
        <h2>What is Git?</h2>

        <p>
          Git is a free and open-source version control system
          that helps developers track code changes, manage
          different versions of projects and collaborate
          efficiently with other developers.
        </p>
      </section>

      {/* Features Section */}
      <section className="features" id="features">

        <h2>Explore Git Features</h2>

        <div className="feature-container">

          {features.map((feature, index) => (
            <div className="feature-card" key={index}>

              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

            </div>
          ))}

        </div>

      </section>

      {/* Footer */}
      <footer>
        <p>
          © 2026 Git World | Learn • Code • Collaborate
        </p>
      </footer>

    </div>
  );
}

export default App;
