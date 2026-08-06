const express = require("express");
const router = express.Router();

const aiController = require("../controllers/aiController");

router.post("/recommend-movie", aiController.recommendMovie);

module.exports = router;