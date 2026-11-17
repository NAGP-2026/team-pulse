const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 4004;

let activityEvents = [];

app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'event-tracking-service', timestamp: new Date() });
});

// Record activity completion event
app.post('/api/events/activity', (req, res) => {
  const { userId, habitId, activityType, value, unit } = req.body;
  
  if (!userId || !activityType || value === undefined) {
    return res.status(400).json({ error: 'Missing required activity fields' });
  }

  const event = {
    eventId: `evt-${Date.now()}`,
    userId,
    habitId: habitId || null,
    activityType,
    value,
    unit: unit || 'count',
    timestamp: new Date().toISOString()
  };

  activityEvents.push(event);

  // Simulate publishing to AWS EventBridge & Lambda streak calculation
  console.log('[EventBridge Simulation] Published event:', event);

  res.status(201).json({
    success: true,
    message: 'Activity recorded and event published to EventBridge',
    event
  });
});

// Get recent events
app.get('/api/events', (req, res) => {
  const { userId } = req.query;
  if (userId) {
    return res.json(activityEvents.filter(e => e.userId === userId));
  }
  res.json(activityEvents);
});

app.listen(PORT, () => {
  console.log(`Event Tracking Service running on port ${PORT}`);
});
