
import { motion } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  Globe,
  Database,
  Terminal
} from "lucide-react";

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Python", "C", "C++", "Java", "JavaScript", "TypeScript"]
  },
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    skills: [
      "Machine Learning",
      "Computer Vision",
      "Deep Learning Basics",
      "NLP",
      "YOLOv8",
      "OpenCV"
    ]
  },
  {
    title: "Web Development",
    icon: Globe,
    skills: ["React.js", "Node.js", "Express.js", "HTML", "CSS"]
  },
  {
    title: "Databases & Tools",
    icon: Database,
    skills: [
      "MySQL",
      "Git & GitHub",
      "VS Code",
      "Jupyter Notebook",
      "Google Colab"
    ]
  },
  {
    title: "Computer Science Fundamentals",
    icon: Terminal,
    skills: [
      "Data Structures & Algorithms",
      "Computer Architecture",
      "Operating Systems",
      "Embedded Systems",
      "Computer Networks"
    ]
  }
];

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-eyebrow">MY EXPERTISE</span>
        <h2>Technical <span>Skills.</span></h2>
        <p>Technologies and tools I explore and work with.</p>
      </motion.div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <motion.div
              className="skill-card"
              key={group.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1
              }}
              whileHover={{
                y: -8,
                rotateX: 3,
                rotateY: -3
              }}
            >
              <div className="skill-card-header">
                <div className="skill-icon">
                  <Icon size={25} />
                </div>

                <span className="skill-number">
                  0{index + 1}
                </span>
              </div>

              <h3>{group.title}</h3>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <motion.span
                    className="skill-tag"
                    key={skill}
                    whileHover={{ scale: 1.07 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
