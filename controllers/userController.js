const Url = require("../models/Url");
 const { nanoid } = require("nanoid");
// CREATE USER
exports.createUser = async (req, res) => {
     const { longUrl } = req.body;
    
        if (!longUrl)  return res.render("index", { shortUrl: null });
    
        const shortId = nanoid(6);
        await Url.create({
                longUrl,
                shortId
            });
             const shortUrl = `http://localhost:5000/${shortId}`;
             
           res.render("index", { shortUrl });
    // try {
    //     const user = await User.create(req.body);
    //     res.status(201).json(user);
    // } catch (error) {
    //     res.status(400).json({ error: error.message });
    // }
};

// GET ALL USERS
exports.getUsers = async (req, res) => {
    const users = await Url.find();
    res.json(users);
};

// GET SINGLE USER
exports.getUser = async (req, res) => {
    const user = await Url.findById(req.params.shortId);
    res.json(user);
};

// UPDATE USER
exports.updateUser = async (req, res) => {
    const updated = await Url.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
};

// DELETE USER
exports.deleteUser = async (req, res) => {
    await Url.findByIdAndDelete(req.params.shortId);
    res.json({ message: "User Deleted" });
};
