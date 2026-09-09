// Apply saved theme before first paint to avoid a flash of the wrong mode
if (localStorage.getItem('theme') === 'light') {
  document.documentElement.setAttribute('data-theme', 'light');
}
