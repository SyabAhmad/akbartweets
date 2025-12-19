const Post = require("../models/Post");
const { VALIDATION } = require("../config/constants");

// Get all posts
exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find({ isPublished: true }).sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new post
exports.createPost = async (req, res) => {
  const { title, content, author, type, tags } = req.body;

  // Validation
  if (!content || !author) {
    return res.status(400).json({ message: "Content and author are required" });
  }

  if (content.length > VALIDATION.POST_MAX_LENGTH) {
    return res.status(400).json({
      message: `Post content cannot exceed ${VALIDATION.POST_MAX_LENGTH} characters`,
    });
  }

  if (author.length < VALIDATION.USERNAME_MIN_LENGTH ||
      author.length > VALIDATION.USERNAME_MAX_LENGTH) {
    return res.status(400).json({
      message: `Author name must be between ${VALIDATION.USERNAME_MIN_LENGTH} and ${VALIDATION.USERNAME_MAX_LENGTH} characters`,
    });
  }

  if (title && title.length > VALIDATION.TITLE_MAX_LENGTH) {
    return res.status(400).json({
      message: `Title cannot exceed ${VALIDATION.TITLE_MAX_LENGTH} characters`,
    });
  }

  const post = new Post({
    title: title?.trim(),
    content: content.trim(),
    author: author.trim(),
    type: type || 'text',
    tags: tags || [],
  });

  try {
    const newPost = await post.save();
    res.status(201).json(newPost);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
