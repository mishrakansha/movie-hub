import express from 'express';
import Theater from '../models/Theater.js';

const router = express.Router();

router.get('/', async (req, res) => {
    const theaters = await Theater.find();
    res.json(theaters);
});

export default router;
