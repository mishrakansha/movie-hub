import express from 'express';
import Session from '../models/Session.js';

const router = express.Router();

router.post('/', async (req, res) => {
    const newSession = new Session(req.body);
    await newSession.save();
    res.status(201).json(newSession);
});

export default router;
