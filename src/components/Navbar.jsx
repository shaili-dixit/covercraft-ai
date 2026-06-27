import "./../styles/Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">

      <div className="logo">
        <span className="logo-icon">🚀</span>
        <span className="logo-text">CoverCraft AI</span>
      </div>

      <nav>

        <a href="#home">Home</a>

        <a href="#generator">Generator</a>

        <a href="#about">About</a>

      </nav>

    </header>
  );
}