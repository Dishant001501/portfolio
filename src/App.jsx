
import { useEffect, useState } from "react";
import slowBrewImage from "./assets/image.png";
import portfolioImage from "./assets/Portfolio.png";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">

      {/* ================= NAVBAR ================= */}

      <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>

        <a href="#home" className="logo" onClick={closeMenu}>
          DM<span>.</span>
        </a>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <a href="#contact" className="nav-button">
          Let's Talk
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
        </button>

      </header>


      <main>

        {/* ================= HOME ================= */}

        <section id="home" className="hero section">

          <div className="hero-grid"></div>

          <div className="hero-content">

            <div className="availability">
              <span className="availability-dot"></span>
              Available for opportunities
            </div>

            <p className="hero-small">
              FRONTEND DEVELOPER
            </p>

            <h1>
              Dishant
              <br />
              <span>Mittha.</span>
            </h1>

            <p className="hero-description">
              I build modern, responsive and interactive web experiences
              using React, JavaScript and modern frontend technologies.
            </p>

            <div className="hero-buttons">

              <a href="#projects" className="primary-button">
                View My Work
                <span>↗</span>
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me
              </a>

            </div>

          </div>


          {/* ================= ANIMATED SPIRAL ================= */}

          <div className="hero-spiral" aria-hidden="true">

            <svg viewBox="0 0 500 500">
              <path
                d="M250 250
                   C250 220 280 220 280 250
                   C280 295 220 305 205 260
                   C185 200 235 160 295 180
                   C375 205 390 300 335 365
                   C260 450 120 400 85 290
                   C45 165 125 60 250 55
                   C405 50 485 185 445 330"
              />
            </svg>

          </div>


          {/* ================= DEVELOPER CODE CARD ================= */}

          <div className="hero-developer-card">

            <div className="hero-card-top">

              <span className="window-dots">
                <i></i>
                <i></i>
                <i></i>
              </span>

              <span>developer.js</span>

              <span>01</span>

            </div>


            <div className="hero-code">

              <span className="code-line">
                <b>01</b> <em>const</em> developer = &#123;
              </span>

              <span className="code-line">
                <b>02</b>&nbsp;&nbsp;name: <strong>"Dishant"</strong>,
              </span>

              <span className="code-line">
                <b>03</b>&nbsp;&nbsp;role: <strong>"Frontend Developer"</strong>,
              </span>

              <span className="code-line">
                <b>04</b>&nbsp;&nbsp;focus: <strong>"Web Development"</strong>,
              </span>

              <span className="code-line">
                <b>05</b>&nbsp;&nbsp;stack: [
              </span>

              <span className="code-line">
                <b>06</b>&nbsp;&nbsp;&nbsp;&nbsp;"React",
              </span>

              <span className="code-line">
                <b>07</b>&nbsp;&nbsp;&nbsp;&nbsp;"JavaScript",
              </span>

              <span className="code-line">
                <b>08</b>&nbsp;&nbsp;&nbsp;&nbsp;"CSS"
              </span>

              <span className="code-line">
                <b>09</b>&nbsp;&nbsp;]
              </span>

              <span className="code-line">
                <b>10</b> &#125;;
              </span>

              <span className="code-cursor">
                ▌
              </span>

            </div>


            <div className="hero-tech-row">
              <span>REACT</span>
              <span>JAVASCRIPT</span>
              <span>CSS</span>
              <span>MYSQL</span>
            </div>

          </div>


          <div className="hero-orbit hero-orbit-one"></div>
          <div className="hero-orbit hero-orbit-two"></div>


          <div className="hero-side-text">
            <span>SCROLL</span>
            <div className="scroll-line"></div>
          </div>

          <div className="hero-number">
            01
          </div>

        </section>


        {/* ================= ABOUT ================= */}

        <section id="about" className="section about-section">

          <div className="section-heading">
            <span>01 — ABOUT</span>
            <div></div>
          </div>


          <div className="about-grid">

            <div className="about-title">

              <p className="eyebrow">
                WHO I AM
              </p>

              <h2>
                Building digital
                <br />
                experiences that
                <br />
                <span>stand out.</span>
              </h2>

            </div>


            <div className="about-content">

              <p className="large-text">
                I'm a Computer Science graduate and frontend developer
                passionate about creating clean, interactive and responsive
                websites.
              </p>

              <p>
                I work primarily with HTML, CSS, JavaScript and React.
                I'm continuously improving my skills in modern web
                development and exploring technologies across the MERN
                ecosystem.
              </p>

              <p>
                My goal is to turn ideas into practical digital products
                that look good, feel smooth and provide a great user
                experience.
              </p>


              <div className="stats">

                <div className="stat">
                  <strong>01+</strong>
                  <span>Years Learning</span>
                </div>

                <div className="stat">
                  <strong>05+</strong>
                  <span>Projects</span>
                </div>

                <div className="stat">
                  <strong>10+</strong>
                  <span>Technologies</span>
                </div>

              </div>

            </div>

          </div>

        </section>


        {/* ================= SKILLS ================= */}

        <section id="skills" className="section skills-section">

          <div className="section-heading">
            <span>02 — SKILLS</span>
            <div></div>
          </div>


          <div className="skills-header">

            <div>

              <p className="eyebrow">
                MY TOOLKIT
              </p>

              <h2>
                Technologies I
                <br />
                <span>work with.</span>
              </h2>

            </div>


            <p>
              A growing collection of technologies I use to design,
              develop and deploy modern web applications.
            </p>

          </div>


          {/* ================= SKILLS LIST ================= */}

          <div className="skills-list">

            <Skill
              number="01"
              title="HTML / CSS"
              description="Semantic structure, responsive layouts, animations and modern CSS."
            />

            <Skill
              number="02"
              title="JavaScript"
              description="Modern JavaScript, DOM manipulation, APIs, ES6+ and application logic."
            />

            <Skill
              number="03"
              title="React JS"
              description="Component-based interfaces, state management, routing and reusable UI."
            />

            <Skill
              number="04"
              title="Tailwind CSS"
              description="Rapidly building responsive and modern interfaces with utility-first CSS."
            />

            <Skill
              number="05"
              title="Node / Express"
              description="Backend fundamentals, REST APIs and server-side development."
            />

            <Skill
              number="06"
              title="MongoDB / MySQL"
              description="Database design, CRUD operations and application data management."
            />

          </div>


          {/* ================= TECH MARQUEE ================= */}

          <div className="tech-marquee">

            <div className="marquee-track">

              <span>HTML5</span>
              <span>CSS3</span>
              <span>JAVASCRIPT</span>
              <span>REACT</span>
              <span>TAILWIND</span>
              <span>NODE.JS</span>
              <span>EXPRESS</span>
              <span>MONGODB</span>
              <span>MYSQL</span>
              <span>GIT</span>

              <span>HTML5</span>
              <span>CSS3</span>
              <span>JAVASCRIPT</span>
              <span>REACT</span>
              <span>TAILWIND</span>
              <span>NODE.JS</span>
              <span>EXPRESS</span>
              <span>MONGODB</span>
              <span>MYSQL</span>
              <span>GIT</span>

            </div>

          </div>

        </section>


        {/* ================= PROJECTS ================= */}

        <section id="projects" className="section projects-section">

          <div className="section-heading">
            <span>03 — WORK</span>
            <div></div>
          </div>


          <div className="projects-header">

            <div>

              <p className="eyebrow">
                SELECTED WORK
              </p>

              <h2>
                Things I've
                <br />
                <span>built.</span>
              </h2>

            </div>


            <p>
              A selection of projects that demonstrate my approach to
              frontend development, UI design and full-stack applications.
            </p>

          </div>


          <div className="projects-grid">

            {/* PROJECT 01 - PERSONAL PORTFOLIO */}

            <Project
              number="01"
              title="Personal Portfolio Website"
              description="A modern, responsive developer portfolio showcasing my skills, projects and experience with an interactive user interface."
              technologies="React • CSS • JavaScript • Vercel"
              type="WEB"
              image={portfolioImage}
              liveUrl="https://portfolio-bay-sigma-pgl3am8x4h.vercel.app/"
              githubUrl="https://github.com/Dishant001501/portfolio"
            />


            {/* PROJECT 02 - THE SLOW BREW CAFE */}

            <Project
              number="02"
              title="The Slow Brew Café"
              description="A full-stack café ordering platform with QR-based menu access, dynamic menu management, cart, checkout and an admin dashboard."
              technologies="React • Node.js • Express • MongoDB • Razorpay"
              type="FEATURED"
              image={slowBrewImage}
              liveUrl="https://the-slow-brew.onrender.com/"
              githubUrl="https://github.com/Dishant001501/The-Slow-Brew"
            />


            {/* PROJECT 03 - JOB PORTAL */}

            <Project
              number="03"
              title="Job Portal Management System"
              description="A job portal platform with job seekers, recruiters, job applications and an admin portal."
              technologies="React • PHP • MySQL • REST API"
              type="FULL STACK"
            />

          </div>

        </section>


        {/* ================= CONTACT ================= */}

        <section id="contact" className="section contact-section">

          <div className="section-heading">
            <span>04 — CONTACT</span>
            <div></div>
          </div>


          <div className="contact-main">

            <div className="contact-title">

              <p className="eyebrow">
                HAVE A PROJECT?
              </p>

              <h2>
                Let's build
                <br />
                something
                <br />
                <span>great.</span>
              </h2>

              <p>
                I'm open to frontend development opportunities,
                collaborations and interesting projects.
              </p>

            </div>


            <div className="contact-links">

              <a
                href="mailto:dishantmittha0015@gmail.com"
                className="contact-link"
              >
                <span>Email</span>
                <strong>dishantmittha0015@gmail.com</strong>
                <span>↗</span>
              </a>


              <a
                href="https://www.linkedin.com/feed/"
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                <span>LinkedIn</span>
                <strong>Connect with me</strong>
                <span>↗</span>
              </a>


              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                <span>Instagram</span>
                <strong>ft.dishant_15</strong>
                <span>↗</span>
              </a>


              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                <span>GitHub</span>
                <strong>View my code</strong>
                <span>↗</span>
              </a>

            </div>

          </div>


          <footer>

            <div className="footer-logo">
              DM<span>.</span>
            </div>

            <p>
              Designed & built by Dishant Mittha
            </p>

            <a href="#home">
              Back to top ↑
            </a>

          </footer>

        </section>

      </main>

    </div>
  );
}


/* ================= SKILL COMPONENT ================= */

function Skill({ number, title, description }) {

  return (

    <div className="skill-row">

      <span className="skill-number">
        {number}
      </span>

      <h3>
        {title}
      </h3>

      <p>
        {description}
      </p>

      <span className="skill-arrow">
        ↗
      </span>

    </div>

  );

}


/* ================= PROJECT COMPONENT ================= */

function Project({
  number,
  title,
  description,
  technologies,
  type,
  image,
  liveUrl,
  githubUrl
}) {

  return (

    <article className="project-card">

      <div className="project-top">

        <span>
          {number}
        </span>

        <span>
          {type}
        </span>

      </div>


      <div className="project-image">

        {image ? (

          <img
            src={image}
            alt={`${title} preview`}
            className="project-preview"
          />

        ) : (

          <>
            <div className="project-image-grid"></div>

            <span className="project-icon">
              ↗
            </span>
          </>

        )}

      </div>


      <div className="project-info">

        <h3>
          {title}
        </h3>

        <p>
          {description}
        </p>


        <div className="project-bottom">

          <span>
            {technologies}
          </span>

          {liveUrl && githubUrl ? (

            <div className="project-links">

              <a
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                Live Demo ↗
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                GitHub ↗
              </a>

            </div>

          ) : (

            <button type="button">
              View Project ↗
            </button>

          )}

        </div>

      </div>

    </article>

  );

}


export default App;
