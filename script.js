const cap = document.getElementById('cap');
const btn = document.getElementById('go');
const out = document.getElementById('out');
const msg = document.getElementById('msg');

btn.addEventListener('click', () => search(cap.value.trim()));

async function search(q) {
  out.innerHTML = '';
  msg.textContent = q ? `Szukam: ${q}…` : 'Wpisz nazwę stolicy';
  if (!q) return;
  try {
    const url = `https://restcountries.com/v3.1/capital/${encodeURIComponent(q)}?fields=name,capital,population,region,subregion`;
    const r = await fetch(url);
    if (r.status === 404) { msg.textContent = 'Brak wyników.'; return; }
    if (!r.ok) { msg.textContent = `Błąd: ${r.status}`; return; }
    const data = await r.json();
    if (!Array.isArray(data) || data.length === 0) { msg.textContent = 'Brak wyników.'; return; }
    msg.textContent = `Znaleziono ${data.length} wynik(ów).`;
    for (const c of data) {
      const tr = document.createElement('tr');
      const name = c?.name?.common ?? '';
      const capital = Array.isArray(c.capital) ? c.capital.join(', ') : (c.capital || '');
      const pop = c.population ? c.population.toLocaleString() : '';
      tr.innerHTML = `<td>${escapeHtml(name)}</td><td>${escapeHtml(capital)}</td><td>${escapeHtml(pop)}</td><td>${escapeHtml(c.region || '')}</td><td>${escapeHtml(c.subregion || '')}</td>`;
      out.appendChild(tr);
    }
  } catch (e) {
    msg.textContent = 'Błąd połączenia.';
    console.error(e);
  }
}

function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }