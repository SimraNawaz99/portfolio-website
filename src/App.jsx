import "./App.css";

function App() {
  return (
    <div className="portfolio">
      <header className="hero">
        <nav className="navbar">
          <h2 className="logo">Simra Nawaz</h2>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="hero-content">
          <p className="tagline">Software Engineering Student</p>
          <h1>Hi, I'm Simra Nawaz</h1>
          <p>
            Motivated Software Engineering student with hands-on experience in
            web development, programming, networking, and UI/UX design.
            Passionate about building efficient and user-friendly digital
            solutions.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn primary">View Projects</a>
            <a href="#contact" className="btn secondary">Contact Me</a>
          </div>
        </div>
      </header>

      <main>
        <section id="about" className="section">
          <h2>About Me</h2>
          <p>
            I am currently pursuing a Bachelor of Software Engineering at
            SZABIST, Karachi. I have skills in Java, C++, HTML, CSS,
            JavaScript, Tailwind CSS, MERN Stack development, networking, and
            UI/UX design using Figma. I enjoy learning modern technologies and
            applying them to create practical software solutions.
          </p>
        </section>

        <section className="section">
          <h2>Education</h2>
          <div className="cards">
            <div className="card">
              <h3>Bachelor of Software Engineering</h3>
              <p>SZABIST, Karachi</p>
              <span>2023 - 2027 | Currently Pursuing</span>
            </div>

            <div className="card">
              <h3>Intermediate in Engineering</h3>
              <p>Gulshan College</p>
              <span>2020 - 2022</span>
            </div>

            <div className="card">
              <h3>Matriculation in Computer</h3>
              <p>Karachi Public School</p>
              <span>2018 - 2020</span>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <h2>Skills</h2>
          <div className="skills">
            <span>Java</span>
            <span>C++</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React.js</span>
            <span>Tailwind CSS</span>
            <span>MERN Stack</span>
            <span>Networking</span>
            <span>Firebase</span>
            <span>SQL</span>
            <span>Figma</span>
          </div>
        </section>

        <section id="experience" className="section">
          <h2>Experience</h2>
          <div className="card experience-card">
            <h3>Frontend Development Intern</h3>
            <p className="company">Developer Hub Corporation</p>
            <p>
              Worked as a frontend development intern and created an
              e-commerce website using React.js. Focused on building responsive
              user interfaces, reusable components, and a smooth user
              experience.
            </p>
          </div>
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <div className="project-grid">
            <div className="project-card">
              <h3>E-Commerce Website</h3>
              <p>
                Developed during internship at Developer Hub Corporation using
                React.js. The project included product display, responsive
                layout, and frontend user interface design.
              </p>
              <span>React.js | CSS | Frontend Development</span>
            </div>

            <div className="project-card">
              <h3>Weather API App</h3>
              <p>
                Built a weather application using frontend technologies and
                Firebase for backend support.
              </p>
              <span>HTML | CSS | JavaScript | Firebase</span>
            </div>

            <div className="project-card">
              <h3>Vendor-Link UI/UX Design</h3>
              <p>
                Designed a vendor-link application interface using Figma with a
                focus on usability and clean design.
              </p>
              <span>Figma | UI/UX Design</span>
            </div>

            <div className="project-card">
              <h3>Kitchen Inventory System</h3>
              <p>
                Created a Java-based inventory system using object-oriented
                programming concepts.
              </p>
              <span>Java | OOP</span>
            </div>

            <div className="project-card">
              <h3>Library Management System Database</h3>
              <p>
                Worked on database design and SQL queries for an LMS project.
              </p>
              <span>SQL Workbench | Database</span>
            </div>

            <div className="project-card">
              <h3>Library Management System</h3>
              <p>
                Developed a library management system with frontend design and
                CRUD functionality.
              </p>
              <span>HTML | CSS | C# | CRUD</span>
            </div>

            <div className="project-card">
              <h3>Office Network Design</h3>
              <p>
                Designed and simulated an office network using Cisco Packet
                Tracer.
              </p>
              <span>Cisco Packet Tracer | Networking</span>
            </div>
          </div>
        </section>

        <section className="section">
          <h2>Certifications</h2>
          <div className="certifications">
            <p>Speed Coding</p>
            <p>UI/UX Design - Figma</p>
            <p>Google Prompting Essential</p>
            <p>Foundations of Cybersecurity</p>
            <p>MERN Stack Development</p>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <h2>Contact Me</h2>
          <p>
            Feel free to contact me for internships, collaborations, or frontend
            development opportunities.
          </p>

          <div className="contact-info">
            <p><strong>Phone:</strong> +92 3043328674</p>
            <p><strong>Email:</strong> simranawaz27@gmail.com</p>
            <p><strong>GitHub:</strong> @SimraNawaz99</p>
            <p><strong>LinkedIn:</strong> Simra Nawaz</p>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Simra Nawaz. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;