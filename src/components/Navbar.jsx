import { useState } from "react";

const Navbar = () => {
  const [dark, setDark] = useState(false);

  const toggleDark = () => {
    document.body.classList.toggle("dark");
    setDark(!dark);
  };

  return (
    <header className="navbar">
      <div className="logo">Aniket Kadam</div>

      <nav>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="nav-actions">
        <button id="darkToggle" onClick={toggleDark}>
          <i className={`fa ${dark ? "fa-sun" : "fa-moon"}`}></i>
        </button>
        <a href="/resume.pdf" className="resume-btn">Resume</a>
      </div>
    </header>
  );
};

export default Navbar;
