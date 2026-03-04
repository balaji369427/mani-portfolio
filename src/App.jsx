import React from "react";
import Navbar from "./components/Navbar";
import { useForm } from "react-hook-form";
import { Element } from "react-scroll";

function App() {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    console.log("Portfolio Lead:", data);
    alert("Message sent! Mani will be in touch shortly.");
    reset();
  };

  return (
    <div
      style={{
        fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        color: "#333",
        backgroundColor: "#fff",
      }}
    >
      <Navbar />

      {/* Hero / About Section */}
      <Element name="about">
        <section style={sectionStyle({ bg: "#f8f9fa", height: "100vh" })}>
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <h1
              style={{
                fontSize: "4rem",
                marginBottom: "10px",
                color: "#2c3e50",
              }}
            >
              Mani
            </h1>
            <h3
              style={{
                color: "#007bff",
                fontWeight: "400",
                fontSize: "1.5rem",
                marginBottom: "25px",
              }}
            >
              Full-Stack Developer | Oracle SQL & Java Specialist
            </h3>
            <p style={{ fontSize: "1.2rem", lineHeight: "1.8", color: "#555" }}>
              I am a Full-Stack Developer with a robust foundation in **Oracle
              SQL** and **Java**, transitioning my expertise into building
              dynamic, high-performance web applications using **React.js**. My
              background in managing complex data structures and backend logic
              allows me to approach front-end development with a unique
              perspective on data efficiency and system architecture.
            </p>
            <div style={{ marginTop: "40px" }}>
              <button
                onClick={() =>
                  window.scrollTo({ top: 800, behavior: "smooth" })
                }
                style={primaryBtnStyle}
              >
                View My Work
              </button>
              <button
                onClick={() =>
                  window.scrollTo({ top: 5000, behavior: "smooth" })
                }
                style={secondaryBtnStyle}
              >
                Let's Talk
              </button>
            </div>
          </div>
        </section>
      </Element>

      {/* Projects Section */}
      <Element name="projects">
        <section style={sectionStyle({ bg: "#fff" })}>
          <h2 style={headingStyle}>Featured Projects</h2>
          <div style={gridStyle}>
            <ProjectCard
              title="Recipe Book"
              desc="A CRUD application built with React focusing on array state management."
              link="#"
            />
            <ProjectCard
              title="Movie Explorer"
              desc="Real-time movie search utilizing external APIs and asynchronous data fetching."
              link="#"
            />
            <ProjectCard
              title="E-commerce Cart"
              desc="A complex state management system using Context API and useReducer hooks."
              link="#"
            />
          </div>
        </section>
      </Element>

      {/* Skills Section */}
      <Element name="skills">
        <section style={sectionStyle({ bg: "#2c3e50", color: "#fff" })}>
          <h2 style={{ ...headingStyle, color: "#fff" }}>Technical Toolbox</h2>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "15px",
              flexWrap: "wrap",
              maxWidth: "800px",
            }}
          >
            {[
              "React.js",
              "JavaScript (ES6+)",
              "Oracle SQL",
              "Java",
              "JSP & Servlets",
              "Bootstrap",
              "HTML5 & CSS3",
              "Git",
              "Postman",
            ].map((skill) => (
              <span key={skill} style={skillBadgeStyle}>
                {skill}
              </span>
            ))}
          </div>
        </section>
      </Element>

      {/* Resume Section */}
      <Element name="resume">
        <section style={sectionStyle({ bg: "#fff" })}>
          <h2 style={headingStyle}>Resume</h2>
          <p style={{ marginBottom: "20px" }}>
            Interested in the full breakdown of my technical experience?
          </p>
          <a
            href="/mani-resume-placeholder.pdf"
            download
            style={primaryBtnStyle}
          >
            Download CV (Placeholder)
          </a>
        </section>
      </Element>

      {/* Contact Section */}
      <Element name="contact">
        <section style={sectionStyle({ bg: "#f8f9fa" })}>
          <h2 style={headingStyle}>Contact Me</h2>
          <form onSubmit={handleSubmit(onSubmit)} style={formStyle}>
            <input
              {...register("name")}
              placeholder="Name"
              style={inputStyle}
              required
            />
            <input
              {...register("email")}
              type="email"
              placeholder="Email"
              style={inputStyle}
              required
            />
            <textarea
              {...register("message")}
              placeholder="Tell me about your project..."
              style={{ ...inputStyle, height: "150px" }}
              required
            />
            <button type="submit" style={submitButtonStyle}>
              Send Message
            </button>
          </form>
        </section>
      </Element>

      <footer style={footerStyle}>
        <div style={{ marginBottom: "15px" }}>
          <a href="https://github.com" style={socialLinkStyle}>
            GitHub
          </a>
          <a href="https://linkedin.com" style={socialLinkStyle}>
            LinkedIn
          </a>
        </div>
        <p>© 2026 Mani | Built with React.js</p>
      </footer>
    </div>
  );
}

// --- Helper Components & Styling ---

const ProjectCard = ({ title, desc, link }) => (
  <div style={cardStyle}>
    <h3 style={{ color: "#007bff", marginBottom: "10px" }}>{title}</h3>
    <p style={{ fontSize: "0.95rem", color: "#666", marginBottom: "15px" }}>
      {desc}
    </p>
    <a
      href={link}
      style={{ color: "#0056b3", textDecoration: "none", fontWeight: "bold" }}
    >
      View Code →
    </a>
  </div>
);

const sectionStyle = ({ bg, height }) => ({
  padding: "100px 20px",
  backgroundColor: bg,
  minHeight: height || "auto",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
});

const headingStyle = {
  fontSize: "2.5rem",
  marginBottom: "50px",
  color: "#2c3e50",
};
const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
  gap: "30px",
  width: "100%",
  maxWidth: "1100px",
};
const cardStyle = {
  padding: "40px",
  border: "1px solid #eee",
  borderRadius: "15px",
  background: "#fff",
  boxShadow: "0 10px 20px rgba(0,0,0,0.05)",
  textAlign: "left",
};
const skillBadgeStyle = {
  border: "1px solid #fff",
  padding: "10px 25px",
  borderRadius: "30px",
  fontSize: "1rem",
  transition: "0.3s",
  color: "#ffffff",
}; // This ensures the text is white and visible };
const formStyle = {
  width: "100%",
  maxWidth: "550px",
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};
const inputStyle = {
  padding: "15px",
  borderRadius: "8px",
  border: "1px solid #ddd",
  fontSize: "1rem",
  outline: "none",
};

const primaryBtnStyle = {
  padding: "15px 35px",
  backgroundColor: "#007bff",
  color: "white",
  borderRadius: "5px",
  textDecoration: "none",
  marginRight: "15px",
  cursor: "pointer",
  fontWeight: "bold",
  border: "none",
  display: "inline-block",
};

const secondaryBtnStyle = {
  padding: "15px 35px",
  backgroundColor: "transparent",
  color: "#007bff",
  border: "2px solid #007bff",
  borderRadius: "5px",
  textDecoration: "none",
  cursor: "pointer",
  fontWeight: "bold",
  display: "inline-block",
};

const submitButtonStyle = {
  ...primaryBtnStyle,
  width: "100%",
  marginTop: "10px",
};
const footerStyle = {
  padding: "60px",
  background: "#1a1a1a",
  color: "#999",
  textAlign: "center",
};
const socialLinkStyle = {
  color: "#fff",
  textDecoration: "none",
  margin: "0 15px",
  fontSize: "1.1rem",
};

export default App;
