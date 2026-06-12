const express = require('express')
const router = express.Router({mergeParams:true});
const ExpressError = require('../utils/ErrorE.js')
const Review = require('../models/review.js');
const Listing = require("../models/listing.js")
const wrapAsync = require('../utils/wrapAsync.js');
const isLoggedin = require('../middleware.js');
const ReviewsController = require('../controller/reviews.js');

//create reviews
router.post("/", isLoggedin, wrapAsync(ReviewsController.createReviews));

//delete route for reviews
router.delete("/:reviewId", isLoggedin, isLoggedin.isReviewOwner, wrapAsync(ReviewsController.destroyReviews));

module.exports = router;