<script>
  import TrendChart from '$lib/components/TrendChart.svelte';

  let departmentData = $state({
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
  });
</script>

<div class="analytics-page">
  <h2>Aggregated Team Analytics & Trends</h2>
  <p class="privacy-banner">🔒 <strong>Privacy Assured:</strong> Managers view strictly aggregated departmental trends. Individual wellness journals and private habits are never exposed.</p>

  <div class="stats-grid">
    <div class="stat-card">
      <span class="stat-label">Active Participants</span>
      <span class="stat-value">{departmentData.totalActiveEmployees}</span>
    </div>
    <div class="stat-card">
      <span class="stat-label">Participation Rate</span>
      <span class="stat-value">{departmentData.participationRatePercent}%</span>
    </div>
    <div class="stat-card">
      <span class="stat-label">Total Steps (Weekly)</span>
      <span class="stat-value">{departmentData.totalStepsThisWeek.toLocaleString()}</span>
    </div>
    <div class="stat-card">
      <span class="stat-label">Avg Meditation</span>
      <span class="stat-value">{departmentData.averageMeditationMinutes} mins</span>
    </div>
  </div>

  <div class="chart-section">
    <TrendChart title="Engineering Department Engagement Score Trend" data={departmentData.weeklyTrend} />
  </div>
</div>

<style>
  .analytics-page { display: flex; flex-direction: column; gap: 1.5rem; }
  h2 { margin: 0 0 0.25rem 0; font-size: 1.75rem; color: #0f172a; }
  .privacy-banner { background: #fefce8; border: 1px solid #fde047; padding: 0.75rem 1rem; border-radius: 8px; font-size: 0.875rem; color: #854d0e; margin: 0; }
  .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; }
  .stat-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.25rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05); display: flex; flex-direction: column; gap: 0.5rem; }
  .stat-label { font-size: 0.8125rem; color: #64748b; font-weight: 600; }
  .stat-value { font-size: 1.75rem; font-weight: 700; color: #0ea5e9; }
  .chart-section { margin-top: 1rem; }
</style>
