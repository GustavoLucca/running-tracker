localStorage.setItem('show-weekly', 'true');

window.onload = render();

window.addEventListener('resize', () => {
  clearTimeout(this._resize);
  this._resize = setTimeout(() => render(), 150);
});