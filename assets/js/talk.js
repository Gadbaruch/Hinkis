// Hire me for: pick any number of jobs and the button writes the email's subject.
(function () {
  const jobs = [...document.querySelectorAll('#talk-jobs button')], send = document.getElementById('talk-send');
  if (!send) return;
  jobs.forEach(b => b.addEventListener('click', () => {
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    const picked = jobs.filter(j => j.getAttribute('aria-pressed') === 'true').map(j => j.textContent);
    send.dataset.jobs = picked.join(', ');
    send.href = 'mailto:gbhinkis@gmail.com' + (picked.length ? '?subject=' + encodeURIComponent(picked.join(' + ')) : '');
  }));
})();
