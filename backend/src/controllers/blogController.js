/**
 * Blog Post Controller
 * Handles blog post-related API requests
 */
import BlogPost from '../models/BlogPost.js';
import { ValidationError, NotFoundError } from '../utils/errors.js';

export const createBlogPost = async (req, res, next) => {
  try {
    const { title, slug, content, excerpt, author, category, tags, featured_image } = req.body;

    if (!title || !slug || !content || !excerpt) {
      throw new ValidationError('Title, slug, content, and excerpt are required');
    }

    const blogPost = await BlogPost.create(req.body);
    res.status(201).json({
      success: true,
      data: blogPost,
      message: 'Blog post created successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getAllBlogPosts = async (req, res, next) => {
  try {
    const { published } = req.query;
    const publishedFilter = published !== 'false';
    const posts = await BlogPost.findAll(publishedFilter);

    res.status(200).json({
      success: true,
      data: posts,
      total: posts.length,
    });
  } catch (error) {
    next(error);
  }
};

export const getBlogPostBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const post = await BlogPost.findBySlug(slug);

    if (!post) {
      throw new NotFoundError('Blog post not found');
    }

    res.status(200).json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

export const getBlogPostById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const post = await BlogPost.findById(id);

    if (!post) {
      throw new NotFoundError('Blog post not found');
    }

    res.status(200).json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

export const updateBlogPost = async (req, res, next) => {
  try {
    const { id } = req.params;
    const post = await BlogPost.findById(id);

    if (!post) {
      throw new NotFoundError('Blog post not found');
    }

    const updatedPost = await BlogPost.update(id, req.body);
    res.status(200).json({
      success: true,
      data: updatedPost,
      message: 'Blog post updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const deleteBlogPost = async (req, res, next) => {
  try {
    const { id } = req.params;
    const post = await BlogPost.findById(id);

    if (!post) {
      throw new NotFoundError('Blog post not found');
    }

    await BlogPost.delete(id);
    res.status(200).json({
      success: true,
      message: 'Blog post deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createBlogPost,
  getAllBlogPosts,
  getBlogPostBySlug,
  getBlogPostById,
  updateBlogPost,
  deleteBlogPost,
};
