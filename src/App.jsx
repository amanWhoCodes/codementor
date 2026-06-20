const stats = [
  { value: "25+ LPA", label: "Industry Experience" },
  { value: "IIIT Lucknow", label: "Alumni" },
];

const features = [
  {
    icon: "</>",
    title: "Start From Basics",
    text: "Perfect for beginners to advanced learners. Master coding fundamentals first with a strong foundation before moving to advanced topics.",
  },
  {
    icon: "🧠",
    title: "Mindset Development",
    text: "Build the problem-solving mindset that separates good engineers from great ones. Learn to think like a software engineer.",
  },
  {
    icon: "🛡",
    title: "Avoid Common Mistakes",
    text: "Learn from real industry experience. Understand the pitfalls early-career engineers face and how to avoid them.",
  },
  {
    icon: "🗓",
    title: "Flexible Schedule",
    text: "Weekend classes (Saturday & Sunday) with flexible 2-hour sessions that fit your schedule. No compromise on your weekday commitments.",
  },
  {
    icon: "🚀",
    title: "Real-World Projects",
    text: "Work on projects that matter. Build a portfolio that stands out and demonstrates your capabilities to recruiters.",
  },
  {
    icon: "◎",
    title: "Career Guidance",
    text: "Get personalized career advice, resume reviews, and interview preparation from someone who's been there and succeeded.",
  },
];

const mentorBullets = [
  {
    title: "Industry-Proven Methods",
    text: "Techniques that work in real companies, not just in theory",
  },
  {
    title: "Personalized Guidance",
    text: "Small batch sizes ensure individual attention to your growth",
  },
  {
    title: "Flexible Weekend Schedule",
    text: "2-hour sessions on Saturday & Sunday that fit your life",
  },
];

const plans = [
  {
    name: "Basics",
    price: "₹1,999",
    suffix: "/ per month",
    points: [
      "8 hours of coaching monthly",
      "Weekend sessions (Sat & Sun)",
      "Flexible 2-hour sessions",
      "Basic coding fundamentals",
      "Programming concepts from scratch",
      "Mindset development training",
      "Industry insights & guidance",
      "Avoid common career mistakes",
    ],
  },
  {
    name: "Basic to Advanced",
    price: "₹2,999",
    suffix: "/ per month",
    featured: true,
    points: [
      "Everything in Basics",
      "Advanced programming concepts",
      "Real-world projects",
      "Portfolio-focused development",
      "Resume tailoring",
      "Code review sessions",
      "Interview and career guidance",
      "WhatsApp support",
    ],
  },
];

function Logo() {
  return (
    <div className="logo">
      <span className="logo-mark">🎓</span>
      <span className="logo-text">CodeMentor</span>
    </div>
  );
}

function App() {
  return (
    <div className="site-shell">
      <header className="header">
        <div className="container header-inner">
          <Logo />
          <nav className="nav">
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact" className="nav-button">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section">
          <div className="container hero-inner">
            <div className="pill pill-green">Transform Your Software Engineering Career</div>
            <h1>Master Software Engineering Build Your Dream Career</h1>
            <p className="hero-copy">
              Learn from an experienced software engineer earning 25+ LPA. Start
              with coding basics and build a strong foundation, develop the right
              mindset, and avoid common mistakes that hold engineers back.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#pricing">
                View Pricing Plans
                <span>›</span>
              </a>
              <a className="button button-light" href="#about">
                Learn More
              </a>
            </div>
            <div className="stats-row">
              {stats.map((item, index) => (
                <div className="stat" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                  {index < stats.length - 1 ? <i className="divider" /> : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-soft" id="features">
          <div className="container narrow">
            <h2>Why Choose This Coaching?</h2>
            <p className="section-copy">
              Comprehensive training for beginners to advanced learners - start
              from basics and grow step by step
            </p>
          </div>
          <div className="container cards-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <div className="icon-box">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="about">
          <div className="container about-grid">
            <div className="about-copy">
              <div className="pill pill-light">About Your Mentor</div>
              <h2>Learn From Real Industry Experience</h2>
              <p>
                As a software engineer earning 25+ LPA and an alumnus of IIIT
                Lucknow, I understand exactly what it takes to succeed in the
                competitive tech industry.
              </p>
              <p>
                My coaching focuses not just on technical skills, but on building
                the right mindset and helping you avoid the common mistakes that
                can derail your career. I&apos;ve been where you are, and I know the
                path to success.
              </p>
              <div className="bullet-list">
                {mentorBullets.map((item) => (
                  <div className="bullet-item" key={item.title}>
                    <span className="bullet-check">✓</span>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <aside className="mentor-card">
              <div className="mentor-metric">
                <span className="metric-icon">🏅</span>
                <div>
                  <strong>25+ LPA</strong>
                  <p>Current Package</p>
                </div>
              </div>
              <div className="mentor-metric">
                <span className="metric-icon">🎓</span>
                <div>
                  <strong>IIIT Lucknow</strong>
                  <p>Educational Background</p>
                </div>
              </div>
              <div className="mentor-metric">
                <span className="metric-icon">↗</span>
                <div>
                  <strong>5+ years</strong>
                  <p>Industry Experience</p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="section" id="pricing">
          <div className="container narrow">
            <h2>Choose Your Plan</h2>
            <p className="section-copy">
              Flexible pricing options to match your learning goals and budget
            </p>
          </div>
          <div className="container pricing-wrap">
            {plans.map((plan) => (
              <article
                className={`pricing-card${plan.featured ? " featured-plan" : ""}`}
                key={plan.name}
              >
                {plan.featured ? <div className="pricing-badge">Best Value</div> : null}
                <h3>{plan.name}</h3>
                <div className="price-line">
                  <strong>{plan.price}</strong>
                  <span>{plan.suffix}</span>
                </div>
                <div className="pricing-list">
                  {plan.points.map((item) => (
                    <div className="pricing-item" key={item}>
                      <span className="bullet-check">✓</span>
                      <p>{item}</p>
                    </div>
                  ))}
                </div>
                <a className="button button-dark pricing-cta" href="#contact">
                  Get Started
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-band" id="contact">
          <div className="container contact-inner">
            <div className="narrow contact-heading">
              <h2>Ready to Transform Your Career?</h2>
              <p>
                Get in touch to discuss your goals and find the perfect plan for
                you
              </p>
            </div>
            <div className="contact-cards">
              <article className="contact-card">
                <div className="icon-box dark-box">✉</div>
                <h3>Email</h3>
                <p>amansinghgautam41@gmail.com</p>
              </article>
              <article className="contact-card">
                <div className="icon-box dark-box">✆</div>
                <h3>Phone</h3>
                <p>9305438290</p>
              </article>
            </div>
          </div>
          <footer className="footer">
            <div className="container footer-inner">
              <Logo />
              <p>© 2024 CodeMentor. All rights reserved.</p>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;
