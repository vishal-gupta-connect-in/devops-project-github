import React from "react";
import "../stylesheets/welcome14.css";

const topics = [
  "AWS",
  "Docker",
  "K8s",
  "AWS EC2",
  "AWS EKS",
  "AWS ECS",
  "AWS ECR",
  "Jenkins",
  "GitHub Actions",
  "Git"
];

function Welcome14() {
  return (
    <section className="welcome-banner">
      <div className="welcome-overlay">

        <div className="welcome-content">

          <span className="welcome-label">
            DEVOPS LEARNING
          </span>

          <h1>
 feature/vikramj/welcome14.jsx
            Welcome <span>14.jsx</span>

            welcome <span>14.jsx</span>
 main
          </h1>

          <h2>
            Welcome to the DevOps Journey!
          </h2>

          <p className="welcome-description">
            Learn. Build. Deploy. Automate.
            Explore the world of DevOps and
            master modern cloud technologies.
          </p>

          <div className="topics-container">
            {topics.map((topic, index) => (
              <div
                className="topic-card"
                key={index}
              >
                {topic}
              </div>
            ))}
          </div>

          <p className="welcome-footer">
            🚀 Your DevOps journey starts here!
          </p>

        </div>
      </div>
    </section>
  );
}

export default Welcome14;
