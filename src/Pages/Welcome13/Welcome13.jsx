// Data first: easy to edit without touching the layout
const dockerPoints = [
  { title: "Image", detail: "A packed lunch box: your app plus everything it needs, sealed and ready." },
  { title: "Container", detail: "The lunch box opened and running. Light, fast, and isolated from others." },
  { title: "Dockerfile", detail: "The recipe: a text file with steps to build your image." },
  { title: "Docker Hub", detail: "An app store for images. Pull ready-made ones like nginx or MySQL." },
];

const k8sPoints = [
  { title: "Pod", detail: "The smallest unit. Holds one or more containers running together." },
  { title: "Deployment", detail: "Says 'keep 3 copies running'. Replaces any that crash." },
  { title: "Service", detail: "A fixed address so users can reach your pods even when pods change." },
  { title: "Auto-scaling", detail: "Adds more pods when traffic is high, removes them when it drops." },
];

const dockerUseCases = [
  "Same app runs identically on laptop, test, and production",
  "New developer starts the full project with one command",
  "Package apps for CI/CD pipelines (Jenkins, GitHub Actions)",
];

const k8sUseCases = [
  "Self-healing: crashed containers restart automatically",
  "Zero-downtime updates with rolling deployments",
  "Run on AWS EKS and scale to thousands of containers",
];

// Reusable section so Docker and Kubernetes share the same layout
function Section({ heading, intro, points, useCases, useCaseTitle }) {
  return (
    <section style={{ marginBottom: "2.5rem" }}>
      <h2 style={{ fontSize: "1.8rem", color: "#0f172a", margin: "0 0 0.5rem 0" }}>
        {heading}
      </h2>
      <p style={{ color: "#475569", lineHeight: 1.7, margin: "0 0 1.25rem 0" }}>
        {intro}
      </p>

      <h3 style={{ fontSize: "1.15rem", color: "#0f172a", margin: "0 0 0.75rem 0" }}>
        Core Building Blocks
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "1rem",
          marginBottom: "1.25rem",
        }}
      >
        {points.map((item) => (
          <div
            key={item.title}
            style={{
              padding: "1rem 1.25rem",
              border: "1px solid #e2e8f0",
              borderRadius: "10px",
              backgroundColor: "#ffffff",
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

      <div
        style={{
          padding: "1.25rem 1.5rem",
          backgroundColor: "#f0f9ff",
          borderLeft: "4px solid #0284c7",
          borderRadius: "8px",
        }}
      >
        <h3 style={{ fontSize: "1.05rem", margin: "0 0 0.6rem 0", color: "#0c4a6e" }}>
          {useCaseTitle}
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

function Welcome13() {
  return (
    <section
      style={{
        maxWidth: "900px",
        margin: "2rem auto",
        padding: "2rem",
        backgroundColor: "#ffffff",
        borderRadius: "16px",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1.5rem" }}>
        <span
          style={{
            padding: "0.4rem 1rem",
            backgroundColor: "#e0f2fe",
            color: "#0369a1",
            borderRadius: "999px",
            fontWeight: 700,
            fontSize: "0.85rem",
          }}
        >
          CONTAINERS &amp; ORCHESTRATION
        </span>
        <span style={{ color: "#475569", fontWeight: 600 }}>
          Welcome13 • Created by Amrit
        </span>
      </div>

      <Section
        heading="Docker: Ship Your App in a Box"
        intro="Docker packs your application and everything it needs (code, libraries, settings) into one portable box called a container. If it works on your laptop, it works on any server."
        points={dockerPoints}
        useCaseTitle="Real-World Docker Use Cases"
        useCases={dockerUseCases}
      />

      <Section
        heading="Kubernetes: The Manager of Containers"
        intro="One container is easy. Hundreds are not. Kubernetes (K8s) is the manager that starts, watches, heals, and scales your containers automatically across many servers."
        points={k8sPoints}
        useCaseTitle="Real-World Kubernetes Use Cases"
        useCases={k8sUseCases}
      />

      <p style={{ color: "#0f172a", fontWeight: 600, margin: 0 }}>
        In one line: Docker builds the containers, Kubernetes runs them at scale.
      </p>
    </section>
  );
}

export default Welcome13;