// const express = require("express");
// const mongoose = require("mongoose");
// const { nanoid } = require("nanoid");
// const Url = require("./models/User");

// const app = express();
// app.use(express.json());

// // MongoDB Connection
// mongoose.connect("mongodb+srv://anup:Anup%40123@cluster0.iq7y4xo.mongodb.net/crud?retryWrites=true&w=majority")
// .then(() => console.log("MongoDB Connected ✔️"))
// .catch((err) => console.log(err));

// // POST Route → Create Short URL
// app.post("/shorten", async (req, res) => {

//     const { longUrl } = req.body;

//     if (!longUrl) return res.status(400).json({ message: "URL required!" });

//     const shortId = nanoid(6);

//     await Url.create({
//         longUrl,
//         shortId
//     });

//     res.json({
//         shortUrl: `http://localhost:5000/${shortId}`
//     });
// });
// app.get("/:shortId", async (req, res) => {
//     const { shortId } = req.params;

//     const urlData = await Url.findOne({ shortId });

//     if (!urlData) {
//         return res.status(404).json({ message: "Short URL not found" });
//     }

//     res.redirect(urlData.longUrl);
// });

// app.listen(5000, () => {
//     console.log("Server is running on port 5000 🚀");
// });
////
const express = require("express");
const session = require("express-session");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const Url = require("./models/Url");
// Middleware
const app = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(
    session({
        secret: "mysecretkey",
        resave: false,
        saveUninitialized: false
    })
);

// MongoDB Connection
connectDB();
  app.get("/", (req, res) => {
    res.render("index", { shortUrl: null });
});
 app.use("/", authRoutes);
// Routes
app.use("/api", userRoutes);
///////
app.get("/:shortId", async (req, res) => {
    const url = await Url.findOne({ shortId: req.params.shortId });
    res.redirect(url.longUrl);
});

// Server Start
app.listen(5000, () => {
    console.log("Server Running on port 5000");
});
