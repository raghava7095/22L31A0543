const Url = require("../models/Url");
const { nanoid } = require("nanoid");
const { Log } = require("../../LoggingMiddleware/logger");
const { body, validationResult } = require('express-validator');

// Validation middleware
const validateUrl = [
  body('originalUrl')
    .trim()
    .notEmpty().withMessage('URL is required')
    .isURL().withMessage('Please provide a valid URL')
    .matches(/^https?:\/\//).withMessage('URL must start with http:// or https://'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false,
        errors: errors.array() 
      });
    }
    next();
  }
];

// Controller to shorten a URL
async function shortenUrl(req, res) {
  try {
    const { originalUrl } = req.body;
    const shortId = nanoid(6);

    const newUrl = await Url.create({ 
      originalUrl, 
      shortId,
      clicks: 0,
      lastAccessed: new Date()
    });

    await Log("backend", "info", "controller", `New URL shortened: ${shortId}`);

    // Get base URL (handles both HTTP and HTTPS)
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    
    res.status(201).json({
      success: true,
      message: "Short URL created successfully",
      data: {
        originalUrl: newUrl.originalUrl,
        shortId: newUrl.shortId,
        shortUrl: `${baseUrl}/${newUrl.shortId}`,
        clicks: newUrl.clicks,
        createdAt: newUrl.createdAt
      }
    });
  } catch (err) {
    await Log("backend", "error", "controller", err.message);
    
    // Handle duplicate key error
    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        error: 'Short URL already exists. Please try again.'
      });
    }
    
    res.status(500).json({ 
      success: false,
      error: "Internal Server Error" 
    });
  }
}

// Controller to redirect using shortId
async function redirectUrl(req, res) {
  try {
    const { shortId } = req.params;
    const url = await Url.findByShortId(shortId);

    if (!url) {
      await Log("backend", "warn", "controller", `ShortId not found: ${shortId}`);
      return res.status(404).json({ 
        success: false,
        error: "URL not found" 
      });
    }

    await Log(
      "backend",
      "info",
      "controller",
      `Redirecting shortId: ${shortId} to ${url.originalUrl}`
    );

    res.redirect(url.originalUrl);
  } catch (err) {
    await Log("backend", "fatal", "controller", err.message);
    res.status(500).json({ 
      success: false,
      error: "Internal Server Error" 
    });
  }
}

module.exports = { 
  shortenUrl, 
  redirectUrl,
  validateUrl
};