import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <>
      <nav className="navbar">
        <div className="container">
          <div className="nav-brand">
            <Link to="/">
              <span>Link Shortner</span>
            </Link>
          </div>
          <div className="nav-actions">
            <Link to="/auth" className="btn">
              Signin
            </Link>
          </div>
        </div>
      </nav>

      <main className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>
              Long links, <span>shortned</span> in a single click
            </h1>

            <p>
              Take control of your links. Create short, clean, and memorable
              URLs instantly. Track your analytics and manage everything from a
              streamlined dashboard.
            </p>

            <div className="hero-cta">
              <Link to="/auth" className="btn">
                Get started
              </Link>
              {/* <Link to='/auth'>Get started</Link> */}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
