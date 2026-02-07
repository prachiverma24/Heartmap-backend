const express = require('express');
const router = express.Router({ mergeParams: true });
const Donation = require('../models/Donation');
const Story = require('../models/Story');

// We'll access isMongoDBConnected from server.js via require cache (safe fallback)
let isMongoDBConnected = false;
try {
  const server = require('../server');
  isMongoDBConnected = server.isMongoDBConnected;
} catch (e) {
  // ignore; server may not export that flag
}

// GET /api/stories/:storyId/donations/recent?limit=10
router.get('/recent', async (req, res) => {
  const { storyId } = req.params;
  const limit = Math.min(parseInt(req.query.limit || '10', 10), 50);
  try {
    if (isMongoDBConnected) {
      const donations = await Donation.find({ storyId })
        .sort({ createdAt: -1 })
        .limit(limit)
        .lean()
        .exec();
      return res.json(donations);
    }

    // Demo mode: use in-memory storage from server.js
    const server = require('../server');
    const inMemoryDonations = server.inMemoryDonations || [];
    const donations = inMemoryDonations
      .filter(d => d.storyId === storyId)
      .sort((a, b) => new Date(b.createdAt || b.date || 0) - new Date(a.createdAt || a.date || 0))
      .slice(0, limit);
    return res.json(donations);
  } catch (err) {
    console.error('Error GET recent donations', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/stories/:storyId/donations
router.post('/', async (req, res) => {
  const { storyId } = req.params;
  const { donorName, amount, message, anonymous, userId, email } = req.body;
  if (!amount || Number(amount) <= 0) return res.status(400).json({ error: 'Invalid amount' });

  try {
    if (isMongoDBConnected) {
      const donation = new Donation({
        storyId,
        userId,
        donorName: donorName || '',
        email: email || '',
        amount: Number(amount),
        message: message || '',
        anonymous: !!anonymous
      });
      await donation.save();

      // update story totals (best-effort)
      try { await Story.findByIdAndUpdate(storyId, { $inc: { totalDonations: Number(amount) } }); } catch (e) { /* non-fatal */ }

      return res.status(201).json(donation);
    }

    // Demo mode
    const server = require('../server');
    const inMemoryDonations = server.inMemoryDonations || [];
    const donation = {
      _id: String(Date.now()),
      storyId,
      userId: userId || null,
      donorName: donorName || '',
      email: email || '',
      amount: Number(amount),
      message: message || '',
      anonymous: !!anonymous,
      createdAt: new Date().toISOString()
    };
    inMemoryDonations.push(donation);

    // update in-memory story total
    const inMemoryStories = server.inMemoryStories || [];
    const story = inMemoryStories.find(s => s._id === storyId);
    if (story) story.totalDonations = (story.totalDonations || 0) + Number(amount);

    return res.status(201).json(donation);
  } catch (err) {
    console.error('Error POST donation', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
