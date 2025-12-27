import React, { useState } from "react";
import axios from "axios";

const GiveReview = () => {
  const [bookName, setBookName] = useState('');
  const [reviewerName, setReviewerName] = useState('');
  const [rating, setRating] = useState('★★★★★');
  const [reviewText, setReviewText] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // send post request with data
      await axios.post('http://localhost:5000/api/reviews', {
  bookName,
  reviewerName,
  rating,
  reviewText,
});
      alert("Review submitted!");
    } catch (error) {
      alert("Failed to submit review.");
    }
  };

  return (
    <div className="container my-5">
      <h2>Give a Review</h2>
      <form className="review-form" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="bookName" className="form-label">Book Name</label>
          <input
            type="text"
            className="form-control"
            id="bookName"
            placeholder="Enter book name"
            value={bookName}
            onChange={(e) => setBookName(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="reviewerName" className="form-label">Your Name</label>
          <input
            type="text"
            className="form-control"
            id="reviewerName"
            placeholder="Enter your name"
            value={reviewerName}
            onChange={(e) => setReviewerName(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="rating" className="form-label">Rating</label>
          <select
            className="form-select"
            id="rating"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option>★★★★★</option>
            <option>★★★★☆</option>
            <option>★★★☆☆</option>
            <option>★★☆☆☆</option>
            <option>★☆☆☆☆</option>
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="reviewText" className="form-label">Review</label>
          <textarea
            className="form-control"
            id="reviewText"
            rows="4"
            placeholder="Write your review"
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary">Submit Review</button>
      </form>
    </div>
  );
};

export default GiveReview;
