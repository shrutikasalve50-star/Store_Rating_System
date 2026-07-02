const router = require("express").Router();
const auth = require("../middleware/authmiddleware");
const c = require("../controllers/ratingcontroller");

router.post("/", auth, c.addRating);

module.exports = router;