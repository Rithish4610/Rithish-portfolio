import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Code,
  Briefcase,
  MapPin,
  Send,
  ArrowUpRight,
} from "lucide-react";

const contactLinks = [
  {
    icon: Mail,
    title: "Email",
    value: "rithish4610@gmail.com",
    link: "mailto:rithish4610@gmail.com",
  },
  {
    icon: Briefcase,
    title: "LinkedIn",
    value: "Connect with me",
    link: "https://www.linkedin.com/in/rithish-kannan-22032007r/",
  },
  {
    icon: Code,
    title: "GitHub",
    value: "Explore my repositories",
    link: "https://github.com/Rithish4610",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Coimbatore, Tamil Nadu, India",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(form.subject);

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href =
      `mailto:rithish4610@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="rk-contact">
      <div className="rk-contact-container">

        <motion.div
          className="rk-contact-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="rk-eyebrow">GET IN TOUCH</span>

          <h2>
            Let's Build Something <span>Together.</span>
          </h2>

          <p>
            Open to internships, collaborations and exciting
            opportunities in artificial intelligence and technology.
          </p>
        </motion.div>

        <div className="rk-contact-grid">

          <motion.div
            className="rk-contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>Let's Connect</h3>

            <p>
              Have an interesting project, internship opportunity
              or idea? Feel free to reach out.
            </p>

            {contactLinks.map((item) => {
              const Icon = item.icon;

              const content = (
                <>
                  <div className="rk-contact-icon">
                    <Icon size={22} />
                  </div>

                  <div className="rk-contact-details">
                    <h4>{item.title}</h4>
                    <p>{item.value}</p>
                  </div>

                  {item.link && <ArrowUpRight size={18} />}
                </>
              );

              return item.link ? (
                <motion.a
                  key={item.title}
                  href={item.link}
                  target={item.title === "Email" ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  className="rk-contact-card"
                  whileHover={{ y: -4 }}
                >
                  {content}
                </motion.a>
              ) : (
                <div
                  key={item.title}
                  className="rk-contact-card"
                >
                  {content}
                </div>
              );
            })}
          </motion.div>

          <motion.form
            className="rk-contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>Send a Message</h3>

            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-email">Email Address</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="What is it about?"
              value={form.subject}
              onChange={handleChange}
              required
            />

            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Write your message here..."
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
            />

            <motion.button
              type="submit"
              className="rk-send-button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Send Message <Send size={18} />
            </motion.button>

            <small>
              Opens your email application to send the message.
            </small>
          </motion.form>

        </div>
      </div>
    </section>
  );
}