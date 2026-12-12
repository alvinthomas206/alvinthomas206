import Image from "next/image";
import {
  Anchor, ArrowDown, Award, Camera, Code2, Database, Download, ExternalLink,
  FileText, GitBranch, Github, Instagram, Layers3, Mail, MapPin, Network, Route,
  Sailboat, Sparkles, Terminal, Trophy, Users, Wrench,
} from "lucide-react";
import { Firefly } from "@/components/firefly";
import { ContactForm, Gallery, Navigation, Reveal } from "@/components/interactive";
import { achievements, profile, projects, skills } from "@/lib/portfolio";

function SectionHeading({ command, title, description }: { command: string; title: string; description?: string }) {
  return (
    <div className="section-heading">
      <p className="command"><span aria-hidden="true">❯</span> {command}</p>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

const interestIcons = [Code2, Sparkles, Camera];
const skillIcons = [Code2, Database, Wrench, Sparkles];
const achievementIcons = [Award, Trophy, Anchor, Sailboat];
const projectIcons = [Layers3, Users, Route, FileText];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation />
      <Firefly />
      <main id="main" tabIndex={-1}>
        <section className="hero" id="home" aria-labelledby="intro">
          <div className="hero-background" aria-hidden="true" />
          <div className="shell hero-shell">
            <div className="hero-window">
              <div className="window-bar">
                <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
                <span><Terminal size={13} /> alvin@portfolio <b>~</b></span>
                <span className="window-session">SESSION ACTIVE</span>
              </div>
              <div className="hero-body">
                <div className="intro">
                  <p className="command hero-command"><span aria-hidden="true">❯</span> whoami<span className="text-caret" aria-hidden="true" /></p>
                  <h1 id="intro"><span className="greeting">Hi, I’m</span><span className="hero-name">Alvin Thomas<span>.</span></span></h1>
                  <p className="hero-role"><span>Full-Stack Developer</span><span className="role-divider" aria-hidden="true">/</span><span>CSE Student</span><span className="role-divider" aria-hidden="true">/</span><span>Tech Enthusiast</span></p>
                  <p className="hero-copy">Building digital experiences through code, creativity and innovation.</p>
                  <p className="hero-description">I’m a Computer Science Engineering student and developer passionate about building practical software solutions, exploring emerging technologies and turning ideas into working products.</p>
                  <div className="hero-actions">
                    <a className="button primary" href="#projects"><Code2 size={17} /> Explore my work</a>
                    <a className="button secondary" href="#contact"><Mail size={17} /> Let’s connect</a>
                  </div>
                  <div className="hero-socials">
                    <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
                    <a href={profile.instagram} target="_blank" rel="noreferrer"><Instagram size={16} /> Instagram</a>
                    <a href={"mailto:" + profile.email}><Mail size={16} /> Email</a>
                    {profile.resume && <a href={profile.resume} download><Download size={16} /> Resume</a>}
                  </div>
                </div>
                <figure className="profile">
                  <div className="portrait-frame">
                    <Image className="portrait" src={profile.portrait} alt="Alvin Thomas wearing a dark suit and tie" fill sizes="(max-width: 650px) 84vw, (max-width: 900px) 36vw, 365px" preload />
                    <div className="portrait-tint" aria-hidden="true" />
                    <i className="corner tl" aria-hidden="true" /><i className="corner tr" aria-hidden="true" /><i className="corner bl" aria-hidden="true" /><i className="corner br" aria-hidden="true" />
                    <span className="portrait-code" aria-hidden="true"><Code2 size={18} /></span>
                  </div>
                  <figcaption>
                    <span><MapPin size={15} /> {profile.location}</span>
                    <span className="availability"><i /> Open to Opportunities</span>
                  </figcaption>
                </figure>
              </div>
            </div>
            <div className="hero-footer">
              <span><GitBranch size={14} /> main</span>
              <a href="#projects">Scroll to explore <ArrowDown size={14} /></a>
              <span>Kerala, IN <span className="hero-coordinates">/ UTC+05:30</span></span>
            </div>
          </div>
        </section>

        <section id="projects" className="section project-section shell">
          <Reveal><SectionHeading command="ls ./projects" title="Featured projects" /></Reveal>
          <div className="projects-grid">
            {projects.map((project, index) => {
              const Icon = projectIcons[index % projectIcons.length];
              return (
                <Reveal key={project.title} className={index === 0 ? "project-wrap featured" : "project-wrap"} delay={index * 0.065}>
                  <article className="project-card">
                    <div className={"project-visual visual-" + index}>
                      {project.image
                        ? <Image src={project.image.src} alt={project.image.alt} fill sizes={index === 0 ? "(max-width: 730px) 100vw, 610px" : "(max-width: 730px) 100vw, (max-width: 960px) 50vw, 400px"} />
                        : <div className="project-art" aria-hidden="true"><div><Icon size={36} strokeWidth={1.45} /></div></div>}
                    </div>
                    <div className="project-info">
                      <div className="project-meta">
                        <p>{project.type}</p>
                        {project.status && <span className={project.status === "Deployed" ? "badge deployed" : "badge"}>{project.status}</span>}
                      </div>
                      <h3>{project.title}</h3>
                      {project.tagline && <p className="project-tagline">{project.tagline}</p>}
                      <p className="project-description">{project.description}</p>
                      {project.developmentNote && <p className="project-description mt-3"><strong>In development.</strong> {project.developmentNote}</p>}
                      {project.tech && <ul className="tags" aria-label="Technologies">{project.tech.map((technology) => <li key={technology}>{technology}</li>)}</ul>}
                      {project.categories && !project.roadmap && <ul className="tags project-categories" aria-label="Categories">{project.categories.map((category) => <li key={category}>{category}</li>)}</ul>}
                      {(project.live || project.code) && <div className="project-links">
                        {project.live && <a href={project.live} target="_blank" rel="noreferrer"><ExternalLink size={15} /> {project.roadmap ? "View preview" : "View project"}</a>}
                        {project.code && <a href={project.code} target="_blank" rel="noreferrer"><Github size={15} /> View code</a>}
                      </div>}
                      {project.roadmap && <details className="project-roadmap">
                        <summary>Planned features</summary>
                        <p>{project.roadmap.vision}</p>
                        <ul className="roadmap-features">{project.roadmap.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                        {project.categories && <ul className="tags project-categories" aria-label="Categories">{project.categories.map((category) => <li key={category}>{category}</li>)}</ul>}
                      </details>}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        <div className="section-band">
          <section id="about" className="section shell">
            <Reveal><SectionHeading command="cat about.md" title="About me" /></Reveal>
            <div className="about-grid">
              <Reveal className="about-copy">
                <p>I’m Alvin Thomas, a Computer Science Engineering student at College of Engineering Chengannur. I enjoy developing web applications, exploring new technologies and solving real-world problems through software.</p>
                <p>I have worked on projects involving web development, database integration and digital platforms. Beyond technology, I actively participate in NCC Naval activities, where I have developed discipline, teamwork, leadership and adaptability.</p>
                <p>I believe in continuous learning, building meaningful products and improving through practical experience.</p>
              </Reveal>
              <Reveal className="education panel">
                <div className="panel-top"><Terminal size={15} /> education.json</div>
                <dl>
                  <div><dt>Degree</dt><dd>B.Tech in Computer Science and Engineering</dd></div>
                  <div><dt>College</dt><dd>College of Engineering Chengannur</dd></div>
                  <div><dt>Semester</dt><dd>S5</dd></div>
                </dl>
              </Reveal>
            </div>
            <div className="interests">
              {["Software Development", "Technology & Innovation", "Photography"].map((interest, index) => {
                const Icon = interestIcons[index];
                return <Reveal key={interest} className="interest panel"><Icon size={22} aria-hidden="true" /><h3>{interest}</h3></Reveal>;
              })}
            </div>
          </section>
        </div>

        <section id="skills" className="section shell">
          <Reveal><SectionHeading command="cat stack.json" title="Technical skills" /></Reveal>
          <div className="skill-grid">
            {skills.map((group, index) => {
              const Icon = skillIcons[index];
              return <Reveal key={group.title} className="skill-card panel" delay={index * 0.05}>
                <div className="section-icon"><Icon size={21} aria-hidden="true" /></div>
                <h3>{group.title}</h3>
                <ul className="tags">{group.items.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </Reveal>;
            })}
          </div>
        </section>

        <div className="section-band">
          <section id="achievements" className="section shell">
            <Reveal><SectionHeading command="git log --achievements" title="Achievements & recognition" /></Reveal>
            <ol className="achievement-list">
              {achievements.map((item, index) => {
                const Icon = achievementIcons[index];
                return <li key={item.name}>
                  <Reveal className="achievement">
                    <div className="section-icon"><Icon size={21} aria-hidden="true" /></div>
                    <div><p className="mono accent">{item.distinction}</p><h3>{item.name}</h3><p>{item.detail}</p></div>
                  </Reveal>
                </li>;
              })}
            </ol>
          </section>
        </div>

        <section id="leadership" className="section shell">
          <Reveal className="leadership panel">
            <div>
              <SectionHeading command="cat leadership.md" title="NCC & leadership" />
              <p className="leadership-role">POCDT Alvin Thomas</p>
              <p>3(K) Naval Unit Kollam · Kerala & Lakshadweep Directorate</p>
              <p>National-level naval camps and sailing training gave me practical experience leading and working in a team, taking responsibility, and staying disciplined under pressure.</p>
            </div>
            <div className="leadership-icon" aria-hidden="true"><Anchor size={100} strokeWidth={1} /></div>
          </Reveal>
        </section>

        <section id="photography" className="section section-band">
          <div className="shell">
            <Reveal><SectionHeading command="ls ./photography" title="Photography" description="A selection of my photographs from Instagram." /></Reveal>
            <Gallery />
          </div>
        </section>

        <section id="contact" className="section shell contact-grid">
          <Reveal>
            <SectionHeading command="./contact" title="Have an idea? Let’s build something together." />
            <div className="contact-links">
              <a href={"mailto:" + profile.email}><Mail size={18} /> {profile.email}</a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
              <a href={profile.instagram} target="_blank" rel="noreferrer"><Instagram size={18} /> Instagram</a>
              {profile.socials.map((link) => <a key={link.url} href={link.url} target="_blank" rel="noreferrer"><Network size={18} /> {link.label}</a>)}
            </div>
          </Reveal>
          <Reveal className="panel contact-panel"><ContactForm /></Reveal>
        </section>
      </main>
      <footer className="site-footer"><div className="shell"><a href="#home"><Terminal size={17} /> alvin.dev</a><p>© {new Date().getFullYear()} Alvin Thomas</p><a href="#leadership">NCC & leadership</a></div></footer>
    </>
  );
}
