<script>
  import SearchFilter from '$lib/components/SearchFilter.svelte';

  let challenges = $state([
    { id: 'c-1', title: 'Spring Step Relay Challenge', description: 'Reach 70,000 steps collectively per team this week', status: 'active', activityType: 'steps', participantsCount: 42, joined: true },
    { id: 'c-2', title: 'Zen Mindful Minutes', description: 'Log at least 100 minutes of meditation this month', status: 'active', activityType: 'meditation', participantsCount: 28, joined: false },
    { id: 'c-3', title: 'Hydration Hero Week', description: 'Drink 2L of water daily for 7 days straight', status: 'active', activityType: 'hydration', participantsCount: 65, joined: true }
  ]);

  let filterCriteria = $state({ searchQuery: '', activityType: 'all', status: 'all' });

  let filteredChallenges = $derived(
    challenges.filter(c => {
      const matchesSearch = c.title.toLowerCase().includes(filterCriteria.searchQuery.toLowerCase()) ||
                            c.description.toLowerCase().includes(filterCriteria.searchQuery.toLowerCase());
      const matchesActivity = filterCriteria.activityType === 'all' || c.activityType === filterCriteria.activityType;
      const matchesStatus = filterCriteria.status === 'all' || c.status === filterCriteria.status;
      return matchesSearch && matchesActivity && matchesStatus;
    })
  );

  function handleSearch(criteria) {
    filterCriteria = criteria;
  }

  function toggleJoin(id) {
    challenges = challenges.map(c => c.id === id ? { ...c, joined: !c.joined, participantsCount: c.joined ? c.participantsCount - 1 : c.participantsCount + 1 } : c);
  }
</script>

<div class="challenges-page">
  <h2>Wellness Challenges</h2>
  <p>Join cross-department challenges, compete on team leaderboards, and earn exclusive badges.</p>

  <SearchFilter onSearch={handleSearch} />

  <div class="challenges-grid">
    {#each filteredChallenges as challenge}
      <div class="challenge-card">
        <div class="challenge-header">
          <span class="activity-tag {challenge.activityType}">{challenge.activityType}</span>
          <span class="participants-count">👥 {challenge.participantsCount} participants</span>
        </div>
        <h3>{challenge.title}</h3>
        <p>{challenge.description}</p>
        <button
          class="btn-join {challenge.joined ? 'joined' : ''}"
          onclick={() => toggleJoin(challenge.id)}
        >
          {challenge.joined ? '✓ Joined Challenge' : 'Join Challenge'}
        </button>
      </div>
    {/each}
  </div>
</div>

<style>
  .challenges-page {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
  h2 {
    margin: 0 0 0.25rem 0;
    font-size: 1.75rem;
    color: #0f172a;
  }
  p {
    margin: 0 0 1rem 0;
    color: #64748b;
  }
  .challenges-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 1.5rem;
  }
  .challenge-card {
    background: #ffffff;
    border-radius: 12px;
    padding: 1.5rem;
    border: 1px solid #e2e8f0;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .challenge-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
  }
  .activity-tag {
    text-transform: uppercase;
    font-size: 0.75rem;
    font-weight: 700;
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
  }
  .activity-tag.steps { background: #e0f2fe; color: #0284c7; }
  .activity-tag.meditation { background: #f3e8ff; color: #7e22ce; }
  .activity-tag.hydration { background: #dcfce7; color: #16a34a; }

  .participants-count {
    font-size: 0.75rem;
    color: #64748b;
  }
  .challenge-card h3 {
    margin: 0 0 0.5rem 0;
    font-size: 1.125rem;
    color: #1e293b;
  }
  .challenge-card p {
    margin: 0 0 1.25rem 0;
    font-size: 0.875rem;
    color: #475569;
  }
  .btn-join {
    background: #0ea5e9;
    color: #ffffff;
    border: none;
    padding: 0.625rem 1rem;
    border-radius: 8px;
    font-weight: 600;
    font-size: 0.875rem;
    cursor: pointer;
    transition: background 0.2s;
  }
  .btn-join:hover {
    background: #0284c7;
  }
  .btn-join.joined {
    background: #10b981;
  }
  .btn-join.joined:hover {
    background: #059669;
  }
</style>
