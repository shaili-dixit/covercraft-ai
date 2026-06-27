import { useState } from "react";
import { FaUser, FaBriefcase, FaBuilding, FaTools, FaFileAlt } from "react-icons/fa";
import { generateCoverLetter } from "../services/groq";
import "../styles/Form.css";

export default function CoverLetterForm({ setCoverLetter }) {

    const [candidateName, setCandidateName] = useState("");
    const [jobRole, setJobRole] = useState("");
    const [company, setCompany] = useState("");
    const [skills, setSkills] = useState("");
    const [description, setDescription] = useState("");

    const [loading, setLoading] = useState(false);

    async function handleGenerate() {

        if (
            !candidateName ||
            !jobRole ||
            !company ||
            !skills ||
            !description
        ) {
            alert("Please fill all fields.");
            return;
        }

        try {

            setLoading(true);

            const letter = await generateCoverLetter({

                name: candidateName,
                role: jobRole,
                company: company,
                skills: skills,
                description: description,

            });

            setCoverLetter(letter);

        }

        catch (error) {

            console.error(error);

            alert("Failed to generate cover letter.");

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <div id="generator" className="form-card card">

            <h2 className="section-title">
                ✨ Generate Cover Letter
            </h2>

            <div className="input-group">

                <label>
                    <FaUser />
                    Candidate Name
                </label>

                <input
                    type="text"
                    placeholder="John Doe"
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                />

            </div>

            <div className="input-group">

                <label>
                    <FaBriefcase />
                    Job Role
                </label>

                <input
                    type="text"
                    placeholder="Frontend Developer"
                    value={jobRole}
                    onChange={(e) => setJobRole(e.target.value)}
                />

            </div>

            <div className="input-group">

                <label>
                    <FaBuilding />
                    Target Company
                </label>

                <input
                    type="text"
                    placeholder="Google"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                />

            </div>

            <div className="input-group">

                <label>
                    <FaTools />
                    Key Skills
                </label>

                <input
                    type="text"
                    placeholder="React, JavaScript, HTML, CSS"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                />

            </div>

            <div className="input-group">

                <label>
                    <FaFileAlt />
                    Job Description
                </label>

                <textarea
                    rows="6"
                    placeholder="Paste the job description here..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                ></textarea>

            </div>

            <button
                className="generate-btn"
                onClick={handleGenerate}
                disabled={loading}
            >
                {
                    loading
                        ? "Generating..."
                        : "✨ Generate AI Cover Letter"
                }
            </button>

        </div>

    );

}