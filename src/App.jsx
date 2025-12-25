import React from "react";
import "./App.css";
import heroImage from "./assets/boy.png";
import feature1 from "./assets/feature1.jpg";
import feature2 from "./assets/feature2.jpg";
import feature3 from "./assets/feature3.jpg";
import feature4 from "./assets/feature4.jpg";
import missionImg from "./assets/mission.jpg";
import visionImg from "./assets/vision.jpg";
import awardsImg from "./assets/awards.jpg";

function App() {
  return (
    <>
      
      <nav className="navbar">
        <h1 className="logo">Bank<span className="accent">.</span></h1>
        <ul className="nav-links">
          <li><a href="#hero">Home</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#security">Security</a></li>
          <li><a href="#stats">Stats</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#cta">Get App</a></li>
        </ul>
        <button className="nav-btn">Download App</button>
      </nav>

<div className="hero" id="hero">
  <div className="hero-left">
    <h1>Future of <span>Digital Banking</span></h1>
    <p>Experience lightning-fast transactions, enterprise-grade security, and a seamless financial dashboard tailored for modern users.</p>
    <div className="hero-actions">
      <button className="btn-primary">Get Started</button>
      <button className="btn-secondary">Live Demo</button>
    </div>
  </div>

  <div className="hero-right">
    
    <div className="circle big"></div>
    <div className="circle medium c1"></div>
    <div className="circle medium c2"></div>
    <div className="circle small c3"></div>
    <div className="circle small c4"></div>

    <img src={heroImage} alt="Bank App Dashboard" />
  </div>
</div>


<section className="features" id="features">
  <h2>Powerful Features</h2>
  <p>Discover the tools that make digital banking seamless and secure.</p>
  <div className="feature-grid">
    <div className="feature-card">
      <div className="feature-img">
        <img src={feature1} alt="Enterprise Security" />
      </div>
      <h3>Enterprise-Grade Security</h3>
      <p>Protecting your money with 256-bit encryption, biometric login, and AI fraud monitoring.</p>
    </div>

    <div className="feature-card">
      <div className="feature-img">
        <img src={feature2} alt="Instant Payments" />
      </div>
      <h3>Instant Payments</h3>
      <p>Send and receive money globally in seconds with zero hidden fees.</p>
    </div>

    <div className="feature-card">
      <div className="feature-img">
        <img src={feature3} alt="Smart Analytics" />
      </div>
      <h3>Smart Analytics</h3>
      <p>Visualize, track, and optimize your financial health using AI-driven insights.</p>
    </div>

    <div className="feature-card">
      <div className="feature-img">
        <img src={feature4} alt="Automated Savings" />
      </div>
      <h3>Automated Savings</h3>
      <p>Grow your wealth with intelligent saving plans customized for your goals.</p>
    </div>
  </div>
</section>

    
    
    \
      <section className="security" id="security">
        <h2>Bank-Grade Security</h2>
        <p>We implement multi-layer security protocols including AI monitoring, biometric authentication, and 256-bit encryption to safeguard your assets.</p>
        <div className="security-grid">
          <div className="security-card">
            <h3>256-bit Encryption</h3>
            <p>All transactions are encrypted using advanced AES algorithms.</p>
          </div>
          <div className="security-card">
            <h3>Biometric Authentication</h3>
            <p>Access your account securely using fingerprint or facial recognition.</p>
          </div>
          <div className="security-card">
            <h3>24/7 Monitoring</h3>
            <p>Continuous AI monitoring ensures immediate fraud detection and response.</p>
          </div>
        </div>
      </section>

    
  <section className="stats" id="stats">
  <div className="stats-card">
    <h3 className="stat-number">10M+</h3>
    <p className="stat-label">Active Users</p>
  </div>

  <div className="stats-card">
    <h3 className="stat-number">$120B+</h3>
    <p className="stat-label">Transactions Processed</p>
  </div>

  <div className="stats-card">
    <h3 className="stat-number">99.99%</h3>
    <p className="stat-label">Uptime Guarantee</p>
  </div>
</section>

 
<section className="about" id="about">
  <h2>About Our Bank</h2>
  <p>
    We are a leading digital bank committed to providing innovative financial solutions globally.
    Our mission is to empower customers with secure, fast, and intelligent banking services.
  </p>

  <div className="about-cards-grid">
 
    <div className="about-card" onClick={(e) => e.currentTarget.classList.toggle("flipped")}>
      <div className="card-inner">
        <div className="card-front">
          <img src={missionImg} alt="Our Mission" />
          <h3>Our Mission</h3>
        </div>
        <div className="card-back">
          <p>Deliver seamless financial services with focus on security and innovation.</p>
        </div>
      </div>
    </div>

    <div className="about-card" onClick={(e) => e.currentTarget.classList.toggle("flipped")}>
      <div className="card-inner">
        <div className="card-front">
          <img src={visionImg} alt="Our Vision" />
          <h3>Our Vision</h3>
        </div>
        <div className="card-back">
          <p>To become the most trusted digital bank worldwide.</p>
        </div>
      </div>
    </div>

 
    <div className="about-card" onClick={(e) => e.currentTarget.classList.toggle("flipped")}>
      <div className="card-inner">
        <div className="card-front">
          <img src={awardsImg} alt="Awards & Recognition" />
          <h3>Awards & Recognition</h3>
        </div>
        <div className="card-back">
          <p>Recognized as the fastest growing digital bank in Asia 2024.</p>
        </div>
      </div>
    </div>
  </div>
</section>

      <section className="features" id="blog">
        <h2>Insights & Articles</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>Fintech Innovations</h3>
            <p>Discover how technology is shaping the future of banking.</p>
          </div>
          <div className="feature-card">
            <h3>Smart Saving Tips</h3>
            <p>Learn simple strategies to optimize your finances.</p>
          </div>
          <div className="feature-card">
            <h3>Security Best Practices</h3>
            <p>Stay safe online with expert security advice.</p>
          </div>
        </div>
      </section>

      <section className="features" id="testimonials">
        <h2>What Our Users Say</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <p>"The bank app is extremely intuitive and secure. I love the instant transfers!"</p>
            <h3>- John Doe</h3>
          </div>
          <div className="feature-card">
            <p>"Automated savings helped me plan for my future effortlessly."</p>
            <h3>- Jane Smith</h3>
          </div>
        </div>
      </section>

      <section className="features" id="faq">
        <h2>Frequently Asked Questions</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>How do I open an account?</h3>
            <p>Click on “Get Started” and follow the online onboarding process.</p>
          </div>
          <div className="feature-card">
            <h3>Is my money safe?</h3>
            <p>Yes! All accounts are protected with 256-bit encryption and AI monitoring.</p>
          </div>
          <div className="feature-card">
            <h3>What are the fees?</h3>
            <p>We charge zero hidden fees. Some services may have minimal processing fees.</p>
          </div>
        </div>
      </section>

      <section className="cta" id="cta">
        <h2>Ready to Elevate Your Banking Experience?</h2>
        <p>Join millions of users globally who trust our platform for seamless financial management.</p>
        <button className="cta-btn">Download App</button>
      </section>

      <footer>
        <div className="footer-container">
          <div className="footer-brand">
            <h1>Bank<span className="accent">.</span></h1>
            <p>Your trusted partner for professional digital banking solutions.</p>
          </div>
          <div className="footer-links">
            <div>
              <h3>Company</h3>
              <ul>
                <li>About</li>
                <li>Careers</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h3>Resources</h3>
              <ul>
                <li>Privacy Policy</li>
                <li>Security</li>
                <li>Help Center</li>
              </ul>
            </div>
          </div>
          <div className="footer-socials">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <a href="#">FB</a>
              <a href="#">TW</a>
              <a href="#">LI</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Bank. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
