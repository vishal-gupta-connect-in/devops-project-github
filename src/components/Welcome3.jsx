import '../stylesheets/Welcome3.css';
function Welcome3() {
  const highlights = [
    {
      title: "Amazon Machine Image (AMI)",
      detail:
        "Pre-configured template containing the operating system (Amazon Linux, Ubuntu, Windows), application server, and initial setup.",
    },
    {
      title: "Instance Families & Processors",
      detail:
        "Choose based on workload: General Purpose (T3/M7i/M8g), Compute Optimized (C7/C8), Memory Optimized (R7), or AWS Graviton ARM chips for better price-performance.",
    },
    {
      title: "Storage & Networking",
      detail:
        "Persistent block storage via Amazon EBS (gp3 SSDs), Security Groups acting as stateful virtual firewalls, and Elastic IPs for static public addresses.",
    },
    {
      title: "Flexible Pricing Models",
      detail:
        "Pay per second with On-Demand, save up to 72% with Savings Plans / Reserved Instances, or cut costs up to 90% with Spot Instances for fault-tolerant jobs.",
    },
  ];

  const useCases = [
    "Hosting Node.js, Python, and React web applications on Linux",
    "Running self-managed CI/CD runners and Docker containers",
    "Auto Scaling behind an Application Load Balancer (ALB) for high availability",
  ];

  return (
    <section
	  className="welcome3-container"
      style={{
        maxWidth: "820px",
        margin: "2.5rem auto",
        padding: "2.25rem",
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
        lineHeight: "1.6",
        color: "#0f172a",
        backgroundColor: "#ffffff",
        border: "1px solid #e2e8f0",
        borderRadius: "16px",
        boxShadow: "0 10px 25px rgba(15, 23, 42, 0.06)",
      }}
    >
      {/* Header Badge */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.5rem",
          marginBottom: "1rem",
        }}
      >
        <span
          style={{
            padding: "0.3rem 0.85rem",
            fontSize: "0.82rem",
            fontWeight: "700",
            letterSpacing: "0.03em",
            textTransform: "uppercase",
            backgroundColor: "#fff7ed",
            color: "#c2410c",
            border: "1px solid #fed7aa",
            borderRadius: "999px",
          }}
        >
          AWS Cloud Compute
        </span>
        <span style={{ fontSize: "0.9rem", color: "#64748b", fontWeight: "500" }}>
          Welcome3 • Created by Nitish
        </span>
      </div>

      {/* Title & Intro */}
      <h1 style={{ fontSize: "1.95rem", margin: "0 0 0.75rem 0", color: "#0f172a" }}>
        Amazon EC2 (Elastic Compute Cloud)
      </h1>
      <p style={{ fontSize: "1.05rem", color: "#334155", margin: "0 0 1.75rem 0" }}>
        Amazon EC2 provides scalable, on-demand virtual servers in the AWS Cloud. Instead of buying physical hardware, engineers can launch, configure, secure, and scale Linux or Windows instances in minutes.
      </p>

      {/* Core Building Blocks Grid */}
      <h2 style={{ fontSize: "1.2rem", margin: "0 0 1rem 0", color: "#1e293b" }}>
        Core Building Blocks
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "1rem",
          marginBottom: "1.75rem",
        }}
      >
        {highlights.map((item) => (
          <div
            key={item.title}
            style={{
              padding: "1.1rem 1.25rem",
              backgroundColor: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
            }}
          >
            <h3 style={{ fontSize: "1rem", margin: "0 0 0.4rem 0", color: "#0f172a" }}>
              {item.title}
            </h3>
            <p style={{ fontSize: "0.92rem", margin: 0, color: "#475569" }}>
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Real-World DevOps Use Cases */}
      <div
        style={{
          padding: "1.25rem 1.5rem",
          backgroundColor: "#f0f9ff",
          borderLeft: "4px solid #0284c7",
          borderRadius: "8px",
        }}
      >
        <h3 style={{ fontSize: "1.05rem", margin: "0 0 0.6rem 0", color: "#0c4a6e" }}>
          Common DevOps Workflows on EC2
        </h3>
        <ul style={{ margin: 0, paddingLeft: "1.25rem", color: "#1e3a8a" }}>
          {useCases.map((useCase) => (
            <li key={useCase} style={{ marginBottom: "0.35rem" }}>
              {useCase}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Welcome3;
