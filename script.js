window.addEventListener('scroll', function () {
    const btn = document.getElementById('back-to-top');
    btn.style.display = window.scrollY > 300 ? 'block' : 'none';
});

document.getElementById('back-to-top').addEventListener('click', function(e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.addEventListener('copy', function (e) {
    e.preventDefault();

    const warning = document.getElementById('copy-warning');
    warning.style.display = 'block';

    setTimeout(() => {
      warning.style.display = 'none';
    }, 2500); // يختفي بعد 2.5 ثانية
  });