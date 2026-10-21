/** git.html — abas de instalação por sistema operacional. */
document.querySelectorAll('.install-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.install-tab').forEach((t) => t.classList.remove('active'));
    document.querySelectorAll('.install-content').forEach((c) => c.classList.remove('active'));

    tab.classList.add('active');
    document.getElementById(tab.getAttribute('data-os'))?.classList.add('active');
  });
});
