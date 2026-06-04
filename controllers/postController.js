const Post = require("../models/Post");

exports.createPost = async (req, res) => {
  try {

    const post = await Post.create(req.body);

    res.status(201).json(post);

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

exports.getPosts = async (req, res) => {
  try {

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const posts = await Post.find()
      .populate("author")
      .sort("-createdAt")
      .skip(skip)
      .limit(limit);

    res.status(200).json(posts);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.getPostById = async (req, res) => {
  try {

    const post = await Post.findById(req.params.id)
      .populate("author");

    res.status(200).json(post);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.updatePost = async (req, res) => {
  try {

    const post = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    res.status(200).json(post);

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

exports.deletePost = async (req, res) => {
  try {

    await Post.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Post deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.likePost = async (req, res) => {
  try {

    const post = await Post.findById(req.params.id);

    post.likes += 1;

    await post.save();

    res.status(200).json(post);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};