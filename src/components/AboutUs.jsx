import React from "react";
import "../stylesheets/AboutUs.css";

const programs = [
  {
    number: "01",
    title: "DevOps Engineering",
    description: "Learn Linux, Git, Docker, CI/CD, automation and modern deployment workflows through practical exercises.",
    tags: ["Linux", "Git", "Docker", "CI/CD"],
    icon: "⌘",
  },
  {
    number: "02",
    title: "AWS & Cloud Computing",
    description: "Understand cloud fundamentals and build hands-on experience with core AWS services and infrastructure.",
    tags: ["EC2", "S3", "IAM", "VPC"],
    icon: "☁",
  },
  {
    number: "03",
    title: "Python Programming",
    description: "Build a strong programming foundation and learn to create useful scripts, tools and applications.",
    tags: ["Python", "Scripting", "APIs"],
    icon: "</>",
  },
  {
    number: "04",
    title: "AI & Emerging Technology",
    description: "Explore practical AI concepts and discover how intelligent tools are changing software and IT operations.",
    tags: ["AI", "Automation", "Cloud"],
    icon: "✳",
  },
];

const steps = [
  ["01", "Learn the fundamentals", "Build a clear foundation with guided lessons and practical demonstrations."],
  ["02", "Practise with real tools", "Work with the tools and workflows used by modern technology teams."],
  ["03", "Build projects", "Apply your knowledge through guided, portfolio-ready projects."],
  ["04", "Prepare for opportunities", "Get support with your resume, interview practice and career direction."],
];

function ArrowUpRight() {
  return <span aria-hidden="true" className="dp-arrow">↗</span>;
}

export default function AboutUs() {
  return (
    <main className="dp-page">
      <section className="dp-hero">
        <div className="dp-grid-glow" aria-hidden="true" />
        <nav className="dp-nav dp-container" aria-label="Main navigation">
          <a className="dp-brand" href="/" aria-label="DevOps Park home">
            <span className="dp-brand-mark">D<span>P</span></span>
            <span className="dp-brand-name">DEVOPS <b>PARK</b><small>LEARN · BUILD · GROW</small></span>
          </a>
          <div className="dp-nav-links">
            <a href="#about">About</a>
            <a href="#programs">Programs</a>
            <a href="#journey">Our approach</a>
          </div>
          <a className="dp-nav-cta" href="#contact">Let's talk <ArrowUpRight /></a>
        </nav>

        <div className="dp-container dp-hero-content">
          <div className="dp-hero-copy">
            <div className="dp-eyebrow"><span /> YOUR JOURNEY INTO TECHNOLOGY STARTS HERE</div>
            <h1>Build skills.<br />Build <em>what's next.</em></h1>
            <p className="dp-hero-text">
              We make technology easier to learn through practical training,
              hands-on projects and guidance that helps you move forward with confidence.
            </p>
            <div className="dp-hero-actions">
              <a className="dp-button dp-button-primary" href="#programs">Explore our programs <ArrowUpRight /></a>
              <a className="dp-text-link" href="#about">Discover DevOps Park <span>↓</span></a>
            </div>
            <div className="dp-hero-note">
              <span className="dp-note-icon">✦</span>
              <span>Learn by doing. Grow by building.</span>
            </div>
          </div>

          <div className="dp-hero-art" aria-label="Decorative illustration representing cloud and DevOps learning">
            <div className="dp-orbit dp-orbit-one" />
            <div className="dp-orbit dp-orbit-two" />
            <div className="dp-code-window">
              <div className="dp-window-top"><i /><i /><i /><span>devops-park / journey.sh</span></div>
              <div className="dp-code-lines">
                <p><b>$</b> git commit -m <strong>"first step"</strong></p>
                <p><b>$</b> docker build -t <strong>my-future</strong> .</p>
                <p><b>$</b> deploy --environment <strong>cloud</strong></p>
                <p className="dp-success">✓ Learning pipeline running...</p>
              </div>
              <div className="dp-window-footer"><span>● ALL SYSTEMS LEARNING</span><span>BUILD 001</span></div>
            </div>
            <div className="dp-float-card dp-float-cloud"><span>☁</span><div><b>Cloud</b><small>Think beyond limits</small></div></div>
            <div className="dp-float-card dp-float-dev"><span>⌘</span><div><b>DevOps</b><small>Learn by building</small></div></div>
            <div className="dp-art-caption">IDEAS <span>→</span> SKILLS <span>→</span> IMPACT</div>
          </div>
        </div>
        <div className="dp-hero-bottom dp-container">
          <span>CURIOUS MINDS. PRACTICAL SKILLS. REAL PROGRESS.</span>
          <span className="dp-scroll">SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="dp-about dp-section" id="about">
        <div className="dp-container dp-about-layout">
          <div className="dp-section-label"><span>01 / ABOUT US</span><i /></div>
          <div className="dp-about-main">
            <p className="dp-kicker">WELCOME TO DEVOPS PARK</p>
            <h2>Technology is moving fast.<br /><em>Your learning should too.</em></h2>
            <div className="dp-about-columns">
              <p className="dp-lead">DevOps Park is a learning space for people who want to understand technology, develop practical skills and prepare for the opportunities of tomorrow.</p>
              <p>Our approach is simple: learn the concepts, practise with industry-relevant tools, and use that knowledge to build projects. Whether you are starting from zero or strengthening your IT foundation, we want to make your next step clearer.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="dp-values">
        <div className="dp-container dp-values-grid">
          <article><span className="dp-value-icon">◎</span><h3>Practical first</h3><p>Understand concepts by applying them, not just memorising definitions.</p></article>
          <article><span className="dp-value-icon">⌘</span><h3>Industry-relevant</h3><p>Explore tools, workflows and technologies used in today's IT ecosystem.</p></article>
          <article><span className="dp-value-icon">↗</span><h3>Growth focused</h3><p>Build confidence through consistent practice, projects and feedback.</p></article>
        </div>
      </section>

      <section className="dp-programs dp-section" id="programs">
        <div className="dp-container">
          <div className="dp-section-heading">
            <div><p className="dp-kicker">02 / WHAT YOU CAN LEARN</p><h2>Explore your <em>tech path.</em></h2></div>
            <p>Start with the fundamentals. Keep experimenting. Build skills that move you forward.</p>
          </div>
          <div className="dp-program-grid">
            {programs.map((program) => (
              <article className="dp-program-card" key={program.number}>
                <div className="dp-program-top"><span>{program.number} / PROGRAM</span><span className="dp-program-icon">{program.icon}</span></div>
                <h3>{program.title}</h3>
                <p>{program.description}</p>
                <div className="dp-tags">{program.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <a href="#contact" aria-label={`Ask about ${program.title}`}>Explore learning path <ArrowUpRight /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dp-journey dp-section" id="journey">
        <div className="dp-container">
          <div className="dp-section-heading dp-journey-heading">
            <div><p className="dp-kicker">03 / HOW WE LEARN</p><h2>A clear path from<br /><em>learning to doing.</em></h2></div>
            <p>Progress happens one step at a time. Our learning approach keeps practice and application at the centre.</p>
          </div>
          <div className="dp-steps">
            {steps.map(([number, title, description]) => (
              <article className="dp-step" key={number}>
                <span className="dp-step-number">{number}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
                <span className="dp-step-arrow">↗</span>
              </article>
            ))}
          </div>
          <div className="dp-journey-bottom"><span>THE DEVOPS PARK WAY</span><b>Understand <i>·</i> Practise <i>·</i> Build <i>·</i> Grow</b></div>
        </div>
      </section>

      <section className="dp-cta-section" id="contact">
        <div className="dp-container dp-cta">
          <div>
            <p className="dp-kicker">YOUR NEXT CHAPTER STARTS WITH A CONVERSATION</p>
            <h2>Ready to build<br /><em>your future in tech?</em></h2>
            <p>Tell us what you want to learn. Let's find a practical place to start.</p>
          </div>
          <a className="dp-button dp-button-light" href="mailto:hello@devopspark.com">Get in touch <ArrowUpRight /></a>
          <div className="dp-cta-decoration" aria-hidden="true">DP</div>
        </div>
      </section>

      <footer className="dp-footer">
        <div className="dp-container dp-footer-inner">
          <a className="dp-brand" href="/" aria-label="DevOps Park home">
            <span className="dp-brand-mark">D<span>P</span></span>
            <span className="dp-brand-name">DEVOPS <b>PARK</b><small>LEARN · BUILD · GROW</small></span>
          </a>
          <p>Learn with curiosity. Build with confidence.</p>
          <span>© {new Date().getFullYear()} DevOps Park. All rights reserved.</span>
        </div>
      </footer>
    </main>
  );
}
