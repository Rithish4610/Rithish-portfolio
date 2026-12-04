
import { motion } from "framer-motion";
import { GitFork as Github, ExternalLink, ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Sign Language Translator",
    category: "AI / Computer Vision",
    description:
      "An AI-powered application that recognizes hand gestures and translates sign language into readable text.",
    technologies: ["Python", "OpenCV", "Computer Vision"],
    github: "https://github.com/Rithish4610",
    demo: "",
  },
  {
    number: "02",
    title: "AI Focus Guardian",
    category: "Artificial Intelligence",
    description:
      "A focus-monitoring application that uses face detection and attention tracking to help users improve productivity.",
    technologies: ["Python", "OpenCV", "MediaPipe"],
    github: "https://github.com/Rithish4610",
    demo: "",
  },
  {
    number: "03",
    title: "Online Voting System",
    category: "Full Stack Development",
    description:
      "A web-based voting platform with email verification and real-time election result updates.",
    technologies: ["Python", "Flask", "SQLite", "HTML", "CSS"],
    github: "https://github.com/Rithish4610",
    demo: "",
  },
  {
    number: "04",
    title: "Handwritten Digit Recognition",
    category: "Machine Learning",
    description:
      "A neural-network-based model trained on the MNIST dataset to recognize handwritten digits.",
    technologies: ["Python", "Neural Networks", "MNIST"],
    github: "https://github.com/Rithish4610",
    demo: "",
  },
  {
    number: "05",
    title: "AI Response Suggestion",
    category: "Generative AI",
    description:
      "An AI-based response suggestion tool designed to assist hospital staff with generating useful responses.",
    technologies: ["Python", "Groq API", "LLaMA 3"],
    github: "https://github.com/Rithish4610",
    demo: "",
  },
  {
    number: "06",
    title: "MediSupplyIQ",
    category: "AI for Healthcare",
    description:
      "An intelligent medical supply management concept for demand forecasting, shortage prediction, expiry monitoring, and redistribution.",
    technologies: ["React", "FastAPI", "Python", "Machine Learning"],
    github: "https://github.com/Rithish4610",
    demo: "",
  },
];

function Projects() {
  return (
    <section className="projects-section section" id="projects">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">MY WORK</span>
          <h2>
            Featured <span>Projects</span>
          </h2>
          <p>
            A collection of projects where I turn ideas into practical
            technology solutions.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -9 }}
            >
              <div className="project-top">
                <span className="project-number">{project.number}</span>
                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <h3>{project.title}</h3>
              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`GitHub profile for ${project.title}`}
                >
                  <Github size={18} />
                  GitHub
                </a>

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink size={17} />
                    Live Demo
                  </a>
                )}

                <ArrowUpRight className="project-arrow" size={22} />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
