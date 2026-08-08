document.documentElement.classList.add('js');

// Support print action cleanly
document.addEventListener('keydown', function(e) {
  if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
    // Standard browser print triggers natively, but we ensure any custom print triggers if available
  }
});
