<script>
  let { percentage = 75, size = 120, strokeWidth = 10, label = 'Progress' } = $props();

  let radius = $derived((size - strokeWidth) / 2);
  let circumference = $derived(2 * Math.PI * radius);
  let strokeDashoffset = $derived(circumference - (percentage / 100) * circumference);
</script>

<div class="progress-ring-container" style="width: {size}px; height: {size}px;">
  <svg width={size} height={size}>
    <circle
      stroke="#e2e8f0"
      fill="transparent"
      r={radius}
      cx={size / 2}
      cy={size / 2}
      stroke-width={strokeWidth}
    />
    <circle
      stroke="#0ea5e9"
      fill="transparent"
      r={radius}
      cx={size / 2}
      cy={size / 2}
      stroke-width={strokeWidth}
      stroke-dasharray={circumference}
      stroke-dashoffset={strokeDashoffset}
      stroke-linecap="round"
      style="transition: stroke-dashoffset 0.5s ease;"
    />
  </svg>
  <div class="ring-content">
    <span class="percentage">{percentage}%</span>
    <span class="label">{label}</span>
  </div>
</div>

<style>
  .progress-ring-container {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  svg {
    transform: rotate(-90deg);
  }
  .ring-content {
    position: absolute;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
  }
  .percentage {
    font-size: 1.25rem;
    font-weight: 700;
    color: #0f172a;
  }
  .label {
    font-size: 0.75rem;
    color: #64748b;
  }
</style>
