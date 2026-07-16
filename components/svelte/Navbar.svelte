<script>
  export let brand = "Astral";
  export let links = [];
  export let cta = null;

  let mobileOpen = false;
</script>

<nav class="navbar">
  <div class="nav-container">
    <a href="/" class="brand">{brand}</a>
    
    <button class="mobile-toggle" on:click={() => mobileOpen = !mobileOpen} aria-label="Toggle menu">
      <span></span>
      <span></span>
      <span></span>
    </button>

    <div class="nav-links" class:open={mobileOpen}>
      {#each links as link}
        <a href={link.url}>{link.label}</a>
      {/each}
      {#if cta}
        <a href={cta.url} class="nav-cta">{cta.label}</a>
      {/if}
    </div>
  </div>
</nav>

<style>
  .navbar {
    position: sticky;
    top: 0;
    z-index: 100;
    background: color-mix(in srgb, var(--color-paper) 80%, transparent);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--color-rule);
  }
  .nav-container {
    max-width: 1400px;
    margin: 0 auto;
    padding: var(--space-md) var(--space-xl);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .brand {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: var(--text-lg);
    color: var(--color-ink);
    text-decoration: none;
    letter-spacing: -0.03em;
  }
  .nav-links {
    display: flex;
    gap: var(--space-lg);
    align-items: center;
  }
  .nav-links a {
    font-family: var(--font-body);
    color: var(--color-neutral);
    text-decoration: none;
    font-size: var(--text-sm);
    transition: color var(--dur-short) var(--ease-out);
  }
  .nav-links a:hover {
    color: var(--color-ink);
  }
  .nav-cta {
    background: var(--color-accent);
    color: var(--color-accent-ink) !important;
    padding: var(--space-sm) var(--space-lg);
    border-radius: var(--radius-md);
  }
  .mobile-toggle {
    display: none;
    flex-direction: column;
    gap: 4px;
    background: none;
    border: none;
    cursor: pointer;
  }
  .mobile-toggle span {
    width: 24px;
    height: 2px;
    background: var(--color-ink);
  }
  
  @media (max-width: 768px) {
    .mobile-toggle { display: flex; }
    .nav-links {
      flex-direction: column;
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: var(--color-paper);
      padding: var(--space-xl);
      display: none;
    }
    .nav-links.open { display: flex; }
  }
</style>