import express from 'express';
import Comment from '../models/Comment.js';

const router = express.Router();

router.get('/', async (req, res) => {
    const { movie_id } = req.query;
    const comments = await Comment.find({ movie_id });
    res.json(comments);
});

export default router;
