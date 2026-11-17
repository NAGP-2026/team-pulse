<script>
  let { onSearch = () => {} } = $props();

  let searchQuery = $state('');
  let activityType = $state('all');
  let status = $state('all');

  function handleInput() {
    onSearch({ searchQuery, activityType, status });
  }
</script>

<div class="search-filter-bar">
  <input
    type="text"
    placeholder="Search challenges or habits..."
    bind:value={searchQuery}
    oninput={handleInput}
    class="search-input"
  />
  <select bind:value={activityType} onchange={handleInput} class="filter-select">
    <option value="all">All Activities</option>
    <option value="steps">Steps</option>
    <option value="hydration">Hydration</option>
    <option value="meditation">Meditation</option>
  </select>
  <select bind:value={status} onchange={handleInput} class="filter-select">
    <option value="all">All Status</option>
    <option value="active">Active</option>
    <option value="completed">Completed</option>
  </select>
</div>

<style>
  .search-filter-bar {
    display: flex;
    gap: 1rem;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
  }
  .search-input {
    flex: 1;
    min-width: 240px;
    padding: 0.625rem 1rem;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 0.875rem;
    outline: none;
  }
  .search-input:focus {
    border-color: #0ea5e9;
    box-shadow: 0 0 0 2px rgba(14, 165, 233, 0.2);
  }
  .filter-select {
    padding: 0.625rem 1rem;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 0.875rem;
    background: #ffffff;
    outline: none;
  }
  .filter-select:focus {
    border-color: #0ea5e9;
  }
</style>
