import "../styles/Output.css";
import { FaCopy, FaDownload, FaRobot } from "react-icons/fa";
import { jsPDF } from "jspdf";

export default function OutputCard({ coverLetter }) {

    function copyLetter() {

        if (!coverLetter) {
            alert("Generate a cover letter first!");
            return;
        }

        navigator.clipboard.writeText(coverLetter);

        alert("✅ Cover letter copied!");

    }

    function downloadPDF() {

        if (!coverLetter) {

            alert("Generate a cover letter first!");

            return;

        }

        const doc = new jsPDF();

        doc.setFont("times", "normal");
        doc.setFontSize(12);

        const pageWidth = doc.internal.pageSize.getWidth();

        const margin = 15;

        const maxWidth = pageWidth - margin * 2;

        const lines = doc.splitTextToSize(coverLetter, maxWidth);

        let y = 20;

        lines.forEach((line) => {

            if (y > 280) {

                doc.addPage();

                y = 20;

            }

            doc.text(line, margin, y);

            y += 7;

        });

        doc.save("CoverLetter.pdf");

    }

    return (

        <div className="output-card card">

            <div className="output-header">

                <div>

                    <h2 className="section-title">
                        📄 Generated Cover Letter
                    </h2>

                    <p className="subtitle">
                        AI-generated content ready to copy or download.
                    </p>

                </div>

                <div className="ai-badge">

                    <FaRobot />

                    <span>AI Ready</span>

                </div>

            </div>

            <div className="letter-container">

                {

                    coverLetter ?

                    <pre className="letter">

                        {coverLetter}

                    </pre>

                    :

                    <div className="empty-state">

                        <h3>✨ Ready to Generate</h3>

                        <p>
                            Complete the form on the left and click
                            <strong> Generate AI Cover Letter </strong>
                            to create a personalized response.
                        </p>

                    </div>

                }

            </div>

            <div className="action-buttons">

                <button
                    className="copy-btn"
                    onClick={copyLetter}
                >

                    <FaCopy />

                    Copy

                </button>

                <button
                    className="download-btn"
                    onClick={downloadPDF}
                >

                    <FaDownload />

                    Download PDF

                </button>

            </div>

        </div>

    );

}