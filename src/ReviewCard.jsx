import React from "react";

const ReviewCard = ({ title, author, rating, description }) => (
  <div className="card h-100 shadow-sm">
    <div className="card-body">
      <h5 className="card-title">{title}</h5>
      <h6 className="card-subtitle mb-2 text-muted">Reviewed by: {author}</h6>
      <p className="card-text">Rating: {rating}</p>
      <p className="card-text">{description}</p>
    </div>
  </div>
);

export default ReviewCard;
