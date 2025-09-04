const mongoose = require("mongoose");

const urlSchema = new mongoose.Schema({
  originalUrl: { 
    type: String, 
    required: [true, 'Original URL is required'],
    trim: true
  },
  shortId: { 
    type: String, 
    required: [true, 'Short ID is required'],
    unique: true,
    index: true
  },
  createdAt: { 
    type: Date, 
    default: Date.now,
    expires: '30d' // Auto-delete after 30 days
  },
  clicks: {
    type: Number,
    default: 0
  },
  lastAccessed: {
    type: Date,
    default: Date.now
  }
});

// Pre-save hook to ensure URL has http/https
urlSchema.pre('save', function(next) {
  if (this.originalUrl && !this.originalUrl.startsWith('http')) {
    this.originalUrl = 'https://' + this.originalUrl;
  }
  next();
});

// Static method to find by shortId and update stats
urlSchema.statics.findByShortId = async function(shortId) {
  return this.findOneAndUpdate(
    { shortId },
    { 
      $inc: { clicks: 1 },
      $set: { lastAccessed: Date.now() }
    },
    { new: true }
  );
};

module.exports = mongoose.model("Url", urlSchema);