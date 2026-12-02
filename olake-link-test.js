(() => {
  const link = document.querySelector('[data-olake-link-test]');
  if (!link) return;

  const storageKey = 'olake-iceberg-link-variant-v1';
  let variant;
  try {
    variant = localStorage.getItem(storageKey);
  } catch {
    // The experiment still works when browser storage is unavailable.
  }
  if (variant !== 'a' && variant !== 'b') {
    variant = crypto.getRandomValues(new Uint8Array(1))[0] < 128 ? 'a' : 'b';
    try { localStorage.setItem(storageKey, variant); } catch {}
  }

  link.dataset.variant = variant;
  if (variant === 'b') link.textContent = 'OLake Fusion’s controls for Iceberg snapshot cleanup';

  link.addEventListener('click', () => {
    const destination = new URL(link.href);
    destination.searchParams.set('utm_source', 'jaysaadana.com');
    destination.searchParams.set('utm_medium', 'referral');
    destination.searchParams.set('utm_campaign', 'iceberg_snapshot_retention');
    destination.searchParams.set('utm_content', `link_${variant}`);
    link.href = destination.href;
  });
})();
