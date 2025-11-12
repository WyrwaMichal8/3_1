const form = document.getElementById('searchForm');
const input = document.getElementById('capital');
const out = document.getElementById('out');
const msg = document.getElementById('msg');
const clearBtn = document.getElementById('clear');

// Obsługa wysłania formularza (Enter też działa)
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const query = input.value.trim();
  if (!query) {
    msg.textContent = 'Podaj nazwę stolicy.';
    return;
  }
  await searchCapital(query);
});

// Wyczyść pola i wyniki
clearBtn.addEventListener('click', () => {
  input.value = '';
  out.innerHTML = '';
  msg.textContent = '';
  input.focus();
});

// Główna funkcja pobierająca dane z API
async function searchCapital(capital) {
  out.innerHTML = '';
  msg.textContent = `Szukam "${capital}"...`;

  // Pobieramy tylko potrzebne pola, żeby odpowiedź była mniejsza
  const url = 'https://restcountries.com/v3.1/capital/' +
    encodeURIComponent(capital) +
    '?fields=name,capital,population,region,subregion';

  try {
    const res = await fetch(url);
    if (res.status === 404) {
      msg.textContent = 'Brak wyników.';
      return;
    }
    if (!res.ok) {
      msg.textContent = `Błąd serwera: ${res.status}`;
      return;
    }

    const countries = await res.json();
    if (!Array.isArray(countries) || countries.length === 0) {
      msg.textContent = 'Brak wyników.';
      return;
    }

    renderTable(countries);
    msg.textContent = `Znaleziono ${countries.length} wynik(ów).`;
  } catch (err) {
    console.error(err);
    msg.textContent = 'Błąd połączenia. Spróbuj ponownie.';
  }
}

// Renderowanie w tabeli — używamy textContent, więc nie wstrzykujemy HTML
function renderTable(countries) {
  out.innerHTML = '';
  countries.forEach(c => {
    const tr = document.createElement('tr');

    const name = c && c.name && c.name.common ? c.name.common : '';
    const capital = Array.isArray(c.capital) ? c.capital.join(', ') : (c.capital || '');
    const population = typeof c.population === 'number' ? c.population.toLocaleString() : '';

    appendCell(tr, name);
    appendCell(tr, capital);
    appendCell(tr, population);
    appendCell(tr, c.region || '');
    appendCell(tr, c.subregion || '');

    out.appendChild(tr);
  });
}

function appendCell(tr, text) {
  const td = document.createElement('td');
  td.textContent = text;
  tr.appendChild(td);
}