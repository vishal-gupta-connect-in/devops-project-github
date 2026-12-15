import "../stylesheets/welcome2.css";

const topics = [
  { name: "Linux", desc: "Terminal commands aur servers" },
  { name: "Git", desc: "Code ka version control" },
  { name: "GitHub", desc: "Code online share karna" },
  { name: "Docker", desc: "App ko container me chalana" },
];

function Welcome2() {
  return (
    <section className="w2">
      {/* <span className="w2-badge">DevOps Lab</span> */}
      <h1 className="w2-title">This is Welcome2 JSX</h1>
      {/* <p className="w2-text">Welcome2 JSX content</p> */}

      <div className="w2-cards">
        {topics.map((topic) => (
          <div className="w2-card" key={topic.name}>
            <h3>{topic.name}</h3>
            <p>{topic.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Welcome2;