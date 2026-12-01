
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    number: "01",
    title: "Employment Management System",
    category: "Web Development",
    description:
      "A React-based Employment Management System developed to manage employee information and streamline employee-related operations. This project demonstrates component-based development and responsive user interface design.",
    technologies: ["React.js", "JavaScript", "CSS", "Vite"],
    github: "https://github.com/utkarsh16092002/EMS-Project",
    demo: "https://utkarsh16092002.github.io/EMS-Project/",
  },
  {
    number: "02",
    title: "Personal Portfolio Website",
    category: "Frontend Development",
    description:
      "A personal portfolio website created to showcase my technical skills, professional experience, education, certifications and development projects through a modern web interface.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/utkarsh16092002/Portfoilo",
    demo: "https://utkarsh16092002.github.io/Portfoilo/",
  },
  {
    number: "03",
    title: "Chatbot Using Generative AI",
    category: "Artificial Intelligence",
    description:
      "An AI-powered chatbot project developed using Python and Generative AI technologies to provide conversational interactions.",
    technologies: ["Python", "LangChain", "Streamlit", "OpenAI"],
    github: "https://github.com/utkarsh16092002/Chatbot-Using-Gen-AI",
    demo: "https://utkarsh16092002.github.io/Chatbot-Using-Gen-AI/",
  },
  {
    number: "04",
    title: "Website Blocker",
    category: "Python Development",
    description:
      "A Python-based website blocker project designed to restrict access to selected websites.",
    technologies: ["Python"],
    github: "",
    demo: "",
  },
  {
    number: "05",
    title: "Fetching Data from SQL Database",
    category: "Generative AI",
    description:
      "A project focused on retrieving information from an SQL database with the help of Generative AI.",
    technologies: ["Generative AI", "SQL"],
    github: "",
    demo: "",
  },
  {
    number: "06",
    title: "YouTube Video Content Summary Generator",
    category: "Generative AI",
    description:
      "A Generative AI project designed to create summaries of YouTube video content.",
    technologies: ["Generative AI"],
    github: "",
    demo: "",
  },
  {
    number: "07",
    title: "Registration Form",
    category: "Python Development",
    description:
      "A registration form application developed using Python's Tkinter interface and MySQL database.",
    technologies: ["Python", "Tkinter", "MySQL"],
    github: "",
    demo: "",
  },
];

function Projects() {
  return (
    <main className="projects-page">
      <section className="projects-hero">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          MY CREATIVE JOURNEY
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Project <span>Timeline</span>
        </motion.h1>

        <p className="projects-intro">
          A journey of learning, experimenting and building
          meaningful projects through technology.
        </p>
      </section>

      <section className="projects-timeline">
        {projects.map((project, index) => (
          <motion.article
            className="timeline-item"
            key={project.number}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
          >
            <div className="timeline-marker">
              <span>{project.number}</span>
            </div>

            <div className="timeline-content">
              <div className="timeline-heading">
                <span>{project.category}</span>
                <span>PROJECT {project.number} / 07</span>
              </div>

              <div className="timeline-details">
                <div className="timeline-description">
                  <h2>{project.title}</h2>
                  <p>{project.description}</p>
                </div>

                <div className="timeline-technologies">
                  <h3>Technologies Used</h3>
                  <div className="project-tech">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="timeline-actions">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaGithub /> GitHub Repository
                  </a>
                ) : (
                  <span className="project-link-pending">
                    GitHub link pending
                  </span>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </section>
    </main>
  );
}

export default Projects;
