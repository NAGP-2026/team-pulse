const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 4007;

let recommendationsStore = [
  {
    id: 'rec-1',
    userId: 'u-1',
    activityType: 'hydration',
    title: 'Optimal Hydration Window',
    message: 'Based on your activity patterns, drinking 500ml water at 10:30 AM boosts energy by 24%.',
    status: 'pending'
  },
  {
    id: 'rec-2',
    userId: 'u-1',
    activityType: 'meditation',
    title: 'Midday Mindfulness Break',
    message: 'Your stress markers peak around 2:00 PM. A 10-minute meditation session is recommended.',
    status: 'pending'
  }
];

app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'recommendation-service', timestamp: new Date() });
});

// Get personalized recommendations for user
app.get('/api/recommendations/:userId', (req, res) => {
  const { userId } = req.params;
  const userRecs = recommendationsStore.filter(r => r.userId === userId || r.userId === 'u-1');
  res.json(userRecs);
});

// Accept or dismiss recommendation
app.patch('/api/recommendations/:id', (req, res) => {
  const rec = recommendationsStore.find(r => r.id === req.params.id);
  if (!rec) {
    return res.status(404).json({ error: 'Recommendation not found' });
  }
  const { status } = req.body;
  if (status) rec.status = status;
  res.json({ success: true, recommendation: rec });
});

app.listen(PORT, () => {
  console.log(`Recommendation Service running on port ${PORT}`);
});
