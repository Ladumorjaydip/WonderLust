const Listing = require('../models/listing.js');
const Review = require('../models/review.js');


module.exports.createReviews =async (req,res)=>{
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    console.log("New review created:", newReview);

    listing.reviews.push(newReview);
    await newReview.save();   
    await listing.save();
    console.log("Listing updated with review");
    req.flash("success","new Review created..!");
    res.redirect(`/listings/${req.params.id}`);
}

module.exports.destroyReviews = async (req, res) => {
    const { id, reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);
    req.flash("success","Review Deleted Successfully..!");
    res.redirect(`/listings/${id}`);
}