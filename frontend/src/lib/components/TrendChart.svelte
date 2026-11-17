<script>
  let { title = 'Engagement Trend', data = [] } = $props();
</script>

<div class="trend-chart-card">
  <h3>{title}</h3>
  <div class="chart-bars">
    {#each data as item}
      <div class="bar-column">
        <div class="bar-fill" style="height: {item.engagementScore}%" title="{item.week}: {item.engagementScore}%">
          <span class="bar-value">{item.engagementScore}</span>
        </div>
        <span class="bar-label">{item.week}</span>
      </div>
    {/each}
  </div>
</div>

<style>
  .trend-chart-card {
    background: #ffffff;
    border-radius: 12px;
    padding: 1.25rem;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    border: 1px solid #e2e8f0;
  }
  h3 {
    margin: 0 0 1rem 0;
    font-size: 1rem;
    color: #1e293b;
  }
  .chart-bars {
    display: flex;
    justify-content: space-around;
    align-items: flex-end;
    height: 160px;
    padding-top: 1.5rem;
    border-bottom: 2px solid #e2e8f0;
  }
  .bar-column {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 1;
    height: 100%;
    justify-content: flex-end;
  }
  .bar-fill {
    width: 32px;
    background: #0ea5e9;
    border-radius: 6px 6px 0 0;
    position: relative;
    transition: height 0.4s ease;
    display: flex;
    justify-content: center;
  }
  .bar-value {
    position: absolute;
    top: -22px;
    font-size: 0.75rem;
    font-weight: 700;
    color: #0284c7;
  }
  .bar-label {
    margin-top: 0.5rem;
    font-size: 0.75rem;
    color: #64748b;
    font-weight: 600;
  }
</style>
