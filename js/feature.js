const slides = [
    ['precedence', 'assets/precedence/render-07.png', 'Stair, from Precedence'],
    ['pareidolia', 'assets/pareidolia/pool.png', 'Pool, from Pareidolia'],
    ['brainwave-architecture', 'assets/brainwave-arch/render-02.png'],
    ['sculpture-render'],
    ['speculum-cerebri']
];
const feature = document.querySelector('.feature');
const frame = feature.querySelector('.feature-link');
const caption = feature.querySelector('.caption');
const works = Object.values(window.projects).flat();
let current = 0;

function changeSlide(step) {
    current = (current + step + slides.length) % slides.length;
    const [id, image, alt] = slides[current];
    const work = works.find(item => item.id === id);
    const img = frame.querySelector('img');
    img.src = image || work.image;
    img.alt = alt || work.title;
    frame.href = caption.href = work.url + '&from=home';
    caption.textContent = work.title + ', ' + work.year;
    const pad = n => String(n).padStart(2, '0');
    feature.querySelector('.counter').textContent = pad(current + 1) + ' / ' + pad(slides.length);
}

const [previous, next] = feature.querySelectorAll('button');
previous.onclick = () => changeSlide(-1);
next.onclick = () => changeSlide(1);
feature.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') changeSlide(-1);
    if (event.key === 'ArrowRight') changeSlide(1);
});

const views = document.querySelectorAll('.views button');
views.forEach((button, index) => {
    button.onclick = () => {
        document.querySelector('#selected-grid').classList.toggle('list', index === 1);
        views.forEach(view => view.setAttribute('aria-pressed', view === button));
    };
});
