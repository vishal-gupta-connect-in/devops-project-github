import '../stylesheets/Welcome8.css'

function Welcome8() {
  const topics = [
    {
      icon: 'AWS',
      title: 'Amazon Web Services',
      description:
        'A global cloud platform with on-demand compute, storage, databases, networking, security, and more.',
      accent: 'orange',
    },
    {
      icon: 'DK',
      title: 'Docker',
      description:
        'Package applications and dependencies into lightweight containers that run consistently across environments.',
      accent: 'blue',
    },
    {
      icon: 'K8',
      title: 'Kubernetes',
      description:
        'Orchestrate container workloads with automated deployment, scaling, service discovery, and recovery.',
      accent: 'purple',
    },
    {
      icon: 'EC2',
      title: 'AWS EC2',
      description:
        'Resizable virtual servers for running applications, services, build agents, and custom infrastructure.',
      accent: 'orange',
    },
    {
      icon: 'EKS',
      title: 'AWS EKS',
      description:
        'A managed Kubernetes service that handles the control plane while you run workloads at scale.',
      accent: 'purple',
    },
    {
      icon: 'ECS',
      title: 'AWS ECS',
      description:
        'A fully managed container orchestration service for deploying and operating containers on AWS.',
      accent: 'green',
    },
  ]

  return (
    <main className="welcome8-page">
      <section className="welcome8-hero">
        <div className="welcome8-hero-copy">
          <span className="welcome8-eyebrow">Cloud &amp; DevOps Learning Hub</span>
          <h1>
            Build, deploy, and scale
            <span> modern applications.</span>
          </h1>
          <p>
            Learn how AWS, Docker, Kubernetes, EC2, EKS, and ECS work together
            to deliver reliable cloud-native infrastructure.
          </p>
          <a className="welcome8-primary" href="#welcome8-topics">
            Explore the stack
            <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="welcome8-cloud" aria-label="Cloud technology diagram">
          <div className="welcome8-orbit welcome8-orbit-one" />
          <div className="welcome8-orbit welcome8-orbit-two" />
          <div className="welcome8-core">CLOUD</div>
          <div className="welcome8-node welcome8-node-aws">AWS</div>
          <div className="welcome8-node welcome8-node-docker">Docker</div>
          <div className="welcome8-node welcome8-node-k8s">K8s</div>
          <div className="welcome8-node welcome8-node-ecs">ECS</div>
        </div>
      </section>

      <section className="welcome8-topics" id="welcome8-topics">
        <div className="welcome8-section-heading">
          <div>
            <span>THE TECHNOLOGY STACK</span>
            <h2>Six essentials for cloud delivery</h2>
          </div>
          <p>
            From virtual machines to container orchestration, each technology
            solves a different part of the deployment lifecycle.
          </p>
        </div>

        <div className="welcome8-grid">
          {topics.map((topic) => (
            <article className="welcome8-card" key={topic.title}>
              <div className={`welcome8-card-icon welcome8-${topic.accent}`}>
                {topic.icon}
              </div>
              <h3>{topic.title}</h3>
              <p>{topic.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="welcome8-compare" aria-label="AWS container services comparison">
        <div className="welcome8-compare-heading">
          <span>CHOOSE YOUR PLATFORM</span>
          <h2>Compute at every level</h2>
        </div>
        <div className="welcome8-compare-grid">
          <div>
            <strong>EC2</strong>
            <span>Virtual machines</span>
            <p>Maximum control</p>
          </div>
          <div>
            <strong>ECS</strong>
            <span>AWS containers</span>
            <p>Fast &amp; managed</p>
          </div>
          <div>
            <strong>EKS</strong>
            <span>Kubernetes</span>
            <p>Portable &amp; scalable</p>
          </div>
        </div>
      </section>
    </main>
  )
}
export default Welcome8