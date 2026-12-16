import { useState } from "react";
import "../stylesheets/welcome4.css";

const toolCategories = [
  {
    category: "Operating System",
    tools: [
      {
        name: "Linux",
        icon: "🐧",
        description: "Linux is an open-source operating system widely used in servers and cloud infrastructure.",
        uses: "Server management, shell scripting, file management and system administration.",
        features: ["Open-source operating system", "Command-line interface", "Secure server management"]
      }
    ]
  },
  {
    category: "Version Control",
    tools: [
      {
        name: "Git",
        icon: "🔀",
        description: "Git is a distributed version control system used to track code changes.",
        uses: "Track code changes, manage branches and collaborate with developers.",
        features: ["Version tracking", "Branch management", "Code collaboration"]
      },
      {
        name: "GitHub",
        icon: "🐙",
        description: "GitHub is a platform for hosting and managing Git repositories.",
        uses: "Store source code, manage pull requests and collaborate with teams.",
        features: ["Repository hosting", "Pull requests", "Team collaboration"]
      }
    ]
  },
  {
    category: "CI/CD Tools",
    tools: [
      {
        name: "Jenkins",
        icon: "⚙️",
        description: "Jenkins is an automation server used to build and deploy applications.",
        uses: "Automate software builds, testing and deployment pipelines.",
        features: ["Build automation", "Pipeline management", "Continuous integration"]
      },
      {
        name: "GitHub Actions",
        icon: "🚀",
        description: "GitHub Actions automates workflows directly inside GitHub repositories.",
        uses: "Run automated tests, build applications and deploy code.",
        features: ["Workflow automation", "CI/CD pipelines", "GitHub integration"]
      }
    ]
  },
  {
    category: "Build Tools",
    tools: [
      {
        name: "Maven",
        icon: "📦",
        description: "Maven is a Java build and dependency management tool.",
        uses: "Build Java projects and manage project dependencies.",
        features: ["Dependency management", "Project builds", "Standard project structure"]
      },
      {
        name: "Gradle",
        icon: "🛠️",
        description: "Gradle is a flexible build automation tool.",
        uses: "Build, test and package software applications.",
        features: ["Build automation", "Flexible configuration", "Fast builds"]
      }
    ]
  },
  {
    category: "Code Quality",
    tools: [
      {
        name: "SonarQube",
        icon: "🔍",
        description: "SonarQube is a code quality and security analysis platform.",
        uses: "Detect bugs, vulnerabilities and code quality issues.",
        features: ["Code analysis", "Bug detection", "Security checks"]
      }
    ]
  },
  {
    category: "Containerization",
    tools: [
      {
        name: "Docker",
        icon: "🐳",
        description: "Docker is a containerization platform used to package applications with their dependencies.",
        uses: "Create, run and manage application containers.",
        features: ["Docker images", "Docker containers", "Portable applications"]
      },
      {
        name: "Kubernetes",
        icon: "☸️",
        description: "Kubernetes is a container orchestration platform.",
        uses: "Deploy, scale and manage containerized applications.",
        features: ["Container orchestration", "Auto scaling", "Self healing"]
      }
    ]
  },
  {
    category: "Infrastructure as Code",
    tools: [
      {
        name: "Terraform",
        icon: "🏗️",
        description: "Terraform is an Infrastructure as Code tool.",
        uses: "Create and manage cloud infrastructure using configuration files.",
        features: ["Infrastructure automation", "Configuration management", "Multi-cloud support"]
      },
      {
        name: "Ansible",
        icon: "🔧",
        description: "Ansible is an automation and configuration management tool.",
        uses: "Automate server configuration and application deployment.",
        features: ["Agentless automation", "Configuration management", "Playbooks"]
      }
    ]
  },
  {
    category: "Monitoring Tools",
    tools: [
      {
        name: "Prometheus",
        icon: "📊",
        description: "Prometheus is an open-source monitoring and alerting toolkit.",
        uses: "Collect and monitor application and infrastructure metrics.",
        features: ["Metrics collection", "Alerting", "Time-series database"]
      },
      {
        name: "Grafana",
        icon: "📈",
        description: "Grafana is a visualization and monitoring platform.",
        uses: "Create dashboards to visualize system and application metrics.",
        features: ["Interactive dashboards", "Data visualization", "Monitoring"]
      }
    ]
  },
  {
    category: "AWS Cloud Services",
    tools: [
      {
        name: "AWS",
        icon: "☁️",
        description: "Amazon Web Services is a cloud computing platform.",
        uses: "Build, deploy and manage applications using cloud services.",
        features: ["Cloud computing", "Scalable infrastructure", "Global services"]
      },
      {
        name: "EC2",
        icon: "🖥️",
        description: "Amazon EC2 provides virtual servers in the cloud.",
        uses: "Launch and manage virtual machines for applications.",
        features: ["Virtual servers", "Flexible capacity", "Cloud hosting"]
      },
      {
        name: "S3",
        icon: "🪣",
        description: "Amazon S3 is an object storage service.",
        uses: "Store files, backups, images and application data.",
        features: ["Object storage", "Data backup", "High durability"]
      },
      {
        name: "VPC",
        icon: "🌐",
        description: "Amazon VPC provides an isolated virtual network in AWS.",
        uses: "Create private networks and control cloud networking.",
        features: ["Subnets", "Route tables", "Network security"]
      },
      {
        name: "IAM",
        icon: "🔐",
        description: "AWS IAM manages access to AWS resources.",
        uses: "Create users, roles and permissions securely.",
        features: ["Access control", "Users and roles", "Security policies"]
      },
      {
        name: "EKS",
        icon: "☸️",
        description: "Amazon EKS is a managed Kubernetes service.",
        uses: "Run Kubernetes applications on AWS.",
        features: ["Managed Kubernetes", "Cluster management", "AWS integration"]
      },
      {
        name: "ECS",
        icon: "📦",
        description: "Amazon ECS is a container management service.",
        uses: "Deploy and manage Docker containers on AWS.",
        features: ["Container management", "Task scheduling", "AWS integration"]
      },
      {
        name: "ECR",
        icon: "🗃️",
        description: "Amazon ECR is a managed container image registry.",
        uses: "Store and manage Docker container images.",
        features: ["Private image registry", "Image management", "AWS integration"]
      }
    ]
  }
];

function Welcome4() {
  const [selectedTool, setSelectedTool] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCategories = toolCategories
    .map((group) => ({
      ...group,
      tools: group.tools.filter((tool) =>
        tool.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }))
    .filter((group) => group.tools.length > 0);

  return (
    <main className="w4-page">

      <div className="w4-background-glow"></div>

      <header className="w4-header">
        <div className="w4-logo">
          <span className="w4-logo-icon">⚡</span>
          <span>DEVOPS<span className="w4-highlight">HUB</span></span>
        </div>

        <div className="w4-created">
          Created by <strong>Karan</strong>
        </div>
      </header>

      <section className="w4-hero">
        <div className="w4-badge">
          CLOUD COMPUTING • AUTOMATION • CI/CD
        </div>

        <h1>
          Welcome to the <span> AWS & DevOps </span> World
        </h1>

        <p>
          Explore the technologies that power modern software development.
          Learn, automate, build and deploy with industry-leading tools.
        </p>

        <div className="w4-hero-stats">
          <div>
            <strong>9+</strong>
            <small>Categories</small>
          </div>

          <div>
            <strong>20+</strong>
            <small>Technologies</small>
          </div>

          <div>
            <strong>100%</strong>
            <small>Learning Focus</small>
          </div>
        </div>
      </section>

      <section className="w4-learning-section">

        <div className="w4-section-heading">
          <span className="w4-small-label">EXPLORE TECHNOLOGIES</span>
          <h2>Discover DevOps Tools</h2>
          <p>Click any technology to explore its details.</p>
        </div>

        <div className="w4-search-box">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search DevOps tools..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <div className="w4-content-layout">

          <div className="w4-tools-area">

            {filteredCategories.length === 0 && (
              <p className="w4-no-results">No tools found. Try another search.</p>
            )}

            {filteredCategories.map((group) => (
              <div className="w4-category" key={group.category}>

                <h3>{group.category}</h3>

                <div className="w4-tools-grid">

                  {group.tools.map((tool) => (
                    <button
                      type="button"
                      className={`w4-tool-card ${
                        selectedTool?.name === tool.name ? "w4-active" : ""
                      }`}
                      key={tool.name}
                      onClick={() => setSelectedTool(tool)}
                    >
                      <span className="w4-tool-icon">{tool.icon}</span>
                      <strong>{tool.name}</strong>
                      <small>Explore details →</small>
                    </button>
                  ))}

                </div>
              </div>
            ))}

          </div>

          <aside className="w4-detail-panel">

            {selectedTool ? (
              <>
                <div className="w4-detail-top">
                  <span className="w4-detail-icon">{selectedTool.icon}</span>
                  <span className="w4-detail-label">TOOL INFORMATION</span>
                </div>

                <h2>{selectedTool.name}</h2>

                <p className="w4-detail-description">
                  {selectedTool.description}
                </p>

                <h3>What is it used for?</h3>
                <p>{selectedTool.uses}</p>

                <h3>Key Features</h3>

                <ul>
                  {selectedTool.features.map((feature) => (
                    <li key={feature}>✓ {feature}</li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="w4-clear-button"
                  onClick={() => setSelectedTool(null)}
                >
                  Close Details
                </button>
              </>
            ) : (
              <div className="w4-empty-detail">
                <span>✨</span>
                <h2>Select a Technology</h2>
                <p>
                  Choose any DevOps tool from the list to view its
                  description, uses and key features here.
                </p>
              </div>
            )}

          </aside>

        </div>
      </section>

      <footer className="w4-footer">
        <h2>Learn. Build. Automate. Deploy.</h2>
        <p>Explore the future of Cloud Computing and DevOps.</p>
        <span>Created by Karan | AWS & DevOps Learning Hub</span>
      </footer>

    </main>
  );
}

export default Welcome4;