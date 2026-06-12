const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const mongourl = process.env.MONGODB_URI;

main().then((res) => {
    console.log("the db connected..")
}).catch((err) => {
    console.log(err)
})

async function main() {
    await mongoose.connect(mongourl)

}

const initDB = async () => {
    // Get first user from database
    const owner = await User.findOne({});
    
    if (!owner) {
        console.log("No users found in database. Please create a user first.");
        return;
    }

    const ownerId = owner._id;
    const ownerUsername = owner.username;

    // support both `module.exports = sampleListings` and `module.exports = { data: sampleListings }`
    const sampleListings = Array.isArray(initData) ? initData : initData.data || [];

    const transformed = sampleListings.map((s, index) => ({
        title: s.title,
        description: (s.description || s.discription || "") + `\n\nListed by: ${ownerUsername}`,
        image: {
            url: (s.image && (s.image.url || s.image)) || s.img || "",
            filename: (s.image && s.image.filename) ? s.image.filename : "listingimage"
        },
        price: s.price,
        location: s.location,
        country: s.country,
        owner: ownerId
    }));

    await Listing.deleteMany({});
    await Listing.insertMany(transformed);
    console.log("data was initialized successfully");
}

initDB().then(() => {
    console.log("Database seeding completed");
    mongoose.connection.close();
}).catch((err) => {
    console.log("Error during seeding:", err);
    mongoose.connection.close();
});