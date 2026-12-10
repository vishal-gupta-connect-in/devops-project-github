import './Welcome4.css';

function Welcome4() {

  return (

    <div className="welcome-container">

      <div className="hero-section">

        <div className="hero-content">

          <h1>Welcome to AWS & DevOps World</h1>

          <p>
            Explore Cloud Computing, Automation
            and Modern DevOps Technologies.
          </p>

          <button>Explore Technologies</button>

        </div>

        <div className="hero-image">

          <img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900"
            alt="Cloud Computing"
          />

        </div>

      </div>

      <h2>AWS Cloud Services</h2>

      <div className="card-container">

        <div className="service-card">
          <h3>AWS EC2</h3>
          <p>Virtual Servers in Cloud</p>
        </div>

        <div className="service-card">
          <h3>AWS EKS</h3>
          <p>Managed Kubernetes Service</p>
        </div>

        <div className="service-card">
          <h3>AWS ECS</h3>
          <p>Container Management Service</p>
        </div>

        <div className="service-card">
          <h3>AWS ECR</h3>
          <p>Container Image Registry</p>
        </div>

      </div>

      <h2>Popular DevOps Tools</h2>

      <div className="tools-container">

        <span>Docker</span>
        <span>Kubernetes</span>
        <span>Jenkins</span>
        <span>Git</span>
        <span>GitHub Actions</span>

      </div>

      <footer>
        Learn. Build. Deploy. Automate.
      </footer>

    </div>

  );

}

export default Welcome4;