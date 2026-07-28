const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

async function loadHeadlines() {
  const container = document.getElementById('headlines');
  try {
    const res = await fetch('/api/headlines');
    const items = await res.json();

    if (!items.length) {
      container.innerHTML = '<p>No headlines right now — check back later.</p>';
      return;
    }

    container.innerHTML = items.map(item => `
      <div class="card">
        <a href="${item.link}" target="_blank">${item.title}</a>
        <div class="date">${new Date(item.pubDate).toLocaleDateString()}</div>
      </div>
    `).join('');
  } catch (err) {
    container.innerHTML = '<p>Couldn\'t load headlines. Try again.</p>';
  }
}

loadHeadlines();
