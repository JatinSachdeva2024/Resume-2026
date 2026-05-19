export default function Resume() {
  return (
    <main className="resume" id="resume">
      <div className="resume-inner">
        <header className="header">
          <div className="header-left">
            <h1 className="name">
              <span className="name-first">JATIN</span>
              <span className="name-last">SACHDEVA</span>
            </h1>
            <p className="title">SOFTWARE DEVELOPER</p>
          </div>
          <div className="header-right">
            <ul className="contact-list">
              <li>
                <span className="icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </span>
                <span>+1 (437) 603-3483</span>
              </li>
              <li>
                <span className="icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <path d="M22 6l-10 7L2 6" />
                  </svg>
                </span>
                <span>sachdevajatin45@gmail.com</span>
              </li>
              <li>
                <span className="icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                    <path d="M9 22V12h6v10" />
                  </svg>
                </span>
                <span>Toronto, Canada</span>
              </li>
            </ul>
          </div>
        </header>

        <div className="columns">
          <div className="col-main">
            <section className="summary">
              <p>
                Software developer with a Bachelor&apos;s degree in Computer Science and a Post
                Graduate Diploma in Software Development. Skilled in designing, developing, and
                deploying scalable web applications using modern frameworks and full-stack
                technologies. Strong foundation in data structures, algorithms, object-oriented
                programming, RESTful APIs, and relational databases. Experienced collaborating in
                agile teams to deliver clean, maintainable code with emphasis on performance,
                testing, and user experience.
              </p>
            </section>

            <section className="block">
              <h2 className="section-title">
                <span>PROJECTS</span>
                <span className="section-line">
                  <span className="plus">+</span>
                </span>
              </h2>
              <article className="entry">
                <h3>SpendTrack</h3>
                <p className="org">
                  <a href="https://spend-track-eight.vercel.app/" target="_blank" rel="noopener noreferrer">
                    spend-track-eight.vercel.app
                  </a>
                </p>
                <p className="project-desc">
                  Full-stack expense tracking web app with user authentication to log, categorize,
                  and monitor personal spending.
                </p>
              </article>
              <article className="entry">
                <h3>LazyFit</h3>
                <p className="org">
                  <a href="https://lazy-fit-beige.vercel.app/" target="_blank" rel="noopener noreferrer">
                    lazy-fit-beige.vercel.app
                  </a>
                </p>
                <p className="project-desc">
                  Fitness web application that lets users sign in, save workouts, and track training
                  progress over time.
                </p>
              </article>
              <article className="entry">
                <h3>MERN Tutorial</h3>
                <p className="org">
                  <a href="https://mern-full-stack-e4v6.vercel.app/" target="_blank" rel="noopener noreferrer">
                    mern-full-stack-e4v6.vercel.app
                  </a>
                </p>
                <p className="project-desc">
                  Full-stack MERN learning platform with user authentication for guided lessons on
                  MongoDB, Express.js, React, and Node.js.
                </p>
              </article>
              <article className="entry">
                <h3>Personal Portfolio</h3>
                <p className="org">
                  <a href="https://jatin-sa-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer">
                    jatin-sa-portfolio.vercel.app
                  </a>
                </p>
                <p className="project-desc">
                  Interactive developer portfolio showcasing full-stack projects built with React,
                  Node.js, PostgreSQL, and cloud technologies.
                </p>
              </article>
            </section>

            <section className="block">
              <h2 className="section-title">
                <span>EDUCATION</span>
                <span className="section-line">
                  <span className="plus">+</span>
                </span>
              </h2>
              <article className="entry">
                <div className="entry-head">
                  <h3>Post Graduate Diploma in Software Development</h3>
                  <span className="dates">2024 — 2025</span>
                </div>
                <p className="org">Loyalist College</p>
              </article>
              <article className="entry">
                <div className="entry-head">
                  <h3>Bachelor of Computer Science</h3>
                  <span className="dates">2019 — 2023</span>
                </div>
                <p className="org">Galgotias University</p>
              </article>
            </section>
          </div>

          <aside className="col-side">
            <section className="block side-block">
              <h2 className="section-title side">
                <span>SKILLS</span>
                <span className="section-line" />
              </h2>
              <p className="skills-label">Technical</p>
              <ul className="simple-list">
                <li>JavaScript / TypeScript</li>
                <li>React.js &amp; Next.js</li>
                <li>Node.js &amp; Express.js</li>
                <li>MongoDB</li>
                <li>PostgreSQL</li>
                <li>RESTful APIs</li>
                <li>User Authentication (JWT)</li>
                <li>HTML5 / CSS3</li>
                <li>Git &amp; GitHub</li>
                <li>Vercel &amp; Cloud Deployment</li>
                <li>React Native</li>
                <li>AWS</li>
              </ul>
              <p className="skills-label">Soft Skills</p>
              <ul className="simple-list">
                <li>Problem Solving</li>
                <li>Team Collaboration</li>
                <li>Communication</li>
                <li>Time Management</li>
                <li>Adaptability</li>
                <li>Attention to Detail</li>
              </ul>
            </section>

            <section className="block side-block portfolio-block">
              <h2 className="section-title side">
                <span>PORTFOLIO</span>
                <span className="section-line" />
              </h2>
              <div className="portfolio-links">
                <div className="portfolio-item">
                  <p className="portfolio-link">
                    <a href="https://jatin-sa-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer">
                      jatin-sa-portfolio.vercel.app
                    </a>
                  </p>
                  <p className="portfolio-desc">
                    Personal site featuring full-stack projects, tech stack, and live demos.
                  </p>
                </div>
                <div className="portfolio-item">
                  <p className="portfolio-link">
                    <a href="https://resume-2026-zeta.vercel.app/" target="_blank" rel="noopener noreferrer">
                      resume-2026-zeta.vercel.app
                    </a>
                  </p>
                  <p className="portfolio-desc">
                    Live interactive resume with projects, skills, and PDF download.
                  </p>
                </div>
              </div>
            </section>

            <section className="block side-block">
              <h2 className="section-title side">
                <span>LANGUAGES</span>
                <span className="section-line" />
              </h2>
              <ul className="simple-list">
                <li>English (Professional)</li>
                <li>Hindi (Native)</li>
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
