const express = require("express");
const router = express.Router();
const { shortenUrl, redirectUrl, validateUrl } = require("../controllers/urlController");

// POST /shorten - Create short URL
router.post("/shorten", validateUrl, shortenUrl);

// GET /:shortId - Redirect to original URL
router.get("/:shortId", redirectUrl);

module.exports = router;