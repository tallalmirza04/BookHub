import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";  // Import Link to navigate

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/reviews");
        setReviews(response.data);
        setError(null);
      } catch (err) {
        setError("Failed to load reviews.");
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  if (loading) return <p>Loading reviews...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="container my-4">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-column flex-md-row">
        <h2>Book Reviews</h2>
        <Link to="/givereview" className="btn btn-primary">
          Give Review
        </Link>
      </div>

      {reviews.length === 0 ? (
        <p className="text-center">No reviews available.</p>
      ) : (
        <div className="row g-4">
          {reviews.map((review) => (
            <div
              className="col-md-6 col-lg-4"
              key={review._id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "1rem",
                backgroundColor: "#f9f9f9",
              }}
            >
              <h5>{review.bookName}</h5>
              <p>
                <strong>Reviewer:</strong> {review.reviewerName}
              </p>
              <p>
                <strong>Rating:</strong> {review.rating}
              </p>
              <p>{review.reviewText}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Reviews;
