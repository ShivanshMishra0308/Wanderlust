const express = require("express");    
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const { validateReview, isLoggedIn , isReviewAuthor } = require("../middleware.js");
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const reviewControllers = require("../controllers/reviews.js");

// review created Route
router.post("/",isLoggedIn, validateReview, wrapAsync(reviewControllers.createReview));
// delete review route
router.delete("/:reviewId",isLoggedIn, isReviewAuthor, wrapAsync(reviewControllers.destroyReview));

module.exports = router;