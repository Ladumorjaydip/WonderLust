function isLoggedin(req, res, next) {
    req.session.redirectUrl = req.originalUrl;
    if (!req.isAuthenticated()) {
        req.flash('error', 'You must be logged in to create listings');
        return res.redirect('/login');
    }
    next();
}

const saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
        delete req.session.redirectUrl;
    }
    next();
};

const Listing = require('./models/listing');
const Review = require('./models/review');

const isOwner = async (req, res, next) => {
    try {
        const { id } = req.params;
        const listing = await Listing.findById(id);
        if (!listing) {
            req.flash('error', 'Listing not found');
            return res.redirect('/listings');
        }
        if (!req.isAuthenticated() || String(listing.owner) !== String(req.user._id)) {
            req.flash('error', 'You do not have permission to do that');
            return res.redirect(`/listings/${id}`);
        }
        next();
    } catch (err) {
        next(err);
    }
};

module.exports = isLoggedin;
module.exports.saveRedirectUrl = saveRedirectUrl;
module.exports.isOwner = isOwner;

const isReviewOwner = async (req, res, next) => {
    try {
        const { reviewId, id } = req.params;
        const review = await Review.findById(reviewId);
        if (!review) {
            req.flash('error', 'Review not found');
            return res.redirect(`/listings/${id}`);
        }
        if (!req.isAuthenticated() || String(review.author) !== String(req.user._id)) {
            req.flash('error', 'You do not have permission to do that');
            return res.redirect(`/listings/${id}`);
        }
        next();
    } catch (err) {
        next(err);
    }
};

module.exports.isReviewOwner = isReviewOwner;
