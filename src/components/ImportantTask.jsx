import { useState } from "react";
import '../stylesheets/index.css';

const journey = [
  { id: "linux", name: "Linux", why: "Almost every server runs it. Learn the file system, permissions, processes, users and package managers." },
  { id: "networking", name: "Networking basics", why: "IP, DNS, HTTP/HTTPS, ports, firewalls, load balancers and SSH." },
  { id: "shell", name: "Shell Scripting", why: "Automate repetitive tasks with Bash: variables, loops, conditions, cron jobs." },
  { id: "python", name: "Python (or Go)", why: "Write automation scripts and small tools, and talk to APIs." },
  { id: "git", name: "Git and GitHub/GitLab", why: "Version control, branching, pull requests and team workflows." },
  { id: "jenkins", name: "Jenkins and CI/CD", why: "Build, test and deploy code automatically with pipelines. GitHub Actions and GitLab CI are good to know too." },
  { id: "docker", name: "Docker", why: "Package apps into containers: images, Dockerfiles, volumes, networks and Compose." },
  { id: "k8s", name: "Kubernetes", why: "Run containers at scale: pods, deployments, services, ingress and config maps." },
  { id: "helm", name: "Helm", why: "Package and version Kubernetes apps using charts." },
  { id: "terraform", name: "Terraform", why: "Infrastructure as Code: define cloud resources in files and manage them with state." },
  { id: "ansible", name: "Ansible", why: "Configuration management with playbooks and roles." },
  { id: "cloud", name: "A cloud platform (AWS, Azure or GCP)", why: "Compute, storage, networking, IAM and managed services." },
  { id: "monitoring", name: "Monitoring and logging", why: "Prometheus, Grafana and the ELK stack to see how your systems behave." },
  { id: "security", name: "DevSecOps basics", why: "Secrets management, image scanning and least-privilege access." },
];

export default function ImportantTask() {
  const [done, setDone] = useState([]);

  const toggle = (id) =>
    setDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const percent = Math.round((done.length / journey.length) * 100);

  return (
    <section className="container page">
      <h1>Your DevOps journey</h1>
      <p className="lead">Work through these in order. Tick each skill when you can use it without a tutorial.</p>

      <div className="progress" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
        <div className="progress-bar" style={{ width: `${percent}%` }} />
      </div>
      <p className="progress-text">{done.length} of {journey.length} skills done ({percent}%)</p>

      <ol className="journey">
        {journey.map((item) => {
          const checked = done.includes(item.id);
          return (
            <li key={item.id} className={checked ? "step done" : "step"}>
              <label>
                <input type="checkbox" checked={checked} onChange={() => toggle(item.id)} />
                <span className="step-text">
                  <strong>{item.name}</strong>
                  <span>{item.why}</span>
                </span>
              </label>
            </li>
          );
        })}
      </ol>
    </section>
  );
}