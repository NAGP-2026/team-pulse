<script>
  let { rankings = [] } = $props();
</script>

<div class="leaderboard-wrapper">
  <table>
    <thead>
      <tr>
        <th>Rank</th>
        <th>Team / Department</th>
        <th>Score</th>
        <th>Badge</th>
      </tr>
    </thead>
    <tbody>
      {#each rankings as row}
        <tr>
          <td>
            <span class="rank-badge rank-{row.rank}">#{row.rank}</span>
          </td>
          <td class="team-name">{row.teamName}</td>
          <td class="score">{row.score.toLocaleString()} pts</td>
          <td><span class="badge {row.badge.toLowerCase()}">{row.badge}</span></td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<style>
  .leaderboard-wrapper {
    background: #ffffff;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    overflow: hidden;
    border: 1px solid #e2e8f0;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
  }
  th {
    background: #f8fafc;
    padding: 0.875rem 1rem;
    font-size: 0.875rem;
    color: #475569;
    font-weight: 600;
    border-bottom: 1px solid #e2e8f0;
  }
  td {
    padding: 0.875rem 1rem;
    border-bottom: 1px solid #f1f5f9;
    font-size: 0.875rem;
    color: #1e293b;
  }
  tr:last-child td {
    border-bottom: none;
  }
  .rank-badge {
    font-weight: 700;
  }
  .rank-1 { color: #d97706; }
  .rank-2 { color: #64748b; }
  .rank-3 { color: #b45309; }
  .team-name {
    font-weight: 600;
  }
  .score {
    font-weight: 700;
    color: #0ea5e9;
  }
  .badge {
    padding: 0.2rem 0.5rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 600;
  }
  .badge.gold { background: #fef3c7; color: #d97706; }
  .badge.silver { background: #f1f5f9; color: #475569; }
  .badge.bronze { background: #ffedd5; color: #c2410c; }
</style>
