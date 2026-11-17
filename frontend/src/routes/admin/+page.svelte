<script>
  let systemStatus = $state([
    { service: 'Identity Service', port: 4001, status: 'Healthy', db: 'RDS PostgreSQL', latency: '12ms' },
    { service: 'Habit Service', port: 4002, status: 'Healthy', db: 'RDS PostgreSQL', latency: '18ms' },
    { service: 'Challenge Service', port: 4003, status: 'Healthy', db: 'RDS PostgreSQL', latency: '15ms' },
    { service: 'Event Tracking Service', port: 4004, status: 'Healthy', db: 'RDS / EventBridge', latency: '9ms' },
    { service: 'Insight Service', port: 4005, status: 'Healthy', db: 'Amazon DynamoDB', latency: '14ms' },
    { service: 'Notification Service', port: 4006, status: 'Healthy', db: 'AWS SES / Lambda', latency: '22ms' }
  ]);
</script>

<div class="admin-page">
  <h2>Admin & Microservice Health Dashboard</h2>
  <p>Monitor AWS ECS Fargate microservice health, API latencies, and database connectivity.</p>

  <div class="table-wrapper">
    <table>
      <thead>
        <tr>
          <th>Microservice</th>
          <th>Port</th>
          <th>Status</th>
          <th>Data Store</th>
          <th>Avg Latency</th>
        </tr>
      </thead>
      <tbody>
        {#each systemStatus as s}
          <tr>
            <td class="service-name">{s.service}</td>
            <td><code>{s.port}</code></td>
            <td><span class="status-badge {s.status.toLowerCase()}">{s.status}</span></td>
            <td>{s.db}</td>
            <td class="latency">{s.latency}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>

<style>
  .admin-page { display: flex; flex-direction: column; gap: 1.5rem; }
  h2 { margin: 0 0 0.25rem 0; font-size: 1.75rem; color: #0f172a; }
  p { margin: 0; color: #64748b; }
  .table-wrapper { background: #fff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
  table { width: 100%; border-collapse: collapse; text-align: left; }
  th { background: #f8fafc; padding: 0.875rem 1rem; font-size: 0.875rem; color: #475569; font-weight: 600; border-bottom: 1px solid #e2e8f0; }
  td { padding: 0.875rem 1rem; border-bottom: 1px solid #f1f5f9; font-size: 0.875rem; color: #1e293b; }
  .service-name { font-weight: 600; }
  .status-badge { background: #dcfce7; color: #16a34a; padding: 0.2rem 0.5rem; border-radius: 9999px; font-size: 0.75rem; font-weight: 600; }
  .latency { font-weight: 700; color: #0ea5e9; }
</style>
