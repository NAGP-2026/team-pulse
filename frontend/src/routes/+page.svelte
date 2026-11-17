<script>
  import ProgressCard from '$lib/components/ProgressCard.svelte';
  import ProgressRing from '$lib/components/ProgressRing.svelte';
  import LeaderboardTable from '$lib/components/LeaderboardTable.svelte';

  // Reactive state using Svelte 5 $state rune
  let habits = $state([
    { id: 'h-1', title: 'Daily Hydration (2L)', current: 1750, target: 2000, unit: 'ml', streak: 5 },
    { id: 'h-2', title: '10,000 Steps Walk', current: 8400, target: 10000, unit: 'steps', streak: 7 },
    { id: 'h-3', title: 'Mindfulness Meditation', current: 15, target: 15, unit: 'mins', streak: 3 }
  ]);

  let rankings = $state([
    { rank: 1, teamName: 'Engineering Alpha', score: 84500, badge: 'Gold' },
    { rank: 2, teamName: 'Product Innovators', score: 76200, badge: 'Silver' },
    { rank: 3, teamName: 'Cloud DevOps Tigers', score: 69800, badge: 'Bronze' }
  ]);

  let overallPercentage = $state(82);

  function logActivity(habitId) {
    habits = habits.map(h => {
      if (h.id === habitId) {
        const increment = h.unit === 'ml' ? 250 : h.unit === 'steps' ? 1000 : 5;
        const newCurrent = Math.min(h.current + increment, h.target * 1.5);
        return { ...h, current: newCurrent };
      }
      return h;
    });
  }
</script>

<div class="dashboard-page">
  <div class="welcome-banner">
    <div>
      <h2>Welcome back, Alice! 👋</h2>
      <p>You are on a <strong>7-day active streak</strong>. Keep up the momentum!</p>
    </div>
    <ProgressRing percentage={overallPercentage} label="Weekly Goal" />
  </div>

  <section class="section">
    <h3>Your Personal & Shared Habits</h3>
    <div class="grid-cards">
      {#each habits as habit}
        <div class="habit-card-wrapper">
          <ProgressCard
            title={habit.title}
            current={habit.current}
            target={habit.target}
            unit={habit.unit}
            streak={habit.streak}
          />
          <button class="btn-log" onclick={() => logActivity(habit.id)}>
            + Log Activity
          </button>
        </div>
      {/each}
    </div>
  </section>

  <section class="section">
    <h3>Active Challenge Leaderboard (Spring Step Relay)</h3>
    <LeaderboardTable {rankings} />
  </section>
</div>

<style>
  .dashboard-page {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }
  .welcome-banner {
    background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
    color: #ffffff;
    border-radius: 16px;
    padding: 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
  }
  .welcome-banner h2 {
    margin: 0 0 0.5rem 0;
    font-size: 1.75rem;
  }
  .welcome-banner p {
    margin: 0;
    font-size: 1rem;
    opacity: 0.9;
  }
  .section h3 {
    margin-bottom: 1rem;
    font-size: 1.25rem;
    color: #1e293b;
  }
  .grid-cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
  }
  .habit-card-wrapper {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
  .btn-log {
    background: #f1f5f9;
    border: 1px solid #cbd5e1;
    color: #0f172a;
    padding: 0.5rem 1rem;
    border-radius: 8px;
    font-size: 0.875rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s, border-color 0.2s;
  }
  .btn-log:hover {
    background: #e2e8f0;
    border-color: #94a3b8;
  }
</style>
