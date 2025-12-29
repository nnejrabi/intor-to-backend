import { Post } from "../models/post.model.js";

// Create a post
const createPost = async (req, res) => {
  try {
    const { name, description, age } = req.body; // Extract post details from request body

    // Basic validation
    if (!name || !description || !age) {
      return res.status(400).json({ message: "All fields are required!" });
    }
    // Create new post
    const post = await Post.create({
      name,
      description,
      age,
    });
    res.status(201).json({
      message: "Post created successfully",
      post: post,
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error });
  }
};

export { createPost };
