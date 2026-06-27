import "../styles/About.css";
import { FaRobot, FaFileAlt, FaClipboardCheck, FaDownload } from "react-icons/fa";

export default function About() {
    return (
        <section id="about" className="about-section">

            <h2 className="section-title">
                🚀 About CoverCraft AI
            </h2>

            <p className="about-description">
                CoverCraft AI is an AI-powered SaaS application that helps users
                generate professional and ATS-friendly cover letters within
                seconds. Simply enter your details, and the AI creates a
                personalized cover letter ready for job applications.
            </p>

            <div className="feature-grid">

                <div className="feature-card">
                    <FaRobot className="feature-icon" />
                    <h3>AI Powered</h3>
                    <p>Generates personalized cover letters using Groq AI.</p>
                </div>

                <div className="feature-card">
                    <FaFileAlt className="feature-icon" />
                    <h3>ATS Friendly</h3>
                    <p>Creates professional cover letters suitable for recruiters.</p>
                </div>

                <div className="feature-card">
                    <FaClipboardCheck className="feature-icon" />
                    <h3>Copy Instantly</h3>
                    <p>Copy generated content with a single click.</p>
                </div>

                <div className="feature-card">
                    <FaDownload className="feature-icon" />
                    <h3>Download PDF</h3>
                    <p>Save your cover letter as a PDF anytime.</p>
                </div>

            </div>

        </section>
    );
}