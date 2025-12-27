import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddBook = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // For displaying books and reviews
  const [books, setBooks] = useState([]);
  const [showBooks, setShowBooks] = useState(false);
  const [fetchingBooks, setFetchingBooks] = useState(false);
  const [fetchError, setFetchError] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !author) {
      setError("Title and Author are required");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await axios.post("http://localhost:5000/api/books", {
        title,
        author,
        genre,
        description,
      });
      alert("Book added successfully!");
      navigate("/");
    } catch (err) {
      setError("Failed to add book. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const fetchBooksAndReviews = async () => {
    setFetchError(null);
    setFetchingBooks(true);
    try {
      // Fetch all books
      const booksRes = await axios.get("http://localhost:5000/api/books");
      // Fetch all reviews
      const reviewsRes = await axios.get("http://localhost:5000/api/reviews");

      const allBooks = booksRes.data;
      const allReviews = reviewsRes.data;

      // Map reviews to books by matching book title (assuming bookName or title is same)
      const booksWithReviews = allBooks.map(book => {
        return {
          ...book,
          reviews: allReviews.filter(review => review.bookName === book.title)
        };
      });

      setBooks(booksWithReviews);
      setShowBooks(true);
    } catch (err) {
      setFetchError("Failed to fetch books and reviews.");
    } finally {
      setFetchingBooks(false);
    }
  };

  return (
    <div className="container my-5">
      <h2>Add a New Book</h2>
      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label htmlFor="title" className="form-label">Book Title *</label>
          <input
            type="text"
            className="form-control"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter book title"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="author" className="form-label">Author *</label>
          <input
            type="text"
            className="form-control"
            id="author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Enter author name"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="genre" className="form-label">Genre</label>
          <input
            type="text"
            className="form-control"
            id="genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            placeholder="Enter genre (optional)"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="description" className="form-label">Description</label>
          <textarea
            className="form-control"
            id="description"
            rows="4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter book description (optional)"
          />
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Adding..." : "Add Book"}
        </button>
      </form>

      <hr className="my-5" />

      <button 
        className="btn btn-info mb-4" 
        onClick={fetchBooksAndReviews} 
        disabled={fetchingBooks}
      >
        {fetchingBooks ? "Loading Books..." : "Show All Books with Reviews"}
      </button>

      {fetchError && <div className="alert alert-danger">{fetchError}</div>}

      {showBooks && (
        <div>
          {books.length === 0 ? (
            <p>No books found.</p>
          ) : (
            books.map((book) => (
              <div key={book._id} className="card mb-3">
                <div className="card-body">
                  <h5 className="card-title">{book.title} by {book.author}</h5>
                  <p><strong>Genre:</strong> {book.genre || "N/A"}</p>
                  <p><strong>Description:</strong> {book.description || "N/A"}</p>

                  <h6>Reviews:</h6>
                  {book.reviews.length === 0 ? (
                    <p>No reviews yet.</p>
                  ) : (
                    <ul>
                      {book.reviews.map((review) => (
                        <li key={review._id}>
                          <strong>{review.reviewerName}:</strong> {review.rating} <br />
                          {review.reviewText}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default AddBook;