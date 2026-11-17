const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 4006;

let notificationLog = [];

app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'notification-service', timestamp: new Date() });
});

// Send notification
app.post('/api/notifications/send', (req, res) => {
  const { userId, type, title, message } = req.body;

  if (!userId || !message) {
    return res.status(400).json({ error: 'Missing userId or message' });
  }

  const notification = {
    id: `notif-${Date.now()}`,
    userId,
    type: type || 'reminder',
    title: title || 'TeamPulse Wellness Update',
    message,
    sentAt: new Date().toISOString(),
    status: 'delivered'
  };

  notificationLog.push(notification);
  console.log('[Notification Dispatched]:', notification);

  res.status(201).json({
    success: true,
    message: 'Notification sent successfully',
    notification
  });
});

// Get notifications for user
app.get('/api/notifications/:userId', (req, res) => {
  const { userId } = req.params;
  res.json(notificationLog.filter(n => n.userId === userId));
});

app.listen(PORT, () => {
  console.log(`Notification Service running on port ${PORT}`);
});
