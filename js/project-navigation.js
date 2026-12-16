// Keep the return destination in the URL so reloads and new tabs preserve it.
document.addEventListener('DOMContentLoaded', () => {
    const destinations = {
        home: { href: 'index.html', label: '← Home' },
        work: { href: 'index.html#work', label: '← Selected Work' },
        selected: { href: 'selected.html', label: '← Selected Work' },
        product: { href: 'product.html', label: '← Product & AI' },
        art: { href: 'art.html', label: '← All artwork' }
    };
    const params = new URLSearchParams(window.location.search);
    let source = params.get('from');
    if (!Object.hasOwn(destinations, source)) {
        try {
            const referrer = new URL(document.referrer);
            if (referrer.origin === window.location.origin) {
                const match = referrer.pathname.match(/\/(selected|product|art)(?:\.html)?$/);
                if (match) source = match[1];
            }
        } catch (_) { /* Direct visits have no referrer. */ }
    }
    const isProduct = document.body.classList.contains('product-mode');
    const destination = destinations[source] || destinations[isProduct ? 'product' : 'art'];
    const content = document.querySelector(isProduct ? '#project-content, .sail-main' : '#project-content');
    if (!content) return;

    if (isProduct) {
        const back = document.createElement('a');
        back.className = 'project-return-link';
        back.href = destination.href;
        back.textContent = destination.label;
        content.prepend(back);
    }
    document.querySelectorAll('.project-back-link, .sail-back').forEach(back => {
        back.href = destination.href;
        back.textContent = destination.label;
    });
});
