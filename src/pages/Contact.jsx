
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  const sendEmail = async (e) => {
    e.preventDefault();

    setSending(true);
    setStatus("");

    try {
      await emailjs.sendForm(
        "service_g1ocgms",
        "template_pt43erg",
        formRef.current,
        {
          publicKey: "5Dy1cP5LYSsRktL6O",
        }
      );

      setStatus("success");
      formRef.current.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="contact-page">

      {/* Contact Heading */}
      <section className="contact-hero">
        <p>LET'S CONNECT</p>

        <h1>
          Get In <span>Touch</span>
        </h1>

        <p>
          Have a project or opportunity in mind?
          I'd love to hear from you.
        </p>
      </section>

      {/* Contact Content */}
      <section className="contact-container">

        {/* Contact Information */}
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2>Let's Talk</h2>

          <p className="contact-description">
            I'm open to discussing web development projects,
            job opportunities and collaborations.
            Feel free to contact me.
          </p>

          {/* Email */}
          <div className="contact-detail">
            <FaEnvelope />
            <div>
              <h3>Email</h3>
              <a href="mailto:utkarsh617@gmail.com">
                utkarsh617@gmail.com
              </a>
            </div>
          </div>

          {/* Phone */}
          <div className="contact-detail">
            <FaPhone />
            <div>
              <h3>Phone</h3>
              <a href="tel:+916396580815">
                +91 63965 80815
              </a>
            </div>
          </div>

          {/* Location */}
          <div className="contact-detail">
            <FaMapMarkerAlt />
            <div>
              <h3>Location</h3>
              <p>India</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="contact-socials">
            <a
              href="https://github.com/utkarsh16092002"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          className="contact-form-wrapper"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2>Send Me a Message</h2>

          <form
            ref={formRef}
            className="contact-form"
            onSubmit={sendEmail}
          >

            <div className="form-group">
              <label htmlFor="contact-name">
                Your Name
              </label>

              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">
                Email Address
              </label>

              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">
                Subject
              </label>

              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Enter message subject"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">
                Your Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Write your message..."
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="contact-submit"
              disabled={sending}
            >
              {sending ? "Sending..." : "Send Message"}
            </button>

            {/* Success / Error Message */}
            {status === "success" && (
              <p style={{ color: "#4ade80", marginTop: "12px" }}>
                Message sent successfully! Thank you for contacting me.
              </p>
            )}

            {status === "error" && (
              <p style={{ color: "#f87171", marginTop: "12px" }}>
                Unable to send your message. Please try again.
              </p>
            )}

          </form>
        </motion.div>

      </section>
    </main>
  );
}

export default Contact;
