const router = require("express").Router();
const { me } = require("./user.controller");
const auth = require("../../utils/authMiddleware");

router.get("/me", auth, me);

module.exports = router;