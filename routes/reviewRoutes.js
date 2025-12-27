const express = require('express');
const router = express.Router();
const Review = require('../models/Review');

// POST /api/reviews - create a new review
router.post('/', async (req, res) => {
  try {
    const newReview = new Review(req.body);
    await newReview.save();
    res.status(201).json({ message: 'Review submitted' });
  } catch (error) {
    console.error("Failed to submit review:", error.message);
    res.status(500).json({ error: 'Failed to submit review' });
  }
});

// GET /api/reviews - fetch all reviews
router.get('/', async (req, res) => {
  try {
    const reviews = await Review.find();
    res.json(reviews);
  } catch (error) {
    console.error("Failed to fetch reviews:", error.message);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

module.exports = router;
