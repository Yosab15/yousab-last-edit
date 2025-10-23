import myPhoto from './img/my photo.jpg';
import './App.css';
import { useEffect, useState } from 'react';
import Particles from 'react-particles';
import { loadSlim } from 'tsparticles-slim';

function Badge({ name, icon }) {
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 3);
  return (
    <li className="badge">
      {icon ? (
        <img className="icon" src={icon} alt={`${name} icon`} onError={(e) => { e.currentTarget.replaceWith(Object.assign(document.createElement('span'), { className: 'i', textContent: initials })); }} />
      ) : (
        <span className="i">{initials}</span>
      )}
      {name}
    </li>
  );
}

function Panel({ title, items, className }) {
  return (
    <div className={`panel ${className || ''}`}>
      <h3>{title}</h3>
      <ul className="badges">
        {items.map((it) => (
          <Badge key={it.name} name={it.name} icon={it.icon} />
        ))}
      </ul>
    </div>
  );
}

function App() {
  const fallbackPortrait = (e) => {
    e.currentTarget.src = '/placeholder-profile.svg';
  };
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const roles = ['Software Developer', 'Web Developer', 'Front End Developer'];
    const current = roles[wordIndex % roles.length];
    const delta = isDeleting ? 50 : 90; // typing speed
    const pauseAtEnd = 1000;

    const tick = () => {
      const nextText = isDeleting
        ? current.substring(0, text.length - 1)
        : current.substring(0, text.length + 1);
      setText(nextText);

      if (!isDeleting && nextText === current) {
        setTimeout(() => setIsDeleting(true), pauseAtEnd);
      } else if (isDeleting && nextText === '') {
        setIsDeleting(false);
        setWordIndex((i) => (i + 1) % roles.length);
      }
    };

    const t = setTimeout(tick, delta);
    return () => clearTimeout(t);
  }, [text, isDeleting, wordIndex]);
  const particlesInit = async (main) => {
    await loadSlim(main);
  };

  const particlesOptions = {
    "particles": {
      "number": {
        "value": 6,
        "density": {
          "enable": false,
          "value_area": 50
        }
      },
      "color": {
        "value": "#ffffff"
      },
      "shape": {
        "type": "circle",
        "stroke": {
          "width": 0,
          "color": "#000000"
        },
        "polygon": {
          "nb_sides": 4
        },
        "image": {
          "src": "img/github.svg",
          "width": 100,
          "height": 100
        }
      },
      "opacity": {
        "value": 0.152,
        "random": true,
        "anim": {
          "enable": false,
          "speed": 0,
          "opacity_min": 0,
          "sync": false
        }
      },
      "size": {
        "value": 3,
        "random": true,
        "anim": {
          "enable": false,
          "speed": 40,
          "size_min": 0.1,
          "sync": false
        }
      },
      "line_linked": {
        "enable": false,
        "distance": 0,
        "color": "#000000",
        "opacity": 0,
        "width": 0
      },
      "move": {
        "enable": true,
        "speed": 6,
        "direction": "none",
        "random": true,
        "straight": false,
        "out_mode": "out",
        "bounce": false,
        "attract": {
          "enable": false,
          "rotateX": 600,
          "rotateY": 1200
        }
      }
    },
    "interactivity": {
      "detect_on": "canvas",
      "events": {
        "onhover": {
          "enable": false,
          "mode": "grab"
        },
        "onclick": {
          "enable": false,
          "mode": "push"
        },
        "resize": true
      },
      "modes": {
        "grab": {
          "distance": 0,
          "line_linked": {
            "opacity": 0
          }
        },
        "bubble": {
          "distance": 0,
          "size": 0,
          "duration": 0,
          "opacity": 0,
          "speed": 3
        },
        "repulse": {
          "distance": 0,
          "duration": 0.4
        },
        "push": {
          "particles_nb": 4
        },
        "remove": {
          "particles_nb": 2
        }
      }
    },
    "retina_detect": false
  };
  useEffect(() => {
  // Scroll to top on page load
  window.scrollTo(0, 0);
}, []);

  return (
    <div className="App dark ">
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={particlesOptions}
      />
      <nav className="nav ">
        <div className="brand">yousab mina</div>
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#education">Education</a></li>
        </ul>
      </nav>

      <header className="hero section" id="home">
        <div className="hero-grid">
          <div className="hero-left">
            <p className="greet">Hi, I am</p>
            <h1 className="display">yousab mina</h1>
            <p className="iam">
              I am a <span className="accent typing">{text}</span>
              <span className="caret" aria-hidden="true">|</span>
            </p>
            <p className="lead">Hello! I'm yousab mina, a Full Stack Web Developer passionate about building scalable and high-performance applications.</p>
            <div className="cta">
              <a className="btn primary " href="#projects">View Projects</a>
              <a className="btn" href="#contact">Contact</a>
            </div>
          </div>
          <div className="hero-right">
            <div className="portrait-wrap">
              <img src={myPhoto} onError={fallbackPortrait} alt="yousab mina portrait" className="portrait" />
            </div>
          </div>
        </div>
      </header>

      <main>
        <section id="about" className="section">
          <div className="card">
            <h2>About</h2>
            <p>
              I design and build web apps end-to-end. I care about clean architecture, tests, and delightful UX.
              My toolkit includes React, TypeScript, .NET, and modern CI/CD.
            </p>
          </div>
        </section>

        <section id="skills" className="section">
          <h2>Skills</h2>
          <p className="skills-intro">Here are some of my skills on which I have been working on.</p>
          <div className="skills-panels">
            <Panel title="Frontend" items={[
              { name: 'HTML', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
              { name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
              { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
              { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
              { name: 'Next Js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
              { name: 'React Js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
              { name: 'Redux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg' },
              { name: 'Vite', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg' },
              { name: 'Yarn', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/yarn/yarn-original.svg' },
              { name: 'TailwindCss', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
              { name: 'Bootstrap', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
              { name: 'Material UI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg' },
              { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
              { name: 'Sass', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg' },
              { name: 'Three Js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg' },
            ]} />

            <Panel title="Backend" items={[
              { name: '.NET Core', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg' },
              { name: 'Express Js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
              { name: '.NET Framework', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg' },
              { name: 'Graph Ql', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg' },
              { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
              { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
              { name: 'Redis', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg' },
              { name: 'Prisma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg' },
              { name: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
              { name: 'Socket.io', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg' },
            ]} />

            <Panel className="others" title="Others" items={[
              { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
              { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
              { name: 'Vercel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg' },
              { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
              { name: 'Postman', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg' },
              { name: 'Swagger', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swagger/swagger-original.svg' },
              { name: 'Jira', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg' },
            ]} />
          </div>
        </section>

        <section id="experience" className="section">
          <h2>Experience</h2>
          <p className="skills-intro">My work experience as a software engineer across companies and projects.</p>
          <div className="exp-timeline">
            <div className="exp-line" aria-hidden="true" />

            <div className="exp-item left">
              <div className="exp-node">
                <span className="exp-time">Summer 2023</span>
              </div>
              <article className="exp-card">
                <header className="exp-head">
                  <div className="exp-logo" aria-hidden="true">
                    <img src="https://play-lh.googleusercontent.com/A8QA3E5aal_UI2NCR6YhgiBJRK5VVLKZPo8BYWTiyxhhqGftY6jc9dn3jaFA-DPAFw" alt="MUST University logo" onError={(e)=>{ e.currentTarget.style.display='none'; const f=e.currentTarget.nextSibling; if(f) f.style.display='grid'; }} />
                    <span className="fallback">AI</span>
                  </div>
                  <div>
                    <h3>Artificial Intelligence Technology Center Intern</h3>
                    <p className="muted">College of Information Technology, MUST University</p>
                  </div>
                </header>
                <p>
                  Internship focused on AI and machine learning fundamentals, applied research, and practical
                  team collaboration on AI‑driven applications and tools.
                </p>
                <ul className="exp-list">
                  <li>Gained foundational knowledge in artificial intelligence and machine learning.</li>
                  <li>Assisted in developing AI‑driven applications and tools.</li>
                  <li>Conducted research on AI technologies and their applications.</li>
                  <li>Collaborated with a team to apply AI techniques in practical scenarios.</li>
                  <li>Attended workshops and seminars on the latest AI trends.</li>
                </ul>
              </article>
            </div>

            <div className="exp-item right">
              <div className="exp-node">
                <span className="exp-time">Oct 2023</span>
              </div>
              <article className="exp-card">
                <header className="exp-head">
                  <div className="exp-logo" aria-hidden="true">
                    <img src="https://yt3.ggpht.com/a/AGF-l7-N2XuGIlOg9OroRKS9MtqvJ4hmwZf_xzmtsw=s900-c-k-c0xffffffff-no-rj-mo" alt="Route Academy logo" onError={(e)=>{ e.currentTarget.style.display='none'; const f=e.currentTarget.nextSibling; if(f) f.style.display='grid'; }} />
                    <span className="fallback">Rt</span>
                  </div>
                  <div>
                    <h3>Front‑End Development Intern</h3>
                    <p className="muted">Route IT Training Center</p>
                  </div>
                </header>
                <p>
                  Practical training focused on modern frontend fundamentals and workflows.
                </p>
                <ul className="exp-list">
                  <li>Built responsive UIs with HTML, CSS, and JavaScript.</li>
                  <li>Practiced component‑based development with React basics.</li>
                  <li>Applied Git/GitHub for version control and collaboration.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <p className="skills-intro">Here are some of my recent projects that showcase my skills and experience.</p>
          <div className="projects-grid">
            {/* Project 1 - E-commerce */}
            <div className="project-card">
              <div className="project-image">
                <img src={require("./img/Screenshot 2025-10-23 161551.png")} alt="E-commerce" />
              </div>
              <div className="project-content">
                <h3>E-commerce</h3>
                <p>Full-featured online store with product catalog, shopping cart, and secure checkout.</p>
                <div className="project-tech">
                  <span>React</span>
                  <span>API</span>
                  <span>token</span>
                  <span>Redux</span>
                  <span>Bootstrap</span>
                </div>
                <div className="project-links">
                  <a href="https://github.com/Yosab15/fresh-cart-final.git" className="btn">View Code</a>
                </div>
              </div>
            </div>

            {/* Project 2 - Weather API */}
            <div className="project-card">
              <div className="project-image">
                <img src={require("./img/Screenshot 2025-10-23 163417.png")} alt="Weather API" />
              </div>
              <div className="project-content">
                <h3>Weather API</h3>
                <p>Real-time weather information with 5-day forecast and location-based data.</p>
                <div className="project-tech">
                  <span>JavaScript</span>
                  <span>API</span>
                  <span>HTML</span>
                  <span>CSS</span>
                  <span>Bootstrap</span>
                </div>
                <div className="project-links">
                  <a href="https://github.com/Yosab15/weather-api.git" className="btn">View Code</a>
                </div>
              </div>
            </div>

            {/* Project 3 - Bakery */}
            <div className="project-card">
              <div className="project-image">
                <img src={require("./img/Screenshot 2025-10-23 163544.png")} alt="Bakery" />
              </div>
              <div className="project-content">
                <h3>Bakery</h3>
                <p>Online bakery shop with product showcase and order management system.</p>
                <div className="project-tech">
                  <span>HTML</span>
                  <span>javascript</span>
                  <span>CSS</span>
                  <span>Bootstrap</span>
                </div>
                <div className="project-links">
                  <a href="https://github.com/Yosab15/Bakery.git" className="btn">View Code</a>
                </div>
              </div>
            </div>

            {/* Project 4 - Portfolio */}
            <div className="project-card">
              <div className="project-image">
                <img src={require("./img/Screenshot 2025-10-23 163125.png")} alt="Portfolio" />
              </div>
              <div className="project-content">
                <h3>Portfolio</h3>
                <p>Personal portfolio website showcasing projects, skills, and experience.</p>
                <div className="project-tech">
                  <span>HTML</span>
                  <span>CSS</span>
                  <span>JavaScript</span>
                  <span>Bootstrap</span>
                </div>
                <div className="project-links">
                  <a href="https://github.com/Yosab15/Portfolio.git" className="btn">View Code</a>
                </div>
              </div>
            </div>

            {/* Project 5 - Mealify */}
            <div className="project-card">
              <div className="project-image">
                <img src={require("./img/Screenshot 2025-10-23 163234.png")} alt="Mealify" />
              </div>
              <div className="project-content">
                <h3>Mealify</h3>
                <p>Recipe and meal planning application with search and filtering options.</p>
                <div className="project-tech">
                  <span>HTML</span>
                  <span>JavaScript</span>
                  <span>Bootstrap</span>
                  <span>CSS</span>
                </div>
                <div className="project-links">
                  <a href="https://github.com/Yosab15/Mealify.git" className="btn">View Code</a>
                </div>
              </div>
            </div>

            {/* Project 6 - Yummy */}
            <div className="project-card">
              <div className="project-image">
                <img src={require("./img/Screenshot 2025-10-23 164111.png")} alt="Yummy" />
              </div>
              <div className="project-content">
                <h3>Yummy</h3>
                <p>Food delivery and restaurant discovery platform with reviews and ratings.</p>
                <div className="project-tech">
                  <span>HTML</span>
                  <span>JavaScript</span>
                  <span>css</span>
                  <span>Bootstrap</span>
                  <span>API</span>
                </div>
                <div className="project-links">
                  <a href="https://github.com/Yosab15/yummy.git" className="btn">View Code</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="education" className="section">
          <h2>Education</h2>
          <div className="edu-container">
            <div className="edu-card">
              <div className="edu-circle">
                <img src="https://play-lh.googleusercontent.com/A8QA3E5aal_UI2NCR6YhgiBJRK5VVLKZPo8BYWTiyxhhqGftY6jc9dn3jaFA-DPAFw" alt="MUST University logo" />
              </div>
              <ul className="list">
                <li><strong>misr university for science and technology</strong><br /><span style={{fontWeight: 'normal', opacity: 0.8, textAlign: 'left'}}>Computer Science</span></li>
                <li><span style={{fontWeight: 'normal', opacity: 0.8, textAlign: 'left'}}>oct 2020 - jul 2024</span></li>
                <li><span style={{fontWeight: 'normal', opacity: 0.8, textAlign: 'left'}}>gpa: 3.59</span></li>
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="contact-form-container">
            <div className="contact-form-header">
              <h2>Email Me 🚀</h2>
            </div>
            <form className="contact-form">
              <input
                required
                placeholder="Your Email"
                name="from_email"
                className="form-input"
                type="email"
              />
              <input
                required
                placeholder="Your Name"
                name="from_name"
                className="form-input"
                type="text"
              />
              <input
                required
                placeholder="Subject"
                name="subject"
                className="form-input"
                type="text"
              />
              <textarea
                required
                placeholder="Message"
                name="message"
                rows="4"
                className="form-textarea"
              ></textarea>
              <input
                type="submit"
                className="form-submit"
                value="Send"
              />
            </form>

            <div className="contact-info-cards">
              <div className="info-card">
                <div className="info-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-4"/>
                    <rect x="9" y="7" width="6" height="4"/>
                  </svg>
                </div>
                <div className="info-content">
                  <h4>Phone</h4>
                  <a href="tel:+201205705588">+20 1205705588</a>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div className="info-content">
                  <h4>Email</h4>
                  <a href="mailto:yousabmena2002@gmail.com">yousabmena2002@gmail.com</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Yousab Mina</h3>
            </div>


           

            <div className="footer-section">
              <div className="footer-social">
                <a href="https://github.com/Yosab15" target="_blank" rel="noreferrer" className="social-link">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
                    <path d="M9 18c-4.51 2-5-2-7-2"/>
                  </svg>
                </a>
                <a href="https://www.linkedin.com/in/yosab-mena-7783a8237/" target="_blank" rel="noreferrer" className="social-link">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                    <rect x="2" y="9" width="4" height="12"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                </a>
              </div>
              <h4>Follow Me</h4>
              
            </div>
          </div>

          <div className="footer-bottom">
            <small>© {new Date().getFullYear()} yousab mina. All rights reserved.</small>
            <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="18,15 12,9 6,15"/>
              </svg>
              Back to Top
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
  
}

export default App;
