require("dotenv").config();
// console.log(process.env);
const express = require("express");
const mongoose = require("mongoose");
const app = express();
const Listing = require("./models/listing.js")
const path = require("path");
const mongourl = "mongodb://127.0.0.1:27017/wanderlust";
const methodOverride = require("method-override")
const ejsMate = require("ejs-mate");
const ExpressError = require('./utils/ErrorE.js')
const wrapAsync = require('./utils/wrapAsync.js');
const Review = require('./models/review.js');
const session = require("express-session")
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

const listings = require("./routes/listing.js");
const reviews = require("./routes/review.js");
const userRoutes = require('./routes/user.js');

async function main() {
    await mongoose.connect(mongourl)

}

main().then((res) => {
    console.log("the db connected..")
}).catch((err) => {
    console.log(err)
})



//for ejs
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, "/public")))

const sessionOption = {
    secret: process.env.SESSION_SECREAT,
    resave: false,
    saveUninitialized:true,
    cookie :{

        expires: Date.now()+ 1000 * 60 * 60* 24 * 3,
        maxAge: 1000 * 60 * 60 * 24 * 3,
        httpOnly: true,
    }
}

app.use(session(sessionOption));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user
    next();
});

app.get("/", (req, res) => {
    res.send(" the get req is working ..")
})

//
app.get("/demouser", async (req, res) => {
    try {
        let fakeuser = new User({
            email: "jay@gmail.com",
            username: "jaydip"
        });
        let registerUser = await User.register(fakeuser, "helloworld");
        res.send(registerUser);
    } catch (e) {
        res.send(e.message);
    }
})

//for router 
app.use("/listings", listings);
app.use("/listings/:id/reviews", reviews);
app.use("/", userRoutes);

app.get('/favicon.ico', (req, res) => res.status(204).end());

app.all("*", (req, res, next) => {
    next(new ExpressError(404, 'page not found..!'));
})

app.use((err, req, res, next) => {
    console.error(err);
    let { status = 500, message = "Something went wrong!" } = err;
    res.render("error.ejs",{message});
});
const port = process.env.PORT
app.listen(port, (req, res) => {
    console.log("server working");
})
