
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>UTKARSH<span>.</span></h2>
          <p>Building digital experiences with creativity and code.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-social">
          <h3>Connect With Me</h3>
          <a href="https://github.com/utkarsh16092002" target="_blank" rel="noreferrer">
            <FaGithub /> GitHub
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            <FaLinkedin /> LinkedIn
          </a>
          <a href="mailto:utkarsh617@gmail.com">
            <FaEnvelope /> Email
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Utkarsh Singh. All Rights Reserved.</p>
        <p>Designed & Developed by Utkarsh Singh</p>
      </div>
    </footer>
  );
}

export default Footer;
