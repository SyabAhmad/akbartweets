const express = require("express");
const router = express.Router();
const { getPosts, createPost } = require("../controllers/postController");

// Get all posts
router.get("/", getPosts);

// Create a new post
router.post("/", createPost);

module.exports = router;
