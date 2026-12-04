import { Mail, Code, Briefcase, Heart } from "lucide-react";

const footerLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Beyond Academics", id: "hackathons" },
  { name: "Contact", id: "contact" },
];

export default function Footer() {
  return (
    <footer className="rk-footer">

      <div className="rk-footer-container">

        <div className="rk-footer-grid">

          <div className="rk-footer-brand">
            <h2>RITHISH K<span>.</span></h2>

            <p>
              AI/ML Developer & Computer Science Student.
              Passionate about building intelligent solutions
              and exploring new technologies.
            </p>

            <div className="rk-footer-socials">

              <a
                href="https://github.com/Rithish4610"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Code size={20} />
              </a>

              <a
                href="https://www.linkedin.com/in/rithish-kannan-22032007r/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Briefcase size={20} />
              </a>

              <a
                href="mailto:rithish4610@gmail.com"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>

            </div>
          </div>

          <div className="rk-footer-navigation">
            <h3>Quick Links</h3>

            {footerLinks.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.name}
              </a>
            ))}
          </div>

          <div className="rk-footer-message">
            <h3>Let's Collaborate</h3>

            <p>
              Always interested in learning, innovation
              and meaningful opportunities.
            </p>

            <a href="#contact" className="rk-footer-cta">
              Get in Touch
            </a>
          </div>

        </div>

        <div className="rk-footer-bottom">

          <p>
            © {new Date().getFullYear()} Rithish K.
            All rights reserved.
          </p>

          <p className="rk-footer-credit">
            Designed & Developed with
            <Heart size={15} fill="currentColor" />
            by Rithish
          </p>

        </div>

      </div>
    </footer>
  );
}