const router = require("express").Router();
const Event = require("../models/Event"); // change name if your file name is different
const jwt = require("jsonwebtoken");

// Token verify middleware
function verifyToken(req, res, next) {
  const token = req.header("Authorization");
  if (!token) return res.status(401).json("Access Denied");

  try {
    const verified = jwt.verify(token, "secretkey");
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).json("Invalid Token");
  }
}

// Add Event
router.post("/add", verifyToken, async (req, res) => {
  try {
    const newEvent = new Event(req.body);
    const savedEvent = await newEvent.save();
    res.json(savedEvent);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get All Events
router.get("/all", verifyToken, async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    res.json(events);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;