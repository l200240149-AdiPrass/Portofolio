// Dark mode toggle (bonus)
const toggleBtn = document.getElementById('darkModeToggle');
if (toggleBtn) {
  // Cek preferensi tersimpan
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    toggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
  }
  toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    if (document.body.classList.contains('dark')) {
      localStorage.setItem('theme', 'dark');
      toggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
      localStorage.setItem('theme', 'light');
      toggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
    }
  });
}