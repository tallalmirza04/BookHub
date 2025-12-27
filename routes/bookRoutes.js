const express = require('express');
const router = express.Router();
const Book = require('../models/Book');
const Review = require('../models/Review');

// POST /api/books - add a new book
router.post('/', async (req, res) => {
  try {
    const newBook = new Book(req.body);
    await newBook.save();
    res.status(201).json({ message: 'Book added' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add book' });
  }
});

// GET /api/books - get all books
router.get('/', async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch books' });
  }
});

// GET /api/books/withreviews - get all books along with their reviews
router.get('/withreviews', async (req, res) => {
  try {
    const books = await Book.find();

    // For each book, find related reviews by matching book name or id
    // Adjust according to your schema: here, assume reviews have a 'bookName' field matching Book's 'title'
    const booksWithReviews = await Promise.all(
      books.map(async (book) => {
        const reviews = await Review.find({ bookName: book.title });
        return { ...book.toObject(), reviews };
      })
 );

    res.json(booksWithReviews);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch books with reviews' });
  }
});

module.exports = router;