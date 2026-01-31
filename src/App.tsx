import { useState, useRef } from "react";
import type { FormEvent, MouseEvent } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion"; // Added Framer Motion
import {
  FaAdjust,
  FaGithub,
  FaLinkedinIn,
  FaTimes,
  FaSpinner,
  FaEnvelope,
  FaLink,
} from "react-icons/fa";

// --- PROJECT IMAGES ---
import airtableImg from "./assets/airtable-clone.png";
import jobTrackerImg from "./assets/job-tracker.png";
import nbaHubImg from "./assets/nba-hub.png";
import treactImg from "./assets/treact.png";

// --- SHAPES & LOGO IMPORTS ---
import logo from "./assets/logo.svg";
import circle from "./assets/circle.svg";
import semiCircle from "./assets/semi circle.svg";
import squiggly from "./assets/squiggly.svg";
import triangle from "./assets/triangle.svg";

type Project = {
  id: number;
  title: string;
  tech: string;
  desc: string;
  img: string;
  github: string;
  link?: string;
};

const projects: Project[] = [
  {
    id: 1,
    title: "Airtable Clone",
    tech: "T3 Stack (Next.js, tRPC, Prisma, Tailwind)",
    desc: "A high-performance database management interface featuring end-to-end type safety. Implements complex relational schemas with Prisma and seamless server-client communication via tRPC.",
    img: airtableImg,
    github: "https://github.com/phatpanda6/airtable-clone",
    link: "https://airtable-clone-chi-nine.vercel.app/",
  },
  {
    id: 2,
    title: "Job Tracker",
    tech: "MERN Stack",
    desc: "A full-stack career management tool with secure JWT authentication. Features a centralized dashboard for tracking application statuses and automated data persistence using MongoDB.",
    img: jobTrackerImg,
    github: "https://github.com/phatpanda6/Job-Tracker",
    link: "https://job-tracker-chi-opal.vercel.app",
  },
  {
    id: 3,
    title: "NBA Player Hub",
    tech: "React, REST API",
    desc: "A dynamic data-driven dashboard that aggregates real-time athlete statistics. Includes robust error handling and request throttling to manage external API rate limits and deliver a seamless user experience.",
    img: nbaHubImg,
    github: "https://github.com/phatpanda6/NBA-Player-Hub",
    link: "https://nba-player-hub.vercel.app/",
  },
  {
    id: 4,
    title: "T-react",
    tech: "HTML, CSS, JavaScript",
    desc: "A responsive landing page focused on UI/UX best practices. Developed to master the fundamentals of layout design, responsive breakpoints, and modern CSS architecture.",
    img: treactImg,
    github: "https://github.com/phatpanda6/Treact-project",
    link: "https://phatpanda6.github.io/Treact-project/",
  },
];

const techStack = [
  {
    name: "HTML",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/HTML5_Badge.svg/240px-HTML5_Badge.svg.png",
  },
  {
    name: "CSS",
    url: "https://cdn.iconscout.com/icon/free/png-256/css-131-722685.png",
  },
  {
    name: "JavaScript",
    url: "https://cdn.iconscout.com/icon/free/png-256/javascript-1-225993.png",
  },
  {
    name: "TypeScript",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Typescript_logo_2020.svg/1024px-Typescript_logo_2020.svg.png",
  },
  {
    name: "React",
    url: "https://cdn.iconscout.com/icon/free/png-256/react-3-1175109.png",
  },
  {
    name: "Next.js",
    url: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Nextjs-logo.svg",
  },
  {
    name: "Node.js",
    url: "https://cdn.iconscout.com/icon/free/png-256/node-js-1174925.png",
  },
  {
    name: "Express",
    url: "https://upload.wikimedia.org/wikipedia/commons/6/64/Expressjs.png",
  },
  {
    name: "Tailwind",
    url: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg",
  },
  {
    name: "SQL",
    url: "https://www.svgrepo.com/show/331760/sql-database-generic.svg",
  },
  { name: "tRPC", url: "https://trpc.io/img/logo.svg" },
  {
    name: "Prisma",
    url: "https://icons.veryicon.com/png/o/business/vscode-program-item-icon/prisma.png",
  },
  { name: "NextAuth", url: "https://next-auth.js.org/img/logo/logo-sm.png" },
];

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const shapes = document.querySelectorAll(
      ".shape",
    ) as NodeListOf<HTMLElement>;
    const x = e.clientX / 20;
    const y = e.clientY / 20;
    shapes.forEach((shape, i) => {
      const boolInt = i % 2 !== 0 ? -1 : 1;
      shape.style.transform = `translate(${x * boolInt}px, ${y * boolInt}px)`;
    });
  };

  const toggleContrast = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  const contact = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    emailjs
      .sendForm(
        "service_vcwowx7",
        "template_di02so4",
        form.current!,
        "4HTtBiU3Td6v4lSIQ",
      )
      .then(() => {
        setLoading(false);
        setFormSuccess(true);
      })
      .catch(() => {
        setLoading(false);
        alert(
          "The email service is temporarily unavailable. Please contact me directly at ahuang24365@gmail.com",
        );
      });
  };

  return (
    <div className={`${isDarkMode ? "dark" : ""}`}>
      <section
        className="min-h-screen bg-[#f5f5f5] dark:bg-[#242424] transition-colors duration-300 relative overflow-hidden"
        onMouseMove={handleMouseMove}
      >
        {/* --- NAVIGATION --- */}
        <nav
          className={`flex justify-between items-center max-w-[1200px] mx-auto h-[100px] px-5 transition-opacity duration-500 ${isModalOpen ? "opacity-0 invisible" : "opacity-100 visible"}`}
        >
          <figure>
            <img
              src={logo}
              className="w-[50px] h-[50px] invert dark:invert-0"
              alt="Logo"
            />
          </figure>
          <ul className="flex items-center gap-6">
            <li
              className="font-bold text-[#242424] dark:text-white cursor-pointer link-hover after:bg-black dark:after:bg-white"
              onClick={() => setIsModalOpen(true)}
            >
              About
            </li>
            <li className="font-bold text-[#242424] dark:text-white cursor-pointer link-hover after:bg-black dark:after:bg-white">
              <a href="#projects">Projects</a>
            </li>
            <li
              className="font-bold text-[#242424] dark:text-white cursor-pointer link-hover after:bg-black dark:after:bg-white"
              onClick={() => setIsModalOpen(true)}
            >
              Contact
            </li>
            <li
              className="cursor-pointer text-[#242424] dark:text-white hover:scale-110 active:scale-90 transition-transform"
              onClick={toggleContrast}
            >
              <FaAdjust size={20} />
            </li>
          </ul>
        </nav>

        {/* --- HERO SECTION --- */}
        <header
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1000px] px-8 transition-opacity duration-500 z-10 ${isModalOpen ? "opacity-0 invisible" : "opacity-100 visible"}`}
        >
          <h1 className="text-[52px] md:text-[80px] lg:text-[120px] font-bold leading-tight dark:text-white mb-3 text-center lg:text-left">
            Hey,
          </h1>
          <h1 className="text-[52px] md:text-[80px] lg:text-[120px] font-bold leading-tight text-primary mb-3 text-center lg:text-left">
            I'm Alan.
          </h1>
          <p className="text-xl md:text-2xl leading-relaxed max-w-[500px] dark:text-white text-center lg:text-left mx-auto lg:mx-0">
            I'm an <b className="text-primary">Aspiring Full Stack Engineer</b>{" "}
            with a strong passion for creating full stack applications.
            <br />
            Here's a bit more{" "}
            <b
              className="text-primary cursor-pointer"
              onClick={() => setIsModalOpen(true)}
            >
              about me.
            </b>
          </p>
          <div className="mt-4 flex justify-center lg:justify-start gap-4">
            <a
              href="https://www.linkedin.com/in/alan-huang-943257244/"
              target="_blank"
              className="bg-primary text-white p-2 rounded-full w-8 h-8 flex items-center justify-center hover:scale-110 transition-transform"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://github.com/phatpanda6"
              target="_blank"
              className="bg-primary text-white p-2 rounded-full w-8 h-8 flex items-center justify-center hover:scale-110 transition-transform"
            >
              <FaGithub />
            </a>
          </div>
        </header>

        {/* --- SCROLL ICON --- */}
        <a
          href="#projects"
          className={`absolute bottom-5 left-1/2 -translate-x-1/2 transition-opacity duration-500 ${isModalOpen ? "opacity-0 invisible" : "opacity-100 visible"}`}
        >
          <div className="w-[20px] h-[30px] border-2 border-[#242424] dark:border-white rounded-[24px] flex justify-center pt-1">
            <div className="w-1 h-1.5 bg-[#242424] dark:bg-white rounded-full animate-scroll"></div>
          </div>
        </a>

        {/* --- FLOATING MAIL BUTTON --- */}
        <button
          onClick={() => setIsModalOpen(true)}
          className={`fixed bottom-8 right-10 w-[70px] h-[70px] bg-[#242424] dark:bg-white text-white dark:text-[#242424] rounded-full text-2xl shadow-lg z-50 hover:scale-110 active:scale-90 transition-all flex items-center justify-center ${isModalOpen ? "opacity-0 invisible" : "opacity-100 visible"}`}
        >
          <FaEnvelope />
        </button>

        {/* --- MODAL (REFACRORED WITH FRAMER MOTION) --- */}
        <AnimatePresence>
          {isModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/60 z-40"
                onClick={() => setIsModalOpen(false)}
              />
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative w-[90%] max-w-[1100px] h-[700px] flex rounded-xl overflow-hidden shadow-2xl z-50 flex-col-reverse md:flex-row"
              >
                {/* Left Side: About */}
                <div className="w-full md:w-1/2 bg-[#f5f5f5] p-10 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold mb-2">
                    Here's a bit about me.
                  </h3>
                  <h4 className="font-bold text-lg mb-6">
                    Full Stack Software Engineer.
                  </h4>
                  <p className="mb-4 leading-relaxed text-gray-700">
                    I'm a 24 year-old Australian{" "}
                    <b className="text-primary">aspiring full stack engineer</b>
                    . I'm a dedicated self-taught developer who thrives on
                    building scalable web applications. I constantly challenge
                    myself to master{" "}
                    <b className="text-primary">modern technologies</b> like the
                    T3 stack.
                  </p>
                  <div className="flex flex-wrap gap-4 mt-4">
                    {techStack.map((tech) => (
                      <div
                        key={tech.name}
                        className="flex flex-col items-center w-1/4 md:w-1/5 group"
                      >
                        <img
                          src={tech.url}
                          className="w-8 h-8 md:w-10 md:h-10 mb-2 transition-transform duration-300 group-hover:scale-90 group-hover:brightness-75 object-contain"
                          alt={tech.name}
                        />
                        <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-bold">
                          {tech.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Side: Contact */}
                <div className="w-full md:w-1/2 bg-[#242424] p-10 text-white flex flex-col justify-center relative">
                  <FaTimes
                    className="absolute top-8 right-8 text-3xl cursor-pointer hover:scale-110 active:scale-90"
                    onClick={() => setIsModalOpen(false)}
                  />
                  <h3 className="text-2xl font-bold mb-2">
                    Let's have a chat!
                  </h3>
                  <h4 className="font-bold text-lg mb-6">
                    I'm currently open to new opportunities
                  </h4>
                  <form
                    ref={form}
                    onSubmit={contact}
                    className="flex flex-col gap-4"
                  >
                    <div>
                      <label className="text-sm font-bold">Name</label>
                      <input
                        name="user_name"
                        type="text"
                        className="w-full bg-[#242424] border-b-2 border-[#c4c4c4] focus:border-primary outline-none py-2 text-white transition-colors"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-bold">E-mail</label>
                      <input
                        name="user_email"
                        type="email"
                        className="w-full bg-[#242424] border-b-2 border-[#c4c4c4] focus:border-primary outline-none py-2 text-white transition-colors"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-bold">Message</label>
                      <textarea
                        name="message"
                        className="w-full bg-[#242424] border-b-2 border-[#c4c4c4] focus:border-primary outline-none py-2 text-white transition-colors resize-none h-24"
                        required
                      ></textarea>
                    </div>
                    <button className="bg-primary text-white font-bold py-3 px-6 mt-4 max-w-[240px] hover:bg-transparent hover:border-2 hover:border-white transition-all">
                      Send it my way
                    </button>
                  </form>
                  {loading && (
                    <div className="absolute inset-0 bg-[#242424] flex items-center justify-center z-10">
                      <FaSpinner className="text-6xl animate-spin text-white" />
                    </div>
                  )}
                  {formSuccess && (
                    <div className="absolute inset-0 bg-green-500 flex items-center justify-center z-10 p-8 text-center text-xl font-bold">
                      Thanks for the message! Looking forward to speaking to you
                      soon.
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* --- BACKGROUND SHAPES --- */}
        <img src={semiCircle} className="shape top-[15vh] left-[5vw]" alt="" />
        <img src={circle} className="shape top-[15vh] left-[50vw]" alt="" />
        <img src={squiggly} className="shape top-[15vh] left-[80vw]" alt="" />
        <img src={circle} className="shape top-[50vh] left-[5vw]" alt="" />
        <img src={triangle} className="shape top-[50vh] left-[50vw]" alt="" />
        <img src={circle} className="shape top-[50vh] left-[80vw]" alt="" />
        <img src={squiggly} className="shape top-[80vh] left-[5vw]" alt="" />
        <img src={circle} className="shape top-[80vh] left-[50vw]" alt="" />
        <img src={semiCircle} className="shape top-[80vh] left-[80vw]" alt="" />
      </section>

      {/* --- PROJECTS SECTION (MOBILE REFACTORED) --- */}
      <section
        id="projects"
        className="bg-[#f5f5f5] dark:bg-[#242424] py-20 px-5 transition-colors duration-300"
      >
        <div className="max-w-[1100px] mx-auto">
          <h1 className="text-5xl font-bold text-center mb-16 dark:text-white">
            Here are some of my <span className="text-primary">projects</span>
          </h1>
          <ul className="flex flex-col gap-24">
            {projects.map((project) => (
              <li key={project.id} className="project relative group">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl transition-all duration-500">
                  <img
                    src={project.img}
                    className="w-full transition-transform duration-500 group-hover:scale-110 group-hover:blur-[2px]"
                    alt={project.title}
                  />
                  <div className="absolute inset-0 bg-[#1c1d25] opacity-0 group-hover:opacity-70 group-active:opacity-70 transition-opacity duration-500"></div>

                  {/* Mobile-Friendly Text Overlay */}
                  <div className="absolute top-1/2 left-8 md:left-20 transform translate-y-[150%] group-hover:-translate-y-1/2 group-active:-translate-y-1/2 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-all duration-500 text-white max-w-[550px] z-20">
                    <h3 className="text-3xl md:text-4xl font-bold mb-2">
                      {project.title}
                    </h3>
                    <h4 className="text-lg md:text-xl font-bold text-gray-300 mb-4">
                      {project.tech}
                    </h4>
                    <p className="text-sm md:text-base mb-6 hidden sm:block">
                      {project.desc}
                    </p>
                    <div className="flex gap-4">
                      <a
                        href={project.github}
                        target="_blank"
                        className="text-2xl hover:text-primary transition-colors"
                      >
                        <FaGithub />
                      </a>
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          className="text-2xl hover:text-primary transition-colors"
                        >
                          <FaLink />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="bg-[#242424] py-12 flex flex-col items-center">
        <figure className="mb-6">
          <img src={logo} className="w-[70px] invert" alt="Logo" />
        </figure>
        <div className="flex gap-8 mb-6 text-white">
          <a
            href="https://github.com/phatpanda6"
            target="_blank"
            className="link-hover after:bg-white"
          >
            Github
          </a>
          <a
            href="https://www.linkedin.com/in/alan-huang-943257244/"
            target="_blank"
            className="link-hover after:bg-white"
          >
            LinkedIn
          </a>
          <span
            onClick={() => setIsModalOpen(true)}
            className="cursor-pointer link-hover after:bg-white"
          >
            Contact
          </span>
        </div>
        <p className="text-white text-sm">Copyright &copy; 2026 Alan Huang</p>
      </footer>
    </div>
  );
}

export default App;
