import React from "react";
import ReviewCard from './ReviewCard'; 

import './styles.css';


const Suggestions = () => {
  const topRated = [
    {
      title: "Harry Potter",
      author: "J.K. Rowling",
      rating: "★★★★★",
      description: "A young boy discovers he's a wizard and enters a magical world full of secrets and adventure."
    },
    {
      title: "Pir-e-Kamil",
      author: "Umera Ahmed",
      rating: "★★★★★",
      description: "A transformative journey of faith, love, and redemption through two contrasting lives."
    },
  ];

  const recentlyReviewed = [
    {
      title: "Goodbye, Mr. Chips",
      author: "James Hilton",
      rating: "★★☆☆☆",
      description: "The heartwarming life story of a beloved schoolteacher and his timeless impact on students."
    },
    {
      title: "Zaviya",
      author: "Ashfaq Ahmed",
      rating: "★★★★☆",
      description: "A soulful collection of life lessons and deep reflections shared in a conversational style."
    },
  ];

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-center">Top Rated Books</h2>
      <div className="row g-4 mb-5">
        {topRated.map((book, idx) => (
          <div className="col-md-6 col-lg-4" key={idx}>
            <ReviewCard {...book} />
          </div>
        ))}
      </div>

      <h2 className="mb-4 text-center">Recently Reviewed Books</h2>
      <div className="row g-4">
        {recentlyReviewed.map((book, idx) => (
          <div className="col-md-6 col-lg-4" key={idx}>
            <ReviewCard {...book} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Suggestions;
