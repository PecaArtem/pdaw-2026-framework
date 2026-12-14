document.addEventListener('DOMContentLoaded', () => {
  const onlineEl = document.getElementById('online-count');
  const versionEl = document.getElementById('server-version');

  if (onlineEl) {
    fetch('https://api.mcsrvstat.us/3/191.217.211.75:20026')
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then((data) => {
        onlineEl.textContent = data.online
          ? `${data.players.online} / ${data.players.max}`
          : 'Оффлайн';
        if (versionEl && data.online && data.version) {
          versionEl.textContent = data.version;
        }
      })
      .catch(() => {
        onlineEl.textContent = 'Недоступно';
      });
  }
  const searchInput = document.getElementById('ruleSearch');
  const ruleItems = document.querySelectorAll('.xs-rule-item');
  const noRulesMsg = document.getElementById('noRulesMsg');

  if (searchInput && ruleItems.length) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      let visibleCount = 0;

      ruleItems.forEach((item) => {
        const match = item.textContent.toLowerCase().includes(q);
        item.classList.toggle('d-none', !match);
        if (match) visibleCount++;
      });

      if (noRulesMsg) {
        noRulesMsg.classList.toggle('d-none', visibleCount > 0);
      }
    });
  }
  const expandBtn = document.getElementById('expandAllRules');
  const collapseBtn = document.getElementById('collapseAllRules');

  if (expandBtn) {
    expandBtn.addEventListener('click', () => {
      document.querySelectorAll('#rulesAcc .accordion-collapse').forEach((el) => {
        bootstrap.Collapse.getOrCreateInstance(el).show();
      });
    });
  }

  if (collapseBtn) {
    collapseBtn.addEventListener('click', () => {
      document.querySelectorAll('#rulesAcc .accordion-collapse').forEach((el) => {
        bootstrap.Collapse.getOrCreateInstance(el).hide();
      });
    });
  }
});