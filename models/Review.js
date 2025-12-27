const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  bookName: { type: String, required: true },
  reviewerName: { type: String, required: true },
  rating: { type: String, required: true },
  reviewText: { type: String }
});

module.exports = mongoose.model('Review', reviewSchema);
