
import "../stylesheets/Welcome21.css"

function Welcome21() {
  return (
    <div className="welcome-container">

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2 className="logo">Asgard</h2>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Welcome Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <h1>Welcome to Thor World!</h1>

          <p>
            We're glad you're here. Explore our website
            and discover amazing magic with us.
          </p>

          <div className="buttons">
            <button className="btn primary-btn">
              Get Started
            </button>

            <button className="btn secondary-btn">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Asgard. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Welcome21;
