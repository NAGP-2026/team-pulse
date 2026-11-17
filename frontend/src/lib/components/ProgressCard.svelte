<script>
  let { title = 'Daily Goal', current = 1500, target = 2000, unit = 'ml', streak = 5 } = $props();

  let percentage = $derived(Math.min(Math.round((current / target) * 100), 100));
</script>

<div class="progress-card">
  <div class="card-header">
    <h3>{title}</h3>
    <span class="streak-badge">🔥 {streak} Day Streak</span>
  </div>
  <div class="card-body">
    <div class="metric-display">
      <span class="current">{current}</span>
      <span class="target">/ {target} {unit}</span>
    </div>
    <div class="progress-bar-bg">
      <div class="progress-bar-fill" style="width: {percentage}%"></div>
    </div>
  </div>
</div>

<style>
  .progress-card {
    background: #ffffff;
    border-radius: 12px;
    padding: 1.25rem;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    border: 1px solid #e2e8f0;
  }
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.75rem;
  }
  .card-header h3 {
    margin: 0;
    font-size: 1rem;
    color: #1e293b;
  }
  .streak-badge {
    background: #fff7ed;
    color: #c2410c;
    padding: 0.25rem 0.5rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 600;
  }
  .metric-display {
    margin-bottom: 0.5rem;
  }
  .current {
    font-size: 1.5rem;
    font-weight: 700;
    color: #0ea5e9;
  }
  .target {
    font-size: 0.875rem;
    color: #64748b;
  }
  .progress-bar-bg {
    background: #f1f5f9;
    height: 8px;
    border-radius: 4px;
    overflow: hidden;
  }
  .progress-bar-fill {
    background: #0ea5e9;
    height: 100%;
    transition: width 0.3s ease;
  }
</style>
