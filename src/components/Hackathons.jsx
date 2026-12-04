import { useState } from "react";
import { motion } from "framer-motion";

const certificates = [
  {
    "title": "TRIVIUM 2.0",
    "org": "DETOX",
    "status": "Finalist",
    "category": "Competition",
    "detail": "Final round – surprise round",
    "file": "certificate-01"
  },
  {
    "title": "TetherX",
    "org": "CodeChef VIT Chennai",
    "status": "Participation",
    "category": "Hackathon",
    "detail": "6–7 March 2026",
    "file": "certificate-02"
  },
  {
    "title": "TetherX – Round 1",
    "org": "CodeChef VITC Chapter",
    "status": "Participation",
    "category": "Hackathon",
    "detail": "Round 1",
    "file": "certificate-03"
  },
  {
    "title": "National AI/ML Hackathon",
    "org": "IIT Hyderabad / YUVAAN",
    "status": "Participation",
    "category": "Hackathon",
    "detail": "Team LoRveX",
    "file": "certificate-04"
  },
  {
    "title": "All India Hackathon 2026",
    "org": "Ascentra",
    "status": "Participation",
    "category": "Hackathon",
    "detail": "72-hour online coding challenge",
    "file": "certificate-05"
  },
  {
    "title": "Geeks2Code Hackathon",
    "org": "GFG Campus Body, MIET",
    "status": "Participation",
    "category": "Hackathon",
    "detail": "",
    "file": "certificate-06"
  },
  {
    "title": "BuildForge Hackathon",
    "org": "invoqe",
    "status": "Participation",
    "category": "Hackathon",
    "detail": "Round 1 – Idea Submission",
    "file": "certificate-07"
  },
  {
    "title": "Global Innovation Hackathon 2026",
    "org": "Bharat Academix",
    "status": "Participation",
    "category": "Hackathon",
    "detail": "Project submission",
    "file": "certificate-08"
  },
  {
    "title": "Grand Hack IPEC",
    "org": "HackShastra",
    "status": "Participation",
    "category": "Hackathon",
    "detail": "Online idea submission",
    "file": "certificate-09"
  },
  {
    "title": "HACKDAY 1.0",
    "org": "DECODEP",
    "status": "Participation",
    "category": "Hackathon",
    "detail": "Team LoRveX",
    "file": "certificate-10"
  },
  {
    "title": "TRIVIUM 2.1",
    "org": "DETOX",
    "status": "Participation",
    "category": "Competition",
    "detail": "TRIVIUM 2.0",
    "file": "certificate-11"
  },
  {
    "title": "ViCoDathon 2026",
    "org": "AB Talks",
    "status": "Participation",
    "category": "Hackathon",
    "detail": "AI vibe coding",
    "file": "certificate-12"
  },
  {
    "title": "PQL Queries",
    "org": "Celonis Academy",
    "status": "Completion",
    "category": "Certification",
    "detail": "",
    "file": "certificate-13"
  },
  {
    "title": "Data Analytics Job Simulation",
    "org": "Quantium / Forage",
    "status": "Completion",
    "category": "Certification",
    "detail": "30 May 2026",
    "file": "certificate-14"
  },
  {
    "title": "Data Analysis with Python",
    "org": "IBM",
    "status": "Completion",
    "category": "Certification",
    "detail": "",
    "file": "certificate-15"
  },
  {
    "title": "Full-Stack Development 101",
    "org": "Simplilearn SkillUp",
    "status": "Completion",
    "category": "Certification",
    "detail": "",
    "file": "certificate-16"
  }
];
const filters = ["All", "Hackathon",  "Certification"];
const asset = (file, ext) => `${import.meta.env.BASE_URL}certificates/${file}.${ext}`;

export default function Hackathons() {
  const [filter, setFilter] = useState("All");
  const visible = certificates.filter(c => filter === "All" || c.category === filter || c.status === filter);
  return (
    <section id="hackathons" className="hackathon-section">
      <div className="hackathon-container">
        <div className="section-heading hackathon-heading">
          <span className="section-eyebrow">MY COMPETITIVE JOURNEY</span>
          <h2>Hackathons &amp; <span>Certifications</span></h2>
          <p>Building, competing and continuously learning.</p>
        </div>
        <div className="hackathon-filters" aria-label="Filter certificates">
          {filters.map(f => <button key={f} type="button" aria-pressed={filter === f} className={filter === f ? "selected" : ""} onClick={() => setFilter(f)}>{f}</button>)}
        </div>
        <div className="hackathon-grid">
          {visible.map(c => (
            <motion.article key={c.file} className="hackathon-card" initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.35}}>
              <a className="hackathon-preview" href={asset(c.file,"pdf")} target="_blank" rel="noopener noreferrer" aria-label={`View ${c.title} certificate`}><img src={asset(c.file,"webp")} alt={`${c.title} certificate`} loading="lazy" /></a>
              <div className="hackathon-body">
                <span className="hackathon-status">{c.status}</span>
                <h3>{c.title}</h3><p>{c.org}</p>{c.detail && <p>{c.detail}</p>}
                <a className="hackathon-link" href={asset(c.file,"pdf")} target="_blank" rel="noopener noreferrer">View certificate ↗</a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
