const express = require('express')
const router = express.Router();
const ExpressError = require('../utils/ErrorE.js')
const listingSchema = require('../schema.js');
const Listing = require("../models/listing.js")
const wrapAsync = require('../utils/wrapAsync.js');
const isLoggedin = require('../middleware.js');
const listingController = require('../controller/listing.js');
const { upload } = require('../config/cloudinary');
//validate our schema for serverside..

const validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
    if (error) {
        return next(new ExpressError(400, error.details[0].message));
    }
    next();
};
//index route..
router
    .route("/")
    .get(wrapAsync(listingController.Index))
    .post(isLoggedin, upload.single("listing[image]"), validateListing, wrapAsync(listingController.createListing))
//new route
router.get("/new",isLoggedin,listingController.renderNewListing)

router
    .route("/:id")
    .get(wrapAsync(listingController.showListing))
    .put(isLoggedin, isLoggedin.isOwner, upload.single("listing[image]"), validateListing, wrapAsync(listingController.updateListing))
    .delete(isLoggedin, isLoggedin.isOwner, wrapAsync(listingController.deleteListing));

router.get("/:id/edit", isLoggedin, isLoggedin.isOwner, wrapAsync(listingController.rendereditListing));


module.exports = router;