
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
} from "react-router-dom";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import About from "./pages/About";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="portfolio">

        <nav className="navbar">

          <Link to="/" className="logo">
            <img
              src="/profile.jpg"
              alt="Maheswari"
              className="nav-profile"
            />
            <span>
              Maheswari<span className="logo-dot">.</span>
            </span>
          </Link>

          <div className="nav-links">
            <NavLink to="/" end>
              Home
            </NavLink>

            <NavLink to="/projects">
              Projects
            </NavLink>

            <NavLink to="/about">
              About
            </NavLink>

            <NavLink to="/about#contact">
              Contact
            </NavLink>
          </div>

          <a
            href="/resume.pdf"
            download
            className="nav-resume"
          >
            Resume <span>↓</span>
          </a>

        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>
            © 2026 Maheswari. All rights reserved.
          </p>
          <p>Designed & Developed with passion.</p>
        </footer>

      </div>
    </BrowserRouter>
  );
}

export default App;
