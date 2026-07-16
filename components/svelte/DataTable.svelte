<script>
  export let columns = [];
  export let rows = [];
  export let sortable = true;

  let sortKey = null;
  let sortDir = 'asc';

  function sort(col) {
    if (!sortable) return;
    if (sortKey === col) {
      sortDir = sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      sortKey = col;
      sortDir = 'asc';
    }
    rows.sort((a, b) => {
      if (a[col] < b[col]) return sortDir === 'asc' ? -1 : 1;
      if (a[col] > b[col]) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    rows = rows; // trigger reactivity
  }
</script>

<div class="data-table-wrapper">
  <table class="data-table">
    <thead>
      <tr>
        {#each columns as col}
          <th on:click={() => sort(col)} class={sortable ? 'sortable' : ''}>
            {col}
            {#if sortKey === col}{sortDir === 'asc' ? '↑' : '↓'}{/if}
          </th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each rows as row}
        <tr>
          {#each columns as col}
            <td>{row[col]}</td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<style>
  .data-table-wrapper {
    overflow-x: auto;
    border: 1px solid var(--color-rule);
    border-radius: var(--radius-md);
  }
  .data-table {
    width: 100%;
    border-collapse: collapse;
    font-family: var(--font-mono);
    font-size: var(--text-sm);
  }
  th, td {
    padding: var(--space-md);
    text-align: left;
    border-bottom: 1px solid var(--color-rule);
  }
  th {
    background: var(--color-paper-2);
    color: var(--color-muted);
    text-transform: uppercase;
    font-size: var(--text-xs);
    letter-spacing: 0.05em;
  }
  th.sortable {
    cursor: pointer;
  }
  th.sortable:hover {
    color: var(--color-accent);
  }
  tr:last-child td {
    border-bottom: none;
  }
  td {
    color: var(--color-ink-2);
    font-variant-numeric: tabular-nums;
  }
</style>