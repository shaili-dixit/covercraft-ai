import { useState } from "react";

import "./styles/App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CoverLetterForm from "./components/CoverLetterForm";
import OutputCard from "./components/OutputCard";
import About from "./components/About";
import Footer from "./components/Footer";

function App() {

  const [coverLetter, setCoverLetter] = useState("");

  return (
    <>

      <Navbar />

      <Hero />

      <main className="main-container">

        <section className="content-grid">

          <div className="left-panel">

            <CoverLetterForm
              setCoverLetter={setCoverLetter}
            />

          </div>

          <div className="right-panel">

            <OutputCard
              coverLetter={coverLetter}
            />

          </div>

        </section>

      </main>

      <About />

      <Footer />

    </>
  );
}

export default App;