const shareButton = document.querySelector('#share');
const shareStatus = document.querySelector('#share-status');

shareButton?.addEventListener('click', async () => {
  const data = {
    title: 'USM APEX SUMMIT 2027',
    text: '40 USM students. One mountain. A proposed national record attempt.',
    url: location.href.split('#')[0]
  };
  try {
    if (navigator.share) {
      await navigator.share(data);
      shareStatus.textContent = 'Thanks for sharing.';
    } else if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(data.url);
      shareStatus.textContent = 'Link copied to clipboard.';
    } else {
      window.prompt('Copy this link to share:', data.url);
      shareStatus.textContent = 'Share link ready.';
    }
  } catch (error) {
    if (error.name !== 'AbortError') shareStatus.textContent = 'Could not share. Please copy the page address.';
  }
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('shown');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
}
