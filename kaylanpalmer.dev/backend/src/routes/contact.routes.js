import express from 'express';

const router = express.Router();

router.post('/', async (req, res) => {
    const { name, email, message } = req.body;

    if (!email || !message) {
        return res.status(400).json({ message: 'Invalid payload' });
    }

    // Later:
    // - Send email
    // - Push to queue
    // - Store in DB
    // - AI summarize intent

    res.status(202).json({
        message: 'Message received',
        receivedAt: new Date().toISOString()
    });
});

export default router;
