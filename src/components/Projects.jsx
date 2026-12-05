import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Star,
  GitFork,
  Pin,
  Code,
  ExternalLink,
  ArrowUpRight,
  RefreshCw,
  Folder,
  Clock,
} from "lucide-react";

const GITHUB_USERNAME = "Rithish4610";

const filters = [
  { label: "All Projects", value: "all" },
  { label: "Pinned", value: "pinned" },
  { label: "Starred", value: "starred" },
];

const languageColors = {
  Python: "#3572A5",
  JavaScript: "#F1E05A",
  TypeScript: "#3178C6",
  HTML: "#E34C26",
  CSS: "#563D7C",
  Java: "#B07219",
  C: "#555555",
  "C++": "#F34B7D",
  "Jupyter Notebook": "#DA5B0B",
  Shell: "#89E051",
};

function formatName(name) {
  return name.replace(/[-_]/g, " ");
}

function formatDate(date) {
  if (!date) return "";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function safeHomepage(value) {
  if (!value) return null;

  try {
    const url = new URL(value);

    return ["https:", "http:"].includes(url.protocol)
      ? url.href
      : null;
  } catch {
    return null;
  }
}

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  async function fetchProjects() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${import.meta.env.BASE_URL}github-projects.json?t=${Date.now()}`,
        {
          cache: "no-store",
        }
      );

      if (!response.ok) {
        throw new Error("Unable to load GitHub projects.");
      }

      const data = await response.json();

      setProjects(data.projects || []);
      setLastUpdated(data.lastUpdated);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProjects();

    // Check for updated project data every 5 minutes
    const interval = setInterval(
      fetchProjects,
      5 * 60 * 1000
    );

    return () => clearInterval(interval);
  }, []);

  const filteredProjects = projects.filter((project) => {
    if (filter === "pinned") return project.pinned;
    if (filter === "starred") return project.starred;

    return true;
  });

  const pinnedCount = projects.filter(
    (project) => project.pinned
  ).length;

  const starredCount = projects.filter(
    (project) => project.starred
  ).length;

  const totalStars = projects.reduce(
    (total, project) => total + project.stars,
    0
  );

  return (
    <section id="projects" className="gh-projects">
      <div className="gh-container">

        <motion.div
          className="gh-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="gh-eyebrow">
            <GitFork size={16} />
            POWERED BY GITHUB
          </span>

          <h2>
            Featured <span>Projects.</span>
          </h2>

          <p>
            Exploring ideas through code, innovation
            and technology. Discover my pinned and
            starred repositories directly from GitHub.
          </p>

          <div className="gh-sync">
            <span className="gh-sync-dot" />

            {lastUpdated
              ? `Last synced: ${new Date(lastUpdated).toLocaleString("en-IN")}`
              : "Waiting for GitHub synchronization"}

            <button
              onClick={fetchProjects}
              disabled={loading}
              aria-label="Refresh projects"
              title="Refresh projects"
            >
              <RefreshCw
                size={16}
                className={loading ? "gh-spin" : ""}
              />
            </button>
          </div>
        </motion.div>

        {/* GitHub statistics */}
        <div className="gh-stats">

          <div className="gh-stat">
            <Folder size={22} />
            <strong>{projects.length}</strong>
            <span>Featured Projects</span>
          </div>

          <div className="gh-stat">
            <Pin size={22} />
            <strong>{pinnedCount}</strong>
            <span>Pinned Repositories</span>
          </div>

          <div className="gh-stat">
            <Star size={22} />
            <strong>{starredCount}</strong>
            <span>Starred Repositories</span>
          </div>

          <div className="gh-stat">
            <Star size={22} />
            <strong>{totalStars}</strong>
            <span>Featured Project Stars</span>
          </div>

        </div>

        {/* Filter buttons */}
        <div className="gh-filters">

          {filters.map((item) => (
            <button
              key={item.value}
              className={
                filter === item.value ? "active" : ""
              }
              aria-pressed={filter === item.value}
              onClick={() => setFilter(item.value)}
            >
              {item.label}
            </button>
          ))}

        </div>

        {/* Loading and error states */}
        {loading && projects.length === 0 && (
          <div className="gh-state">
            <RefreshCw
              size={32}
              className="gh-spin"
            />
            <p>Loading GitHub repositories...</p>
          </div>
        )}

        {error && (
          <div className="gh-state" role="alert">
            <p>{error}</p>

            <button onClick={fetchProjects}>
              Try Again
            </button>
          </div>
        )}

        {!loading &&
          !error &&
          filteredProjects.length === 0 && (
            <div className="gh-state">
              <Folder size={32} />
              <p>No repositories available in this category.</p>
            </div>
          )}

        {/* Project cards */}
        <div className="gh-grid">

          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.fullName}
              className="gh-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: Math.min(index * 0.06, 0.3),
              }}
              whileHover={{ y: -6 }}
            >

              <div className="gh-card-top">

                <div className="gh-folder-icon">
                  <Folder size={28} />
                </div>

                <div className="gh-badges">

                  {project.pinned && (
                    <span>
                      <Pin size={12} /> Pinned
                    </span>
                  )}

                  {project.starred && (
                    <span>
                      <Star size={12} /> Starred
                    </span>
                  )}

                </div>
              </div>

              <h3>{formatName(project.name)}</h3>

              <p className="gh-description">
                {project.description ||
                  "Explore this repository on GitHub for more information."}
              </p>

              <div className="gh-topics">

                {(project.topics || [])
                  .slice(0, 5)
                  .map((topic) => (
                    <span key={topic}>{topic}</span>
                  ))}

              </div>

              <div className="gh-meta">

                {project.language && (
                  <span>
                    <i
                      className="gh-language-dot"
                      style={{
                        background:
                          languageColors[project.language] ||
                          "#C58B8A",
                      }}
                    />
                    {project.language}
                  </span>
                )}

                <span>
                  <Star size={15} />
                  {project.stars}
                </span>

                <span>
                  <GitFork size={15} />
                  {project.forks}
                </span>

              </div>

              <div className="gh-updated">
                <Clock size={13} />
                Updated {formatDate(project.updatedAt)}
              </div>

              <div className="gh-card-links">

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Code size={16} />
                  Source Code
                  <ArrowUpRight size={15} />
                </a>

                {safeHomepage(project.homepage) && (
                  <a
                    href={safeHomepage(project.homepage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={16} />
                    Website
                  </a>
                )}

              </div>

            </motion.article>
          ))}

        </div>

        <div className="gh-view-all">
          <a
            href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
          >
            View All Repositories
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}