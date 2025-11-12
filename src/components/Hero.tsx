import './Hero.css';

export const Hero = () => {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <div className="hero-badge">Hyderabad's Premier Developer</div>
        <h1 className="hero-title">
          We Make Homes That
          <span className="hero-highlight"> Understand YOU</span>
        </h1>
        <p className="hero-subtitle">
          Customer-centric homes for better living. Robust construction technology for timely delivery.
        </p>
        <div className="hero-cta">
          <button className="btn-hero-primary" onClick={scrollToProjects}>
            Explore Projects
          </button>
          <button className="btn-hero-secondary" onClick={() => {
            const element = document.getElementById('about');
            if (element) element.scrollIntoView({ behavior: 'smooth' });
          }}>
            Learn More
          </button>
        </div>
      </div>
      <div className="hero-background">
        <div className="hero-circle circle-1"></div>
        <div className="hero-circle circle-2"></div>
        <div className="hero-circle circle-3"></div>
      </div>
    </section>
  );
};
