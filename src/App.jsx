import React, { useState } from "react";
import { skills, projects } from "./components/data";
import { link } from "framer-motion/client";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="font-sans bg-gradient-to-r from-teal-600 via-blue-900 to-indigo-900 text-gray-400 scroll-smooth">
      {/* Navbar */}
      <nav className="shadow-lg top-0 w-full z-50">
        <div className="container mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-emerald-950">Hey!</h1>
          <ul className="hidden md:flex gap-6">
            <a><NavItem label="About" /></a>
            <a><NavItem label="Skills" /></a>
            <a><NavItem label="Projects" /></a>
            <a><NavItem label="Contact" /></a>
          </ul>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-emerald-950"
          >
            ☰
          </button>
        </div>
        {menuOpen && (
          <ul className="md:hidden  shadow-md flex flex-col items-end pr-10 py-4">
            <NavItem label="About" />
            <NavItem label="Skills" />
            <NavItem label="Projects" />
            <NavItem label="Contact" />
          </ul>
        )}
      </nav>

      {/* Hero */}
      <section
        className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-r from-teal-600 via-blue-900 to-indigo-900
 pt-16 animate-fadeIn"
        id="home"
      >
        <h2 className="text-4xl text-blue-200 md:text-5xl font-bold mb-4">
          Hi, I'm <br /> Lebaka Nitheesh Kumar Reddy
        </h2>
        <p className="text-lg max-w-xl">
          A passionate{" "}
          <span className="text-cyan-600">MERN Stack Developer</span> creating
          modern, responsive web applications.
        </p>
        <a
          href="#contact"
          className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-400 transition"
        >
          Get In Touch
        </a>
      </section>

      {/* About */}
      <Section title="About Me" id="about">
        <p className="max-w-3xl mx-auto text-center text-gray-300">
          I'm a MERN stack developer with strong frontend & backend skills. I
          love building applications that are functional, user-friendly, and
          beautiful.
        </p>
        <a href="/resume.pdf" className="flex items-center justify-center p-2 w-30 ml-138 mt-8 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Resume</a>
      </Section>

      {/* Skills */}
      <Section title="Skills" id="skills">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {skills.map((skill, i) => (
            <SkillCard key={i} skill={skill} />
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section title="Projects" id="projects">
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((proj, i) => (
            <ProjectCard
              key={i}
              title={proj.title}
              desc={proj.desc}
              link={proj.link}
            />
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section title="Contact Me" id="contact">
        <p className="mb-6 text-center">Let's build something amazing together!</p>
        <div className="text-center">
          <a
            href="mailto:nitheeshkumarreddylebaka@gmai.com"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Email Me
          </a>

        </div>
      </Section>

      {/* Footer */}
      <footer className=" shadow-inner py-6 text-center text-gray-500">
        © {new Date().getFullYear()} Lebaka Nitheesh Kumar Reddy.
      </footer>
    </div>
  );
}

/* Components */
function NavItem({ label }) {
  return (
    <li>
      <a
        href={`#${label.toLowerCase()}`}
        className="hover:text-blue-600"
        onClick={() => window.scrollTo({ behavior: "smooth" })}
      >
        {label}
      </a>
    </li>
  );
}

function Section({ title, id, children, bg }) {
  return (
    <section
      id={id}
      className={`${bg || ""} py-16 container mx-auto px-4 animate-fadeIn`}
    >
      <h3 className="text-3xl font-bold mb-10 text-center">{title}</h3>
      {children}
    </section>
  );
}

function SkillCard({ skill }) {
  return (
    <div className="p-4 bg-cyan-700 text-white shadow-md rounded-lg hover:shadow-lg transition">
      <p className="font-medium">{skill}</p>
    </div>
  );
}

function ProjectCard({ title, desc, link }) {
  return (
    <div className="bg-cyan-700 shadow-md rounded-lg p-4 hover:shadow-lg transition">
      <h4 className="text-xl font-bold mb-2">{title}</h4>
      <p className="text-gray-800 mb-4">{desc}</p>
      <a href={link} className="text-blue-300 hover:underline">
        View Project →
      </a>
    </div>
  );
}
