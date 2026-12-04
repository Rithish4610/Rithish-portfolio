
import { motion } from "framer-motion";
import {
  GraduationCap,
  BrainCircuit,
  BriefcaseBusiness,
  Trophy,
  ArrowUpRight
} from "lucide-react";

const details = [
  {
    icon: GraduationCap,
    title: "Education",
    value: "B.E. CSE (AI & ML)",
    description: "KGISL Institute of Technology"
  },
  {
    icon: BrainCircuit,
    title: "Specialization",
    value: "Artificial Intelligence",
    description: "Machine Learning & Computer Vision"
  },
  {
    icon: BriefcaseBusiness,
    title: "Experience",
    value: "AI/ML Intern",
    description: "IES Private Limited"
  },
  {
    icon: Trophy,
    title: "Achievement",
    value: "Top 5",
    description: "VIT Hackathon"
  }
];

export default function About() {
  return (
    <section className="about-section" id="about">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="section-eyebrow">GET TO KNOW ME</span>
        <h2>About <span>Me.</span></h2>
        <p>A little introduction about my journey and passion.</p>
      </motion.div>

      <div className="about-container">
        <motion.div
          className="about-main-card"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-card-icon">
            <BrainCircuit size={30} />
          </div>

          <h3>Passionate About Building Intelligent Solutions</h3>

          <p>
            I'm Rithish K, a Computer Science Engineering student
            specializing in Artificial Intelligence and Machine
            Learning at KGISL Institute of Technology.
          </p>

          <p>
            I enjoy exploring emerging technologies and developing
            practical applications using Python, Machine Learning,
            Computer Vision and Web Development.
          </p>

          <p>
            My journey includes building AI-powered applications,
            participating in hackathons and gaining practical
            industry experience. I continuously work to improve
            my technical knowledge and problem-solving skills.
          </p>

          <a
            href="https://github.com/Rithish4610"
            target="_blank"
            rel="noreferrer"
            className="about-github-link"
          >
            Explore My GitHub
            <ArrowUpRight size={17} />
          </a>
        </motion.div>

        <div className="about-details-grid">
          {details.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="about-detail-card"
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -7 }}
              >
                <div className="detail-icon">
                  <Icon size={23} />
                </div>

                <span>{item.title}</span>
                <h4>{item.value}</h4>
                <p>{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <motion.div
        className="education-card"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div>
          <span className="section-eyebrow">MY EDUCATION</span>
          <h3>KGISL Institute of Technology</h3>
          <p>B.E. Computer Science and Engineering</p>
          <p>Artificial Intelligence & Machine Learning</p>
          <span className="education-year">2024 – 2028</span>
        </div>

      </motion.div>
    </section>
  );
}
