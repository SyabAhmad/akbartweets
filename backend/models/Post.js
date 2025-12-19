const mongoose = require("mongoose");
const { VALIDATION } = require("../config/constants");

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: false,
    maxlength: VALIDATION.TITLE_MAX_LENGTH,
    trim: true,
  },
  content: {
    type: String,
    required: true,
    maxlength: VALIDATION.POST_MAX_LENGTH,
    trim: true,
  },
  author: {
    type: String,
    required: true,
    minlength: VALIDATION.USERNAME_MIN_LENGTH,
    maxlength: VALIDATION.USERNAME_MAX_LENGTH,
    trim: true,
  },
  type: {
    type: String,
    enum: ['text', 'link', 'image'],
    default: 'text',
  },
  tags: [{
    type: String,
    trim: true,
  }],
  isPublished: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update the updatedAt field before saving
postSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model("Post", postSchema);
