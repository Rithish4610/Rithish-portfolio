
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Download,
  GraduationCap,
  Code2,
  Sparkles,
  ChevronDown
} from "lucide-react";

const roles = [
  "AI/ML Developer",
  "Software Developer",
  "Problem Solver",
  "Computer Science Student"
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [deleting, setDeleting] = useState(false);

  // Animated typing effect
  useEffect(() => {
    const currentRole = roles[roleIndex];

    let delay = deleting ? 45 : 90;

    if (!deleting && displayText === currentRole) {
      delay = 1500;
    }

    if (deleting && displayText === "") {
      delay = 300;
    }

    const timer = setTimeout(() => {
      if (!deleting && displayText === currentRole) {
        setDeleting(true);
      } else if (deleting && displayText === "") {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setDisplayText(
          deleting
            ? currentRole.substring(0, displayText.length - 1)
            : currentRole.substring(0, displayText.length + 1)
        );
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [displayText, deleting, roleIndex]);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <section className="hero-section" id="home">

      {/* Decorative Background */}
      <div className="hero-decoration hero-circle-one" />
      <div className="hero-decoration hero-circle-two" />
      <div className="hero-decoration hero-circle-three" />

      <div className="hero-container">

        {/* LEFT CONTENT */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -55 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <motion.div
            className="hero-education-badge"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <GraduationCap size={17} />
            <span>B.E. CSE (AI & ML)</span>
          </motion.div>

          <motion.p
            className="hero-greeting"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
          >
            Rithish<span className="name-dot">.</span>
          </motion.h1>

          <motion.div
            className="hero-role"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <span className="role-prefix">I'm a </span>
            <span className="typing-text">{displayText}</span>
            <span className="typing-cursor">|</span>
          </motion.div>

          <motion.h2
            className="hero-tagline"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            Turning Ideas Into
            <br />
            <span>Intelligent Solutions.</span>
          </motion.h2>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05 }}
          >
            A passionate Computer Science student exploring
            the world of Artificial Intelligence and Machine
            Learning. I enjoy building innovative, practical
            solutions that make a difference.
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
          >
            <button
              className="primary-button"
              onClick={scrollToProjects}
            >
              View My Projects
              <ArrowRight size={18} />
            </button>

            <button
              className="secondary-button"
              onClick={scrollToContact}
            >
              Contact Me
              <Mail size={17} />
            </button>
          </motion.div>

          {/* Resume */}
          <motion.a
            href="/resume.pdf"
            download="Rithish_K_Resume.pdf"
            className="resume-link"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
          >
            <Download size={16} />
            Download My Resume
          </motion.a>
        </motion.div>

        {/* RIGHT SIDE 3D VISUAL */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.4 }}
        >
          <div className="visual-glow" />

          <motion.div
            className="floating-star star-one"
            animate={{
              y: [0, -14, 0],
              rotate: [0, 15, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            ✦
          </motion.div>

          <motion.div
            className="floating-star star-two"
            animate={{
              y: [0, 12, 0],
              rotate: [0, -12, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            ✧
          </motion.div>

          {/* 3D Desk */}
          <motion.div
            className="workspace-scene"
            animate={{
              y: [0, -10, 0],
              rotateX: [0, 1.5, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {/* Background circle */}
            <div className="workspace-backdrop" />

            {/* Laptop */}
            <div className="laptop">
              <div className="laptop-screen">
                <div className="screen-topbar">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="screen-content">
                  <div className="screen-code-line wide" />
                  <div className="screen-code-line medium" />
                  <div className="screen-code-line short" />
                  <div className="screen-code-line wide" />
                  <div className="screen-code-line medium" />

                  <div className="screen-code-card">
                    <Code2 size={32} />
                    <span>BUILD • CREATE • INNOVATE</span>
                  </div>
                </div>
              </div>

              <div className="laptop-base">
                <div className="laptop-trackpad" />
              </div>
            </div>

            {/* Coffee / plant visual */}
            <div className="desk-surface" />

            <div className="desk-plant">
              <div className="plant-leaf leaf-a" />
              <div className="plant-leaf leaf-b" />
              <div className="plant-leaf leaf-c" />
              <div className="plant-leaf leaf-d" />
              <div className="plant-pot" />
            </div>

            {/* Floating skill cards */}
            <motion.div
              className="floating-tech-card tech-card-one"
              animate={{ y: [0, -12, 0], rotate: [-5, -2, -5] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Code2 size={20} />
              <span>Python</span>
            </motion.div>

            <motion.div
              className="floating-tech-card tech-card-two"
              animate={{ y: [0, 10, 0], rotate: [4, 1, 4] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <Sparkles size={20} />
              <span>AI / ML</span>
            </motion.div>
          </motion.div>

          <div className="hero-visual-caption">
            <span>Dream • Code • Innovate</span>
            <div />
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        className="scroll-indicator"
        onClick={() =>
          document.getElementById("skills")?.scrollIntoView({
            behavior: "smooth"
          })
        }
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        aria-label="Scroll to skills"
      >
        <span>SCROLL TO EXPLORE</span>
        <ChevronDown size={19} />
      </motion.button>
    </section>
  );
}
