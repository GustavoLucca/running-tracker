localStorage.setItem('show-weekly', 'true');

const form = document.getElementById('runForm');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const newRun = {
    date: new Date(document.getElementById('date').value).toISOString().split('T')[0],
    distance: parseFloat(document.getElementById('distance').value),
    duration: parseInt(document.getElementById('duration').value),
    hr: parseInt(document.getElementById('hr').value),
  };

  const runs = JSON.parse(localStorage.getItem('run-data') || '[]');
  runs.push(newRun);
  localStorage.setItem('run-data', JSON.stringify(runs));
  render();
});

window.addEventListener('resize', () => {
  clearTimeout(this._resize);
  this._resize = setTimeout(() => render(), 150);
});