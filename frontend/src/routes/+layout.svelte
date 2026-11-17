<script>
  let { children } = $props();

  let userRole = $state('employee'); // Can toggle between 'employee' and 'manager' for testing role-based nav
</script>

<div class="app-layout">
  <header class="app-header">
    <div class="brand">
      <span class="logo-icon">⚡</span>
      <h1>TeamPulse</h1>
    </div>
    <nav class="nav-links">
      <a href="/">Dashboard</a>
      <a href="/challenges">Challenges</a>
      <a href="/habits">Personal Habits</a>
      <a href="/analytics">Analytics</a>
      {#if userRole === 'admin' || userRole === 'manager'}
        <a href="/admin" class="admin-link">Admin / Insights</a>
      {/if}
    </nav>
    <div class="user-role-switcher">
      <span>Role:</span>
      <select bind:value={userRole}>
        <option value="employee">Employee</option>
        <option value="manager">Manager</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  </header>

  <main class="main-content">
    {@render children()}
  </main>

  <footer class="app-footer">
    <p>&copy; 2026 TeamPulse Corporate Wellness & Team Engagement Platform. AWS Secure Infrastructure.</p>
  </footer>
</div>

<style>
  .app-layout {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
  .app-header {
    background: #ffffff;
    border-bottom: 1px solid #e2e8f0;
    padding: 1rem 2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-shadow: 0 1px 2px rgba(0,0,0,0.05);
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .logo-icon {
    font-size: 1.5rem;
  }
  .brand h1 {
    margin: 0;
    font-size: 1.25rem;
    font-weight: 800;
    color: #0f172a;
  }
  .nav-links {
    display: flex;
    gap: 1.5rem;
  }
  .nav-links a {
    text-decoration: none;
    color: #475569;
    font-weight: 600;
    font-size: 0.875rem;
    transition: color 0.2s;
  }
  .nav-links a:hover {
    color: #0ea5e9;
  }
  .admin-link {
    color: #d97706 !important;
  }
  .user-role-switcher {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    color: #64748b;
  }
  .user-role-switcher select {
    padding: 0.25rem 0.5rem;
    border-radius: 6px;
    border: 1px solid #cbd5e1;
    font-size: 0.875rem;
  }
  .main-content {
    flex: 1;
    padding: 2rem;
    max-width: 1200px;
    width: 100%;
    margin: 0 auto;
    box-sizing: border-box;
  }
  .app-footer {
    background: #ffffff;
    border-top: 1px solid #e2e8f0;
    padding: 1rem 2rem;
    text-align: center;
    font-size: 0.75rem;
    color: #64748b;
  }
</style>
