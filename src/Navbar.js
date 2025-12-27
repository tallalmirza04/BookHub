import React from "react";
import { NavLink } from "react-router-dom";
import './styles.css';

const Navbar = () => {
  return (
    <header className="bg-dark text-white text-center py-3">
      <h1>Book Review Hub</h1>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <NavLink className="navbar-brand" to="/"> </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <NavLink className="nav-link" to="/">Home</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/reviews">Reviews</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/suggestions">Suggestions</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/addbook">Add Books</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/login">Login/Signup</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
