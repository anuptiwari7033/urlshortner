const Url = require("../models/Url");
const { nanoid } = require("nanoid");

const isHttpUrl = (value) => {
    try {
        return ["http:", "https:"].includes(new URL(value).protocol);
    } catch {
        return false;
    }
};

exports.createShortUrl = async (req, res, next) => {
    try {
        const longUrl = String(req.body?.longUrl || "").trim();
        if (!isHttpUrl(longUrl)) {
            return res.status(400).render("index", {
                shortUrl: null,
                error: "Enter a full link that starts with http:// or https://"
            });
        }

        const { shortId } = await Url.create({ longUrl, shortId: nanoid(6) });
        const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get("host")}`;
        res.render("index", { shortUrl: `${baseUrl}/${shortId}`, error: null });
    } catch (error) {
        next(error);
    }
};

exports.redirectToLongUrl = async (req, res, next) => {
    try {
        const url = await Url.findOne({ shortId: req.params.shortId });
        if (!url) return res.status(404).send("Short link not found");
        res.redirect(url.longUrl);
    } catch (error) {
        next(error);
    }
};
