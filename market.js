// Zobrazí zvolené měsíční vydání; bez JS zůstávají všechna vydání přístupná.
(() => {
  const reports = [...document.querySelectorAll('.market-report[data-period]')]
    .sort((a,b) => b.dataset.period.localeCompare(a.dataset.period));
  const select = document.getElementById('market-edition-select');
  const label = document.getElementById('market-archive');
  if (!reports.length || !select || !label) return;
  for (const report of reports) {
    const option = document.createElement('option');
    option.value = report.id;
    option.textContent = report.dataset.label;
    select.append(option);
  }
  function show() {
    const selected = reports.find(report => '#'+report.id === location.hash) || reports[0];
    reports.forEach(report => { report.hidden = report !== selected; });
    select.value = selected.id;
    if (location.hash === '#'+selected.id) selected.scrollIntoView({block:'start'});
  }
  select.addEventListener('change', () => { location.hash = select.value; });
  window.addEventListener('hashchange', show);
  label.hidden = false;
  show();
})();
