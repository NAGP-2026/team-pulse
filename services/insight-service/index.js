const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 4005;

// Aggregated analytics data stored in DynamoDB-mock
let departmentAnalytics = {
  department: 'Engineering',
  totalActiveEmployees: 120,
  participationRatePercent: 82.5,
  totalStepsThisWeek: 845000,
  averageMeditationMinutes: 45,
  weeklyTrend: [
    { week: 'W1', engagementScore: 78 },
    { week: 'W2', engagementScore: 82 },
    { week: 'W3', engagementScore: 85 },
    { week: 'W4', engagementScore: 88 }
  ]
};

app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'insight-service', timestamp: new Date() });
});

// Manager analytics endpoint - STRICTLY aggregated metrics, zero personal wellness journals
app.get('/api/insights/manager', (req, res) => {
  res.json({
    privacyNote: 'Aggregated analytics only. Personal wellness logs are anonymized & excluded.',
    analytics: departmentAnalytics
  });
});

// Personal analytics for employee
app.get('/api/insights/personal/:userId', (req, res) => {
  const { userId } = req.params;
  res.json({
    userId,
    personalStats: {
      currentStreakDays: 7,
      completionRate: '92%',
      totalActivitiesLogged: 34,
      badgesEarned: ['Early Bird', 'Consistency Champion', 'Step Master']
    }
  });
});

app.listen(PORT, () => {
  console.log(`Insight Service running on port ${PORT}`);
});
