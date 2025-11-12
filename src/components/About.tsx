import './About.css';

export const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="about-title">Building the Realty of Tomorrow</h2>
            <p className="about-tagline">With Intent and Intelligence</p>
            <p className="about-description">
              At ASBL, we believe homes are deeply emotive spaces that heavily influence 
              how we live. That's why we blend the art of customer-centric design with 
              the science of construction technology to create homes that truly understand 
              your needs.
            </p>
            <div className="about-features">
              <div className="about-feature">
                <div className="feature-icon">🎨</div>
                <h3>Art of Design</h3>
                <p>Customer-centric homes crafted with attention to every detail</p>
              </div>
              <div className="about-feature">
                <div className="feature-icon">🔬</div>
                <h3>Science of Construction</h3>
                <p>Robust technology ensuring quality and timely delivery</p>
              </div>
              <div className="about-feature">
                <div className="feature-icon">💡</div>
                <h3>Passion for Perfection</h3>
                <p>Committed to excellence in every project we undertake</p>
              </div>
            </div>
            <div className="about-quote">
              <p className="quote-text">
                "Homes are deeply emotive spaces. They heavily influence how we live."
              </p>
              <p className="quote-author">— Ajitesh Korupolu, Founder & CEO, ASBL</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
