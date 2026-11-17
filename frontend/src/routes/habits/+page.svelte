<script>
  let habits = $state([
    { id: 'h-1', title: 'Daily Hydration (2L)', type: 'hydration', isShared: true, target: 2000, unit: 'ml', streak: 5 },
    { id: 'h-2', title: 'Mindfulness Meditation', type: 'meditation', isShared: false, target: 15, unit: 'minutes', streak: 3 },
    { id: 'h-3', title: '10,000 Steps Walk', type: 'steps', isShared: true, target: 10000, unit: 'steps', streak: 7 }
  ]);

  let newTitle = $state('');
  let newType = $state('steps');
  let newTarget = $state(5000);
  let newUnit = $state('steps');
  let newIsShared = $state(true);

  function addHabit(e) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    habits.push({ id: `h-${Date.now()}`, title: newTitle, type: newType, isShared: newIsShared, target: Number(newTarget), unit: newUnit, streak: 0 });
    newTitle = '';
  }

  function deleteHabit(id) {
    habits = habits.filter(h => h.id !== id);
  }
</script>

<div class="habits-page">
  <h2>Manage Wellness Goals & Habits</h2>
  <p>Configure team-shared and private wellness goals tailored to your healthy lifestyle.</p>

  <div class="habits-layout">
    <div class="habits-list-section">
      <h3>Your Current Habits</h3>
      <div class="habits-list">
        {#each habits as habit}
          <div class="habit-item">
            <div>
              <div class="habit-title-row">
                <h4>{habit.title}</h4>
                <span class="badge {habit.isShared ? 'shared' : 'private'}">{habit.isShared ? 'Team Shared' : 'Private'}</span>
              </div>
              <p class="habit-meta">Target: {habit.target} {habit.unit} | Streak: 🔥 {habit.streak} days</p>
            </div>
            <button class="btn-delete" onclick={() => deleteHabit(habit.id)}>Remove</button>
          </div>
        {/each}
      </div>
    </div>

    <div class="create-habit-section">
      <h3>Create New Habit</h3>
      <form onsubmit={addHabit} class="habit-form">
        <div class="form-group">
          <label for="htitle">Habit Title</label>
          <input id="htitle" type="text" bind:value={newTitle} placeholder="e.g. Afternoon Stretching" required />
        </div>
        <div class="form-group">
          <label for="htype">Activity Type</label>
          <select id="htype" bind:value={newType}>
            <option value="steps">Steps</option>
            <option value="hydration">Hydration</option>
            <option value="meditation">Meditation</option>
            <option value="workout">Workout</option>
          </select>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="htarget">Target</label>
            <input id="htarget" type="number" bind:value={newTarget} required />
          </div>
          <div class="form-group">
            <label for="hunit">Unit</label>
            <input id="hunit" type="text" bind:value={newUnit} required />
          </div>
        </div>
        <div class="form-group checkbox-group">
          <label><input type="checkbox" bind:checked={newIsShared} /> Share with team leaderboard</label>
        </div>
        <button type="submit" class="btn-submit">Add Habit</button>
      </form>
    </div>
  </div>
</div>

<style>
  .habits-page { display: flex; flex-direction: column; gap: 1.5rem; }
  h2 { margin: 0 0 0.25rem 0; font-size: 1.75rem; color: #0f172a; }
  p { margin: 0; color: #64748b; }
  .habits-layout { display: grid; grid-template-columns: 2fr 1fr; gap: 2rem; }
  @media(max-width: 900px) { .habits-layout { grid-template-columns: 1fr; } }
  h3 { margin: 0 0 1rem 0; font-size: 1.25rem; color: #1e293b; }
  .habits-list { display: flex; flex-direction: column; gap: 1rem; }
  .habit-item { background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 1.25rem; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
  .habit-title-row { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.25rem; }
  .habit-title-row h4 { margin: 0; font-size: 1rem; color: #1e293b; }
  .badge { font-size: 0.7rem; padding: 0.2rem 0.5rem; border-radius: 9999px; font-weight: 600; }
  .badge.shared { background: #e0f2fe; color: #0284c7; }
  .badge.private { background: #f1f5f9; color: #64748b; }
  .habit-meta { margin: 0; font-size: 0.8125rem; color: #64748b; }
  .btn-delete { background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; padding: 0.5rem 0.75rem; border-radius: 6px; font-size: 0.75rem; font-weight: 600; cursor: pointer; }
  .create-habit-section { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.5rem; height: fit-content; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
  .habit-form { display: flex; flex-direction: column; gap: 1rem; }
  .form-group { display: flex; flex-direction: column; gap: 0.375rem; }
  .form-group label { font-size: 0.8125rem; font-weight: 600; color: #475569; }
  .form-group input, .form-group select { padding: 0.625rem 0.75rem; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 0.875rem; outline: none; }
  .form-group input:focus, .form-group select:focus { border-color: #0ea5e9; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  .checkbox-group label { display: flex; align-items: center; gap: 0.5rem; font-weight: normal; cursor: pointer; }
  .btn-submit { background: #0ea5e9; color: #fff; border: none; padding: 0.75rem; border-radius: 8px; font-weight: 600; cursor: pointer; }
  .btn-submit:hover { background: #0284c7; }
</style>
