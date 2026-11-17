const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 4002;

// In-memory mock database for habits
let habits = [
  { id: 'h-1', userId: 'u-1', title: 'Daily Hydration (2L)', type: 'hydration', isShared: true, target: 2000, unit: 'ml', streak: 5 },
  { id: 'h-2', userId: 'u-1', title: 'Mindfulness Meditation', type: 'meditation', isShared: false, target: 15, unit: 'minutes', streak: 3 },
  { id: 'h-3', userId: 'u-1', title: '10,000 Steps Walk', type: 'steps', isShared: true, target: 10000, unit: 'steps', streak: 7 }
];

app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'habit-service', timestamp: new Date() });
});

// Get user habits (personal & shared)
app.get('/api/habits', (req, res) => {
  const { userId } = req.query;
  if (userId) {
    return res.json(habits.filter(h => h.userId === userId || h.isShared));
  }
  res.json(habits);
});

// Create habit
app.post('/api/habits', (req, res) => {
  const { userId, title, type, isShared, target, unit } = req.body;
  const newHabit = {
    id: `h-${Date.now()}`,
    userId: userId || 'u-1',
    title,
    type: type || 'general',
    isShared: isShared ?? true,
    target: target || 1,
    unit: unit || 'count',
    streak: 0
  };
  habits.push(newHabit);
  res.status(201).json(newHabit);
});

// Update habit streak or details
app.patch('/api/habits/:id', (req, res) => {
  const habit = habits.find(h => h.id === req.params.id);
  if (!habit) {
    return res.status(404).json({ error: 'Habit not found' });
  }
  Object.assign(habit, req.body);
  res.json(habit);
});

app.listen(PORT, () => {
  console.log(`Habit Service running on port ${PORT}`);
});
