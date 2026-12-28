const services = [
  {
    number: "01",
    title: "Sewage cleanup",
    description: "Information about safe cleanup and next steps after a sewage backup."
  },
  {
    number: "02",
    title: "Water damage support",
    description: "Guidance for understanding moisture, affected materials, and restoration."
  },
  {
    number: "03",
    title: "Cleanup guidance",
    description: "Helpful resources for property owners dealing with an unexpected mess."
  }
];

export default function Home() {
  return (
    <main>
      <div className="announcement">
        <span className="status-dot" />
        <span>Website currently under development</span>
      </div>

      <header className="site-header">
        <a className="brand" href="/" aria-label="Sewage Cleanup Norfolk NE home">
          <span className="brand-mark" aria-hidden="true">S</span>
          <span>
            <strong>Sewage Cleanup</strong>
            <small>NORFOLK, NEBRASKA</small>
          </span>
        </a>
        <span className="header-label">COMING SOON</span>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span /> A NEW LOCAL RESOURCE IS ON THE WAY</p>
          <h1>Cleaner spaces.<br /><em>Peace of mind.</em></h1>
          <p className="hero-description">
            We’re building a helpful online resource for sewage cleanup and
            restoration information in Norfolk, Nebraska. Our new website will
            be available soon.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#updates">
              Stay in the loop <span aria-hidden="true">↗</span>
            </a>
            <span className="availability"><span className="status-dot" /> Website in progress</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract water ripple illustration" role="img">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-core"><span>SC</span></div>
          <div className="art-caption"><span className="caption-line" /> NORFOLK, NE <b>·</b> COMING SOON</div>
          <div className="art-stamp">LOCAL<br />RESOURCE</div>
        </div>
        <div className="hero-footnote"><span>01 / 01</span><span>BUILT FOR NORFOLK, NEBRASKA</span></div>
      </section>

      <section className="services-section" aria-labelledby="services-heading">
        <div className="section-intro">
          <p className="eyebrow">WHAT WE’RE WORKING ON</p>
          <h2 id="services-heading">Useful information,<br /><em>all in one place.</em></h2>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <article className="service-item" key={service.number}>
              <span className="service-number">{service.number}</span>
              <div><h3>{service.title}</h3><p>{service.description}</p></div>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="updates" id="updates">
        <div>
          <p className="eyebrow">THANK YOU FOR YOUR PATIENCE</p>
          <h2>We’ll be ready<br /><em>before you know it.</em></h2>
        </div>
        <div className="updates-note">
          <span className="large-status"><span className="status-dot" /> UNDER DEVELOPMENT</span>
          <p>This website is being built. Please check back soon for updates and more information.</p>
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="/">
          <span className="brand-mark" aria-hidden="true">S</span>
          <span><strong>Sewage Cleanup</strong><small>NORFOLK, NEBRASKA</small></span>
        </a>
        <p>© {new Date().getFullYear()} Sewage Cleanup Norfolk NE. All rights reserved.</p>
        <span className="footer-status"><span className="status-dot" /> IN DEVELOPMENT</span>
      </footer>
    </main>
  );
}
