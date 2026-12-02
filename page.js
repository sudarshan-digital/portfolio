import profilePhoto from "../public/profile-photo.jpg";

const services = [
  ["01", "Performance Marketing", "Google Ads and Meta Ads campaigns focused on reaching the right audience, generating qualified leads and improving campaign efficiency."],
  ["02", "SEO & Organic Growth", "Keyword research, on-page SEO, technical audits and content improvements that build sustainable search visibility."],
  ["03", "AI Search Optimisation", "Exploring AI SEO, AEO and GEO strategies to improve how brands are understood and discovered across modern search experiences."],
  ["04", "Social Media Marketing", "Social content planning and platform-led campaigns that strengthen brand presence and audience engagement."],
  ["05", "Website & WordPress", "WordPress website creation and optimisation with clear structure, useful content and conversion-focused user journeys."],
  ["06", "Analytics & Reporting", "Using GA4 and Google Search Console to understand performance, identify opportunities and guide the next action."]
];

const projects = [
  { name: "Rubixe", type: "SEO · Ads · Social Media", description: "Digital marketing work covering organic visibility, paid campaigns and social media activities.", url: "https://rubixe.com/", tag: "DIGITAL GROWTH" },
  { name: "Eflot", type: "SEO · Ads · Social Media", description: "Digital marketing and website growth work across search, paid media and social channels.", url: "https://eflot.com/", tag: "B2B MARKETING" },
  { name: "Skillfloor", type: "SEO · Google Ads · Meta Ads", description: "Digital marketing across SEO, paid campaigns, social media and AI-focused search optimisation.", url: "https://skillfloor.com/", tag: "EDTECH" },
  { name: "NJ Granite", type: "WordPress", description: "A WordPress website project focused on a clear business presence and user-friendly structure.", url: "https://njgranite.co.in/", tag: "WEB PROJECT" },
  { name: "Nandi Cleaning Services", type: "WordPress", description: "A service-business website with clear service information and a conversion-focused presentation.", url: "https://nandicleaningservices.com/", tag: "WEB PROJECT" },
  { name: "Samruddhi Cleaning Services", type: "WordPress", description: "A WordPress website designed around accessible service information and local business visibility.", url: "https://samruddhicleaningservices.com/", tag: "WEB PROJECT" }
];

const skills = ["Google Ads", "Meta Ads", "SEO", "Technical SEO", "Local SEO", "AI SEO", "AEO / GEO", "Social Media Marketing", "GA4", "Google Search Console", "Google Tag Manager", "WordPress", "Keyword Research", "Content Strategy"];

const process = [
  ["01", "Understand", "Start with the business, audience, goals and current digital presence."],
  ["02", "Plan", "Identify opportunities and build a practical strategy around the objective."],
  ["03", "Execute", "Launch, optimise and improve campaigns, content and website experiences."],
  ["04", "Measure", "Review performance, learn from the data and identify the next improvements."]
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#home">SUDARSHAN<span>.</span></a>
        <div className="navlinks">
          <a href="#about">About</a><a href="#services">What I Do</a><a href="#work">Projects</a><a href="#process">Process</a>
        </div>
        <a className="nav-cta" href="#contact">LET&apos;S TALK <span>↗</span></a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-shape shape-one" /><div className="hero-shape shape-two" />
        <div className="hero-inner">
          <div className="hero-copy-wrap">
            <p className="eyebrow"><i /> DIGITAL MARKETING SPECIALIST</p>
            <h1>Turning clicks<br/>into <em>meaningful</em><br/><span>growth.</span></h1>
            <p className="hero-copy">I bring together performance marketing, SEO, social media and website experiences to help brands build visibility and grow online.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">EXPLORE MY WORK <b>↗</b></a>
              <a className="button button-ghost" href="#contact">LET&apos;S CONNECT</a>
            </div>
            <div className="hero-note"><span className="note-line" /> Based in India <span className="note-dot">•</span> Open to opportunities</div>
          </div>
          <div className="portrait-wrap">
            <div className="portrait-backdrop" />
            <div className="portrait-frame"><img src={profilePhoto.src} alt="Sudarshan B S" width={446} height={559}/></div>
            <div className="portrait-sticker"><span>IDEAS</span><b>→</b><span>IMPACT</span></div>
            <div className="portrait-caption">SUDARSHAN B S <small>DIGITAL MARKETING</small></div>
          </div>
        </div>
        <div className="hero-bottom"><span>STRATEGY</span><span>CREATIVITY</span><span>PERFORMANCE</span><span>GROWTH <b>✳</b></span></div>
      </section>

      <section className="ticker" aria-label="Areas of expertise"><div>SEO <b>✳</b> GOOGLE ADS <b>✳</b> META ADS <b>✳</b> AI SEARCH <b>✳</b> SOCIAL MEDIA <b>✳</b> WORDPRESS <b>✳</b> ANALYTICS <b>✳</b> SEO <b>✳</b> GOOGLE ADS <b>✳</b> META ADS <b>✳</b></div></section>

      <section className="section about" id="about">
        <div className="section-kicker"><span>01 / ABOUT ME</span><span>THE PERSON BEHIND THE STRATEGY</span></div>
        <div className="about-grid">
          <h2>Curious mind.<br/><em>Marketing</em> mindset.</h2>
          <div className="about-copy">
            <p className="lead">I&apos;m <strong>Sudarshan B S</strong>, a Digital Marketing Specialist who enjoys connecting the dots between business goals, audience behaviour and digital experiences.</p>
            <p>My experience spans SEO, Google Ads, Meta Ads, social media marketing, AI SEO / AEO / GEO and WordPress. I enjoy turning ideas into practical strategies, testing what works and using data to make better decisions.</p>
            <a className="text-link" href="https://www.linkedin.com/in/sudarshanbs12/" target="_blank" rel="noreferrer">MORE ABOUT MY JOURNEY <span>↗</span></a>
          </div>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section section-inner">
          <div className="section-kicker light"><span>02 / WHAT I DO</span><span>STRATEGY MEETS EXECUTION</span></div>
          <div className="services-heading"><h2>Digital solutions<br/>with <em>purpose.</em></h2><p>From getting discovered to generating demand, I work across the channels that help brands move forward.</p></div>
          <div className="service-grid">
            {services.map(([num, title, desc]) => <article className="service-card" key={num}><span className="service-num">{num}</span><div><h3>{title}</h3><p>{desc}</p></div><span className="service-arrow">↗</span></article>)}
          </div>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-kicker"><span>03 / TOOLKIT</span><span>WHAT I BRING TO THE TABLE</span></div>
        <div className="skills-layout"><h2>Skills that<br/><em>move the needle.</em></h2><div><p className="skills-intro">A mix of channels, platforms and practical skills used to plan, execute and measure digital marketing work.</p><div className="skill-cloud">{skills.map(skill => <span key={skill}>{skill}</span>)}</div></div></div>
      </section>

      <section className="work-section" id="work">
        <div className="section">
          <div className="section-kicker"><span>04 / SELECTED WORK</span><span>A FEW THINGS I&apos;VE BEEN PART OF</span></div>
          <div className="work-heading"><h2>Work that makes<br/><em>things happen.</em></h2><p>A selection of digital marketing and WordPress projects across different business categories.</p></div>
          <div className="project-grid">
            {projects.map((project, index) => <article className={`project project-${index + 1}`} key={project.name}>
              <div className="project-top"><span>{project.tag}</span><span>0{index + 1} / 06</span></div>
              <div className="project-art"><span className="art-mark">{project.name.slice(0,1)}</span><span className="art-orbit" /><span className="art-label">DIGITAL<br/>PRESENCE</span></div>
              <div className="project-info"><div><h3>{project.name}</h3><span className="project-type">{project.type}</span></div><a href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}>↗</a></div>
              <p>{project.description}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="section">
          <div className="section-kicker light"><span>05 / HOW I WORK</span><span>FROM FIRST THOUGHT TO IMPROVEMENT</span></div>
          <div className="process-heading"><h2>A clear process.<br/><em>Better outcomes.</em></h2><p>Good marketing is not guesswork. It takes curiosity, structure, execution and continuous learning.</p></div>
          <div className="process-grid">{process.map(([num, title, desc]) => <article key={num}><span>{num}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-orb" />
        <div className="contact-inner"><p className="eyebrow"><i /> HAVE A PROJECT OR OPPORTUNITY?</p><h2>Let&apos;s make<br/><em>good things</em><br/>happen.</h2><p className="contact-copy">Whether it&apos;s a role, a collaboration or a digital challenge, I&apos;d be happy to connect.</p>
          <div className="contact-actions"><a className="button button-dark" href="mailto:sudarshandanda1203@gmail.com">SEND ME AN EMAIL ↗</a><a className="button button-outline-dark" href="https://www.linkedin.com/in/sudarshanbs12/" target="_blank" rel="noreferrer">CONNECT ON LINKEDIN ↗</a></div>
          <div className="contact-details"><a href="tel:+918088986446">+91 80889 86446</a><a href="mailto:sudarshandanda1203@gmail.com">sudarshandanda1203@gmail.com</a></div>
        </div>
      </section>
      <footer><a className="footer-brand" href="#home">SUDARSHAN<span>.</span></a><span>Digital Marketing Specialist</span><span>© {new Date().getFullYear()} SUDARSHAN B S</span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  );
}
