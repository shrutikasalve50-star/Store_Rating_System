const router = require("express").Router();
const auth = require("../middleware/authmiddleware");
const c = require("../controllers/storecontroller");

router.get("/", auth, c.getStores);
router.post("/", auth, c.createStore);

module.exports = router;