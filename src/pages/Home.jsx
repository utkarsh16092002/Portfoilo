
import { motion } from "framer-motion";
import { FiDownload, FiArrowRight } from "react-icons/fi";
import profile from "../assets/profile.png";

function Home() {
  return (
    <main className="home">
      <section className="hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="hero-tag">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Utkarsh Singh</span>
          </h1>

          <h2>Frontend Developer & WordPress Developer</h2>

          <p className="hero-description">
            I create modern, responsive and user-friendly websites
            using React.js, JavaScript, HTML, CSS and WordPress.
            I enjoy turning creative ideas into digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="/projects" className="btn-primary">
              Explore Projects <FiArrowRight />
            </a>

            <a href="/resume.pdf" className="btn-outline" download>
              Download CV <FiDownload />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="image-border">
            <img src={profile} alt="Utkarsh Singh" />
          </div>
        </motion.div>
      </section>

<section className="about-section" id="about">
  <div className="section-heading">
    <p>GET TO KNOW ME</p>
    <h2>About <span>Me</span></h2>
  </div>

  <div className="about-content">
    <div className="about-text">
      <h3>Building Digital Experiences with Creativity</h3>

      <p>
        I'm Utkarsh Singh, a Computer Science graduate and
        web developer passionate about creating modern and
        responsive websites.
      </p>

      <p>
        I have practical experience working with React.js,
        JavaScript, HTML, CSS and WordPress. I also enjoy
        exploring Generative AI and building useful digital
        solutions.
      </p>

      <p>
        My goal is to continuously improve my development
        skills and create meaningful digital experiences.
      </p>
    </div>

    <div className="about-details">
      <div><strong>Name:</strong> Utkarsh Singh</div>
      <div><strong>Degree:</strong> B.Tech – Computer Science</div>
      <div><strong>Specialization:</strong> Web Development , CMS, and WordPress </div>
      <div><strong>Technologies:</strong> HTML, CSS, React.js, JavaScript, Python, django, Wix, Canva, WordPress, OpenAI ,GenAI and Still Leraing More Skills</div>
      <div><strong>Languages:</strong> Hindi, English</div>
    </div>
  </div>
</section>
{/*  
<section className="skills-section" id="skills">
  <div className="section-heading">
    <p>MY EXPERTISE</p>
    <h2>Technical <span>Skills</span></h2>
  </div>

  <div className="skills-table-wrapper">
    <table className="skills-table">
      <thead>
        <tr>
          <th>Icon</th>
          <th>Technology / Skill</th>
          <th>Category</th>
        </tr>
      </thead>

      <tbody>
        {[
          ["HTML5", "Frontend Development"],
          ["CSS3", "Frontend Development"],
          ["JavaScript", "Programming"],
          ["React.js", "Frontend Development"],
          ["Python", "Programming"],
          ["MySQL", "Database"],
          ["Data Structures & Algorithms", "Computer Science"],
          ["GitHub", "Version Control"],
          ["GitLab", "Version Control"],
          ["Visual Studio Code", "Development Tools"],
          ["LangChain", "AI Development"],
          ["Streamlit", "AI Development"],
          ["OpenAI", "Generative AI"],
          ["WordPress", "CMS & Development"],
          ["Website Migration", "Web Development"],
          ["Adobe Photoshop", "Design Tools"],
          ["Canva", "Design Tools"],
        ].map(([name, category]) => (
          <tr key={name}>
            <td>
              <svg
                className="skill-svg"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M8 5L2 12L8 19M16 5L22 12L16 19M14 3L10 21"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </td>
            <td className="skill-name">{name}</td>
            <td className="skill-category">{category}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
*/}
<section className="education-section" id="education">
  <div className="section-heading">
    <p>MY ACADEMIC BACKGROUND</p>
    <h2>My <span>Education</span></h2>
  </div>

  <div className="education-container">
    <div className="education-card">
      <div className="education-icon">
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M2 9L12 3L22 9L12 15L2 9Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M6 12V17C9.5 20 14.5 20 18 17V12M22 9V16"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="education-info">
        <span className="education-date">August 2021 – May 2025</span>
        <h3>Bachelor of Technology (B.Tech)</h3>
        <h4>Computer Science & Engineering</h4>
        <p>Moradabad Institute of Technology, Moradabad</p>
      </div>
    </div>

    <div className="education-card">
      <div className="education-icon">
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M3 5H21V19H3V5Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M7 9H17M7 13H17"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="education-info">
        <span className="education-date">July 2021</span>
        <h3>Senior Secondary (Class 12)</h3>
        <h4>PCM with Computer Science & Physical Education</h4>
        <p>Global Public School</p>
      </div>
    </div>

    <div className="education-card">
      <div className="education-icon">
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M4 4H20V20H4V4Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M8 9H16M8 13H16M8 17H13"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="education-info">
        <span className="education-date">May 2019</span>
        <h3>Secondary School (Class 10)</h3>
        <h4>School Education</h4>
        <p>Global Public School</p>
      </div>
    </div>
  </div>
</section>

<section className="skills-section" id="skills">
  <div className="section-heading">
    <p>MY EXPERTISE</p>
    <h2>Technical <span>Skills</span></h2>
  </div>

  <div className="skills-grid">
    {[
      { name: "HTML5", category: "Frontend Development" },
      { name: "CSS3", category: "Frontend Development" },
      { name: "JavaScript", category: "Frontend Development" },
      { name: "React.js", category: "Frontend Development" },
      { name: "WordPress", category: "CMS & Development" },
      { name: "Gutenberg", category: "CMS & Development" },
      { name: "Python", category: "Programming" },
      { name: "Django", category: "Backend Development" },
      { name: "Firebase", category: "Backend & Database" },
      { name: "Generative AI", category: "AI & Tools" },
      { name: "Prompt Engineering", category: "AI & Tools" },
      { name: "Canva & Photoshop", category: "Design Tools" },
    ].map((skill, index) => (
      <motion.div
        className="skill-card"
        key={skill.name}
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
      >
        <h3>{skill.name}</h3>
        <p>{skill.category}</p>
      </motion.div>
    ))}
  </div>
</section>

<section className="experience-section" id="experience">
  <div className="section-heading">
    <p>MY PROFESSIONAL JOURNEY</p>
    <h2>Work <span>Experience</span></h2>
  </div>

  <div className="experience-container">
    <div className="experience-card">
      <div className="experience-icon">
        <svg viewBox="0 0 24 24" fill="none">
          <rect x="3" y="7" width="18" height="13" rx="2"
            stroke="currentColor" strokeWidth="1.8"/>
          <path d="M8 7V4H16V7M3 12H21M10 12V14H14V12"
            stroke="currentColor" strokeWidth="1.8"
            strokeLinecap="round"/>
        </svg>
      </div>

      <div className="experience-info">
        <span className="experience-date">Jul 2025 – Oct 2026</span>
        <h3>SaaS Web Builder – Beginner</h3>
        <h4>Adaan Digital Solutions Pvt. Ltd.</h4>
        <p>
          Worked on WordPress website development, Gutenberg
          editing, website migration, responsive layouts and
          website amendments using AI-assisted tools.
        </p>
        <div className="experience-tags">
          <span>WordPress</span>
          <span>Gutenberg</span>
          <span>Website Migration</span>
          <span>AI Tools</span>
        </div>
      </div>
    </div>

    <div className="experience-card">
      <div className="experience-icon">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M4 19L12 4L20 19H4Z"
            stroke="currentColor" strokeWidth="1.8"
            strokeLinejoin="round"/>
          <path d="M9 14H15M12 11V17"
            stroke="currentColor" strokeWidth="1.8"
            strokeLinecap="round"/>
        </svg>
      </div>

      <div className="experience-info">
        <span className="experience-date">Jul 2024 – Jul 2025</span>
        <h3>Python Full Stack Trainee</h3>
        <h4>DUCAT Education, Noida</h4>
        <p>
          Received training in Python full-stack development
          and worked on programming concepts, web development
          and practical projects.
        </p>
        <div className="experience-tags">
          <span>Python</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
      
        </div>
      
      </div>

    </div>

<div className="experience-card">
  <div className="experience-icon">
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2L14.5 8.5L21 11L14.5 13.5L12 20L9.5 13.5L3 11L9.5 8.5L12 2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M19 15L20 18L23 19L20 20L19 23L18 20L15 19L18 18L19 15Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  </div>

  <div className="experience-info">
    <span className="experience-date">Jun 2025 – Aug 2025</span>
    <h3>Generative AI Trainee</h3>
    <h4>DUCAT Education, Noida</h4>
    <p>
      Received practical training in Generative AI, prompt
      engineering and AI-powered application development.
      Explored tools and techniques for building intelligent
      digital solutions.
    </p>
    <div className="experience-tags">
      <span>Generative AI</span>
      <span>Prompt Engineering</span>
      <span>OpenAI</span>
      <span>Python</span>
    </div>
  </div>
</div>  
</div>
</section>


<section className="certificates-section" id="certificates">
  <div className="section-heading">
    <p>MY ACHIEVEMENTS</p>
    <h2>Certifications <span>& Training</span></h2>
  </div>

  <div className="certificates-grid">
    {[
      {
        title: "Python Full Stack Development",
        provider: "DUCAT Education",
        date: "2025",
        category: "Development",
      },
      {
        title: "Generative AI",
        provider: "DUCAT Education",
        date: "2025",
        category: "Artificial Intelligence",
      },
      {
        title: "WordPress Development",
        provider: "Professional Training",
        date: "2025",
        category: "Web Development",
      },
    ].map((certificate, index) => (
      <motion.div
        className="certificate-card"
        key={certificate.title}
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
      >
        <div className="certificate-icon">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M6 3H18V21L12 17L6 21V3Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M9 8H15M9 12H15"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <span className="certificate-category">
          {certificate.category}
        </span>

        <h3>{certificate.title}</h3>
        <p>{certificate.provider}</p>
        <span className="certificate-date">{certificate.date}</span>
      </motion.div>
    ))}
  </div>
</section>

{/* GitHub Contributions Section */}
<section className="github-section" id="github">
  <div className="section-heading">
    <p>MY OPEN SOURCE JOURNEY</p>
    <h2>GitHub <span>Contributions</span></h2>
  </div>

  <div className="github-card">
    <div className="github-card-header">
      <div>
        <h3>My Coding Activity</h3>
        <p>Consistency through code and collaboration.</p>
      </div>

      <a
        href="https://github.com/utkarsh16092002"
        target="_blank"
        rel="noreferrer"
      >
        View GitHub Profile ↗
      </a>
    </div>

    <div className="github-graph">
      <img
        src="https://ghchart.rshah.org/40c463/utkarsh16092002"
        alt="GitHub contribution graph for Utkarsh Singh"
        loading="lazy"
      />
    </div>
  </div>
</section>



    </main>
  );
}

export default Home;
