require("dotenv").config();
const express = require("express");
const session = require("express-session");
const connectDB = require("./config/db");
const urlRoutes = require("./routes/urlRoutes");
const authRoutes = require("./routes/authRoutes");
const { redirectToLongUrl } = require("./controllers/urlController");

for (const name of ["MONGO_URI", "SESSION_SECRET"]) {
    if (!process.env[name]) {
        console.error(`Missing ${name}. Copy .env.example to .env and fill it in.`);
        process.exit(1);
    }
}

const app = express();
const PORT = process.env.PORT || 5000;

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: { httpOnly: true, sameSite: "lax" }
    })
);

app.get("/", (req, res) => res.render("index", { shortUrl: null, error: null }));
app.use("/", authRoutes);
app.use("/api", urlRoutes);
app.get("/:shortId", redirectToLongUrl);

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).send("Something went wrong. Please try again.");
});

connectDB().then(() => {
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
});
