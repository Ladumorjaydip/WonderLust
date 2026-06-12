const Listing = require('../models/listing');
const { cloudinary } = require('../config/cloudinary');

module.exports.Index = async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
}

module.exports.renderNewListing = (req, res) => {
    console.log(req.user);
    res.render("listings/new.ejs");
}

module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
        .populate({
            path: 'reviews',
            populate: { path: 'author' }
        })
        .populate('owner');

    if(!listing){
        req.flash("error","Listing you requuest its does not exist..!")
    }
    res.render("listings/show.ejs", { listing });
}

// module.exports.createListing = async (req, res) => {
//     const newListing = new Listing(req.body.listing);
//     newListing.owner = req.user._id;
//     await newListing.save();
//     req.flash("success","new Listing created..!");
//     res.redirect("/listings");
// }

module.exports.createListing = async (req, res) => {
    try {
        const newListing = new Listing(req.body.listing);
        
        if (req.file) {
            newListing.image = {
                url: req.file.path,              // Cloudinary URL
                filename: req.file.filename,     // Cloudinary public_id
            };
        }
        
        newListing.owner = req.user._id;

        await newListing.save();
        req.flash('success', 'Listing created successfully!');
        res.redirect(`/listings/${newListing._id}`);
    } catch (error) {
        console.error(error);
        req.flash('error', 'Failed to create listing');
        res.redirect('/listings');
    }
};

module.exports.rendereditListing = async (req, res) => {

    let { id } = req.params;
    const listing = await Listing.findById(id);
    
    let oriurl = listing.image.url;

   oriurl = oriurl.replace("/upload","/upload/h_300,w_250");

   console.log(oriurl);
    res.render("listings/edit.ejs", { listing ,oriurl});

}

// module.exports.editListing = async (req, res) => {
//     let { id } = req.params;
//     let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
//     if (!listing) {
//         req.flash("error", "Listing you requested does not exist..!");
//         return res.redirect("/listings");
//     }
//     req.flash("success", "Listing updated..!");
//     res.redirect(`/listings/${id}`);
// }

module.exports.updateListing = async (req, res) => {
    try {
        let listing = await Listing.findById(req.params.id);

        // Update image if a new file was uploaded
        if (req.file) {
            // Optional: Delete old image from Cloudinary
            if (listing.image.filename) {
                await cloudinary.uploader.destroy(listing.image.filename);
            }
            
            listing.image = {
                url: req.file.path,
                filename: req.file.filename,
            };
        }

        // Update other fields
        listing.title = req.body.listing.title;
        listing.description = req.body.listing.description;
        listing.price = req.body.listing.price;
        listing.location = req.body.listing.location;
        listing.country = req.body.listing.country;

        await listing.save();
        req.flash('success', 'Listing updated successfully!');
        res.redirect(`/listings/${listing._id}`);
    } catch (error) {
        req.flash('error', 'Failed to update listing');
        res.redirect(`/listings/${req.params.id}/edit`);
    }
};

// module.exports.destroyListing = async (req, res) => {
//     let { id } = req.params;
//     let deleteListing = await Listing.findByIdAndDelete(id);
//     console.log(deleteListing);
//     req.flash("success","Listing Deleted..!");
//     res.redirect("/listings");
// }

module.exports.deleteListing = async (req, res) => {
    try {
        let listing = await Listing.findByIdAndDelete(req.params.id);

        // Delete image from Cloudinary
        if (listing.image.filename) {
            await cloudinary.uploader.destroy(listing.image.filename);
        }

        req.flash('success', 'Listing deleted successfully!');
        res.redirect('/listings');
    } catch (error) {
        req.flash('error', 'Failed to delete listing');
        res.redirect(`/listings/${req.params.id}`);
    }
};

// router.get("/testListing",async (req,res)=>{
//     let sampleListing = new Listing({
//         title:"my villa",
//         description:"by the beach",
//         price:1200,
//         location:"calnugut goa",
//         country:"India",
//     });

//     await sampleListing.save();
//     console.log("sample was saved");
//     res.send("successful testing");
// });

//Reviews
//post route 