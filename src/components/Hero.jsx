import "../styles/Hero.css";

export default function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-content">

        <span className="hero-badge">
          🚀 AI Powered • React • Gemini
        </span>

        <h1>
          Create Professional
          <span> Cover Letters </span>
          in Seconds
        </h1>

        <p>
          Generate ATS-friendly, personalized cover letters using AI.
          Simply enter your details and let CoverCraft AI create a
          professional letter ready for your job application.
        </p>

        <div className="hero-buttons">

          <a href="#generator" className="primary-btn">
            ✨ Start Generating
          </a>

          <a href="#about" className="secondary-btn">
            Learn More
          </a>

        </div>

      </div>

      <div className="hero-card">

        <div className="mini-window">

          <div className="window-header">

            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>

          </div>

          <div className="window-body">

            <h3>📄 AI Generated Cover Letter</h3>

            <p>Dear Hiring Manager,</p>

            <p>
              I am excited to apply for the Frontend Developer position at
              Google. My experience in React, JavaScript and responsive web
              development makes me a strong candidate...
            </p>

            <button>
              ✨ Generated Successfully
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}