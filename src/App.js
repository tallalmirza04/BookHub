import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import Footer from "./Footer";
import './styles.css';

import Home from "./Home";
import AddBook from "./AddBook";
import GiveReview from "./GiveReview";
import Login from "./Login";
import Signup from "./Signup";
import Reviews from "./Reviews";
import Suggestions from "./Suggestions";

function App() {
  return (
    <Router>
      <Navbar />
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/addbook" element={<AddBook />} />
          <Route path="/givereview" element={<GiveReview />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/suggestions" element={<Suggestions />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
