const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 4003;

let challenges = [
  {
    id: 'c-1',
    title: 'Spring Step Relay Challenge',
    description: 'Reach 70,000 steps collectively per team this week',
    status: 'active',
    activityType: 'steps',
    startDate: '2026-03-01',
    endDate: '2026-03-07',
    participantsCount: 42
  },
  {
    id: 'c-2',
    title: 'Zen Mindful Minutes',
    description: 'Log at least 100 minutes of meditation this month',
    status: 'active',
    activityType: 'meditation',
    startDate: '2026-03-01',
    endDate: '2026-03-31',
    participantsCount: 28
  }
];

let leaderboards = [
  {
    challengeId: 'c-1',
    rankings: [
      { rank: 1, teamName: 'Engineering Alpha', score: 84500, badge: 'Gold' },
      { rank: 2, teamName: 'Product Innovators', score: 76200, badge: 'Silver' },
      { rank: 3, teamName: 'Cloud DevOps Tigers', score: 69800, badge: 'Bronze' }
    ]
  }
];

app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'challenge-service', timestamp: new Date() });
});

// Get all challenges (with optional status filter)
app.get('/api/challenges', (req, res) => {
  const { status, activityType } = req.query;
  let results = challenges;
  if (status) results = results.filter(c => c.status === status);
  if (activityType) results = results.filter(c => c.activityType === activityType);
  res.json(results);
});

// Join challenge
app.post('/api/challenges/:id/join', (req, res) => {
  const challenge = challenges.find(c => c.id === req.params.id);
  if (!challenge) {
    return res.status(404).json({ error: 'Challenge not found' });
  }
  challenge.participantsCount += 1;
  res.json({ success: true, message: `Successfully joined ${challenge.title}`, challenge });
});

// Get leaderboards for a challenge
app.get('/api/challenges/:id/leaderboard', (req, res) => {
  const lb = leaderboards.find(l => l.challengeId === req.params.id);
  if (!lb) {
    return res.json({ challengeId: req.params.id, rankings: [] });
  }
  res.json(lb);
});

app.listen(PORT, () => {
  console.log(`Challenge Service running on port ${PORT}`);
});
