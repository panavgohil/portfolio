import { FaGithub, FaLinkedin, FaEnvelope, FaFilePdf } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import photo from "./assets/profile.jpg";
import Traces from "./Traces";

const gh = "https://github.com/panavgohil";

const projects = [
  { name: "SENTRY", line: "Autonomous reconnaissance and hazard detection robot",
    text: "Arduino and ESP32-CAM rover with ultrasonic navigation, PIR motion sensing, gas and flame detection, buzzer alerts and a servo-aimed laser.",
    stat: "4", unit: "hazard sensing modules", tech: ["Arduino", "ESP32-CAM", "MQ-2", "PIR"],
    repos: [["Code", `${gh}/Autonomous-SENTRY-Robot`]] },
  { name: "DriveGuard AI", line: "Driver monitoring and safety system",
    text: "A custom-trained CNN detects prolonged eye closure. A risk score fuses closure time, blink rate, yawning and head pose, then warns the driver in real time.",
    stat: "4", unit: "fatigue signals in one risk score", tech: ["TensorFlow", "OpenCV", "FaceMesh", "CNN"],
    repos: [["Code", `${gh}/Driver_Drowsiness_Detection_Using_CNN`]] },
  { name: "HandPilot", line: "Touchless computer control",
    text: "Tracks 21 hand landmarks, turns them into 42 position-independent features and maps gestures to cursor, click, drag, scroll, volume and brightness.",
    stat: "98.75%", unit: "gesture classification accuracy", tech: ["MediaPipe", "Random Forest", "PyAutoGUI"],
    repos: [["Recognition", `${gh}/RealTime_HandGestureRecognition`], ["Mouse control", `${gh}/Gesture_Control_Mouse`]] },
];

const skills = {
  "Digital design": ["Verilog", "VHDL", "RTL design", "Testbenches", "Waveform analysis"],
  "PCB and circuits": ["Altium Designer", "KiCad", "Schematic capture", "Layout and routing", "Proteus"],
  "Embedded": ["Arduino", "ESP32-CAM", "Microcontroller interfacing", "Sensors and actuators", "IoT"],
  "AI and vision": ["TensorFlow", "OpenCV", "MediaPipe", "Scikit-learn", "CNNs"],
  "Software": ["C", "C++", "Python", "JavaScript", "React", "Git", "DSA", "OOP"],
};

const wins = [
  ["AIR 22,540", "JEE Main, 98.54 percentile among more than 1.5 million candidates."],
  ["1st place", "DTU ALTAIR Ideathon, leading a proposal for protecting security forces in combat."],
  ["Top 40", "Hackfluence 2026 national Grand Finalist with EventLens, an AI event platform."],
  ["Debate", "Represented DTU at IIT Bombay, IIT Delhi and IGDTUW parliamentary debates."],
];

const links = [
  [FaEnvelope, "panavgohil@gmail.com", "mailto:panavgohil@gmail.com"],
  [FaLinkedin, "LinkedIn", "https://www.linkedin.com/in/panavgohil/"],
  [FaGithub, "GitHub", gh],
  [SiLeetcode, "LeetCode", "https://leetcode.com/panavgohil"],
];

const ext = { target: "_blank", rel: "noopener noreferrer" };

// Card spotlight follows the pointer
const glow = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
};

export default function App() {
  return (
    <>
      <nav>
        <a href="#top" className="brand">Panav Gohil</a>
        <div>
          {["About", "Projects", "Skills", "Wins", "Contact"].map((s) => (
            <a key={s} href={`#${s.toLowerCase()}`} className="navlink">{s}</a>
          ))}
          <a href="/resume.pdf" {...ext} className="btn small">Resume</a>
        </div>
      </nav>

      <header id="top" className="hero">
        <Traces />
        <div className="wrap herogrid">
          <div>
            <h1>Panav<br />Gohil</h1>
            <p className="tag">I build systems that sense, think and act.</p>
            <p className="lead">Electronics Engineering (VLSI Design and Technology) at Delhi Technological University, working across silicon, embedded hardware and computer vision.</p>
            <div className="row">
              <a href="#projects" className="btn solid">See projects</a>
              <a href="/resume.pdf" {...ext} className="btn"><FaFilePdf /> Resume</a>
              <a href={gh} {...ext} className="btn"><FaGithub /> GitHub</a>
            </div>
          </div>
          <div className="chip">
            <img src={photo} alt="Panav Gohil" />
            <span>PG-VLSI · DTU</span>
          </div>
        </div>
      </header>

      <main className="wrap">
        <section id="about" className="about">
          <h2>About</h2>
          <div>
            <p>I like the boundary where software meets hardware: sensing the world, computing on it and responding. That has taken me into robotics, driver safety and gesture interfaces.</p>
            <dl>
              <div><dt>7.9</dt><dd>CGPA out of 10</dd></div>
              <div><dt>2025</dt><dd>Joined DTU</dd></div>
              <div><dt>98.75%</dt><dd>Best model accuracy</dd></div>
            </dl>
          </div>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          {projects.map((p) => (
            <article key={p.name} className="card project" onPointerMove={glow}>
              <div>
                <h3>{p.name}</h3>
                <p className="line">{p.line}</p>
                <p>{p.text}</p>
                <ul>{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
              <aside>
                <strong>{p.stat}</strong>
                <span>{p.unit}</span>
                {p.repos.map(([label, url]) => <a key={url} href={url} {...ext} className="btn small"><FaGithub /> {label}</a>)}
              </aside>
            </article>
          ))}
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <div className="grid">
            {Object.entries(skills).map(([title, items]) => (
              <div key={title} className="card" onPointerMove={glow}>
                <h4>{title}</h4>
                <ul>{items.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="wins">
          <h2>Wins</h2>
          {wins.map(([a, b]) => <div key={a} className="win"><strong>{a}</strong><p>{b}</p></div>)}
        </section>

        <section id="contact" className="card contact" onPointerMove={glow}>
          <h2>Let’s build something.</h2>
          <p>Open to internships, research, collaborations and startup conversations.</p>
          <div className="row">
            {links.map(([Icon, label, url]) => (
              <a key={url} href={url} {...(url.startsWith("http") ? ext : {})} className="btn"><Icon /> {label}</a>
            ))}
          </div>
        </section>
      </main>
      <footer>© 2026 Panav Gohil</footer>
    </>
  );
}
