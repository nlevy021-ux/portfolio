document.addEventListener('DOMContentLoaded', () => {
    const contentContainer = document.getElementById('project-content');

    const urlParams = new URLSearchParams(window.location.search);
    const projectId = urlParams.get('id');

    // Carry the entry point in the link so it survives refreshes and new tabs.
    const fromSelectedPortfolio = urlParams.get('from') === 'selected';
    if (fromSelectedPortfolio) {
        const backLink = document.querySelector('.project-back-link');
        if (backLink) {
            backLink.href = 'selected.html';
            backLink.textContent = '← Selected Portfolio';
        }
    }

    if (!projectId) {
        contentContainer.innerHTML = '<p>Project not found (No ID provided).</p>';
        return;
    }

    let project = null;
    if (window.projects) {
        const matches = Object.values(window.projects).flat().filter(p => p.id === projectId);
        if (matches.length > 0) {
            project = {
                ...matches[0],
                ...(window.artProcesses || {})[projectId],
                mediums: [...new Set(matches.map(p => p.medium))]
            };
        }
    }

    if (!project) {
        contentContainer.innerHTML = '<p>Project not found.</p>';
        return;
    }

    document.title = `${project.title} | Noah Levy`;

    const mediumDetails = formatMediumsWithDots(project.mediums || [project.medium]);
    const isCaseStudy = project.caseStudy || (project.mediums || []).includes('Design Engineering');

    if (isCaseStudy) {
        document.body.classList.add('product-mode');
        const topbar = document.createElement('header');
        topbar.className = 'product-topbar';
        topbar.innerHTML = `
            <a href="index.html" class="logo">NOAH LEVY</a>
            <nav class="product-topbar-nav" aria-label="Portfolio">
                <a href="index.html">Home</a>
                <a href="art.html">Art Practice</a>
                <a href="product.html">Product, AI &amp; Interaction</a>
                <a href="selected.html">Selected Portfolio</a>
            </nav>
        `;
        document.body.insertBefore(topbar, document.body.firstChild);
    }

    const heroSrc = (project.heroVideo || '').split('?')[0];
    let lightboxImages = [];

    const renderGallery = (items) => {
        if (!items || !items.length) return '';
        return `
            <div class="project-gallery${project.galleryClass ? ' ' + project.galleryClass : ''}">
                ${items.map((img) => {
            const url = typeof img === 'string' ? img : img.url;
            const layoutClass = (typeof img !== 'string' && img.layout) ? img.layout : 'full';
            const isVideo = typeof img !== 'string' && img.type === 'video';
            const isLocalVideo = typeof img !== 'string' && img.type === 'video-file';
            const title = typeof img !== 'string' ? (img.title || '') : '';
            const materials = typeof img !== 'string' ? (img.materials || '') : '';
            const caption = (isCaseStudy && (title || materials))
                ? `<figcaption class="gallery-caption">${title ? `<span>${title}</span>` : ''}${materials ? `<span>${materials}</span>` : ''}</figcaption>`
                : '';

            if (isLocalVideo) {
                const autoplay = Boolean(img.autoplay);
                const autoplayAttrs = autoplay
                    ? 'muted loop playsinline preload="metadata" data-autoplay disablepictureinpicture'
                    : 'controls playsinline preload="metadata"';
                const poster = img.poster || (autoplay && project.image ? project.image : '');
                return `
                        <figure class="gallery-item ${layoutClass}${autoplay ? ' is-autoplay-video' : ''}">
                            <video
                                src="${url}"
                                ${poster ? `poster="${poster}"` : ''}
                                ${autoplayAttrs}
                                ${autoplay ? 'controls' : ''}
                                title="${title || project.title}">
                            </video>
                            ${caption}
                        </figure>
                    `;
            }

            if (isVideo) {
                return `
                        <figure class="gallery-item ${layoutClass}">
                            <iframe src="${url}"
                                    title="${title || project.title}"
                                    frameborder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowfullscreen
                                    style="width: 100%; aspect-ratio: 16/9;">
                            </iframe>
                            ${caption}
                        </figure>
                    `;
            }

            lightboxImages.push(img);
            const lightboxIndex = lightboxImages.length - 1;

            return `
                        <figure class="gallery-item ${layoutClass}" data-lightbox-index="${lightboxIndex}" role="button" tabindex="0" aria-label="View image ${lightboxIndex + 1} at full size" aria-haspopup="dialog">
                            <img src="${url}" alt="${title || project.title}">
                            ${caption}
                        </figure>
                    `;
        }).join('')}
            </div>
        `;
    };

    const galleryItems = (project.images || []).filter((img) => {
        const url = typeof img === 'string' ? img : img.url;
        return !heroSrc || String(url).split('?')[0] !== heroSrc;
    });
    const buildGalleryHTML = renderGallery(project.buildImages || []);
    const galleryHTML = renderGallery(galleryItems);

    const descriptionContent = project.detailedDescription || project.description || '';
    const processDescription = project.process || '';
    const hasProcess = project.process && project.process.trim() !== '';
    const processHTML = hasProcess ? `
        <div class="project-content-grid art-layout" id="section-process">
            <div class="project-full-col">
                <div class="project-section">
                    <h2 class="section-title">Process</h2>
                    <div class="section-content" data-field="process">${processDescription}</div>
                </div>
            </div>
        </div>` : '';

    const buildHtml = project.build
        || [project.interaction, project.system].filter((html) => html && String(html).trim()).join('');
    const caseSections = [
        { id: 'problem', label: 'Problem', html: project.problem },
        { id: 'users', label: 'Users', html: project.users },
        { id: 'build', label: project.buildLabel || 'How it was built', html: buildHtml }
    ].filter(s => (s.html && String(s.html).trim()) || (s.id === 'build' && buildGalleryHTML));

    let contentHTML = '';

    if (isCaseStudy && caseSections.length) {
        contentHTML = caseSections.map(s => `
            <div class="project-content-grid art-layout" id="section-${s.id}">
                <div class="project-full-col">
                    <div class="project-section">
                        <h2 class="section-title">${s.label}</h2>
                        ${s.html && String(s.html).trim() ? `<div class="section-content case-study-content">${s.html}</div>` : ''}
                        ${s.id === 'build' && buildGalleryHTML ? buildGalleryHTML : ''}
                    </div>
                </div>
            </div>
        `).join('') + (galleryHTML ? `
            <div class="project-section" id="section-work">
                ${galleryHTML}
            </div>
        ` : '');
    } else {
        contentHTML = `
            <div class="project-content-grid art-layout" id="section-description">
                <div class="project-full-col">
                    <div class="project-section">
                        <div class="section-content" data-field="description">${descriptionContent}</div>
                    </div>
                </div>
            </div>

            <div class="project-section" id="section-work">
                ${galleryHTML}
            </div>

            ${processHTML}
        `;
    }

    const chips = [];
    if (project.role) chips.push(project.role);
    if (project.stack && project.stack.length) {
        project.stack.forEach(s => chips.push(s));
    }
    const chipsHTML = chips.length
        ? `<div class="project-chips">${chips.map(c => `<span class="project-chip">${c}</span>`).join('')}</div>`
        : '';

    const focusLabel = project.focus || project.kicker;
    const demoSpec = project.demoUrl
        ? `<div><dt>Demo</dt><dd><a class="demo-link" href="${project.demoUrl}">Try it live</a></dd></div>`
        : '';
    const specHTML = isCaseStudy
        ? `<dl class="product-spec${project.demoUrl ? ' has-demo' : ''}">
            <div><dt>Role</dt><dd>${project.role || '—'}</dd></div>
            <div><dt>Focus</dt><dd>${focusLabel || '—'}</dd></div>
            <div><dt>Year</dt><dd>${project.year || '—'}</dd></div>
            <div><dt>Tools</dt><dd>${project.stack && project.stack.length ? project.stack.join(', ') : '—'}</dd></div>
            ${demoSpec}
           </dl>`
        : '';

    const liveDemoHTML = project.liveDemo === 'speech-radar'
        ? `<figure class="product-hero is-live-demo ${project.plate === 'inset' ? 'is-inset' : 'is-bleed'}" style="--stage: ${project.stage || '#0c0d10'};">
                <div id="speech-radar-demo"></div>
           </figure>`
        : '';

    const heroMedia = liveDemoHTML || (isCaseStudy && (project.heroVideo || project.image)
        ? `<figure class="product-hero ${project.plate === 'inset' ? 'is-inset' : 'is-bleed'}${project.mediaFit === 'contain' ? ' media-contain' : ''}${project.heroVideo ? ' has-video' : ''}" style="--stage: ${project.stage || '#111'}; --pos: ${project.imagePosition || 'center center'};">
                ${project.heroVideo
                    ? `<video src="${project.heroVideo}" poster="${project.image || ''}" muted loop playsinline preload="metadata" data-autoplay disablepictureinpicture aria-label="${project.title}"></video>`
                    : `<img src="${project.image}" alt="${project.title}">`}
           </figure>`
        : '');

    const overviewHtml = project.overview
        || (project.description ? `<p>${project.description}</p>` : '');
    const heroHTML = isCaseStudy && (overviewHtml || heroMedia)
        ? `<div id="section-overview">
                <div class="project-content-grid art-layout">
                    <div class="project-full-col">
                        <div class="project-section">
                            <h2 class="section-title">Overview</h2>
                            ${overviewHtml ? `<div class="section-content case-study-content">${overviewHtml}</div>` : ''}
                        </div>
                    </div>
                </div>
                ${heroMedia}
           </div>`
        : heroMedia;

    contentContainer.innerHTML = `
        <div class="project-header">
            <h1 class="project-title-large">${project.title}</h1>
            ${isCaseStudy ? specHTML : `<div class="project-meta-large">
                <span>${mediumDetails}</span>
                <span>${project.year}</span>
            </div>`}
            ${!isCaseStudy && chipsHTML ? chipsHTML : ''}
        </div>

        ${heroHTML}

        ${project.id === 'prediction-machine' ? `
        <div class="project-section" id="section-demo">
            <div id="prediction-demo" class="pm-demo">
                <div class="pm-stage" id="game-container">
                    <div id="pm-overlay" class="pm-overlay" role="dialog" aria-labelledby="pm-title" aria-describedby="pm-copy">
                        <p class="pm-kicker">Interactive piece</p>
                        <h2 id="pm-title" class="pm-title">Live Demo</h2>
                        <p id="pm-copy" class="pm-copy">This piece needs your camera to track face movement and breath. Your browser will ask for permission. Video stays on this device and is never recorded or uploaded.</p>
                        <button type="button" class="pm-start" id="pm-start">Allow camera &amp; start</button>
                        <p class="pm-status" id="pm-status" hidden></p>
                    </div>
                </div>
            </div>
        </div>
        ` : ''}

        ${contentHTML}

        <div id="lightbox" class="lightbox" role="dialog" aria-modal="true" aria-label="Project image viewer" aria-hidden="true">
            <button type="button" class="close-lightbox" onclick="closeLightbox()" aria-label="Close image viewer">&times;</button>
            <div class="lightbox-main">
                <div class="lightbox-image-container">
                    <img id="lightbox-img" class="lightbox-image" alt="">
                </div>
                <div class="lightbox-nav">
                    <button type="button" class="nav-arrow prev" onclick="prevImage()" aria-label="Previous image">&#8249;</button>
                    <button type="button" class="nav-arrow next" onclick="nextImage()" aria-label="Next image">&#8250;</button>
                </div>
            </div>
            <div class="lightbox-sidebar">
                <div id="lightbox-counter" class="lightbox-counter"></div>
                <div id="lightbox-caption" class="lightbox-caption"></div>
                <div style="margin-top: auto;">
                    <a href="index.html" class="logo" style="margin-bottom: 0;">NOAH LEVY</a>
                </div>
            </div>
        </div>
    `;

    // Update sidebar page nav for case studies
    const pageNav = document.querySelector('.page-nav');
    if (pageNav) {
        if ((window.artProcesses || {})[projectId]) {
            pageNav.innerHTML = `
                <span class="page-nav-label">On This Page</span>
                <a class="page-nav-link" href="#section-description">Description</a>
                <a class="page-nav-link" href="#section-work">Work</a>
                <a class="page-nav-link" href="#section-process">Process</a>`;
        } else if (isCaseStudy && caseSections.length) {
            pageNav.innerHTML = `
                <span class="page-nav-label">On This Page</span>
                ${heroHTML ? `<a class="page-nav-link" href="#section-overview">Overview</a>` : ''}
                ${caseSections.map(s => `<a class="page-nav-link" href="#section-${s.id}">${s.label}</a>`).join('')}
                ${galleryHTML ? `<a class="page-nav-link" href="#section-work">Work</a>` : ''}
            `;
        } else if (!hasProcess) {
            const processLink = pageNav.querySelector('a[href="#section-process"]');
            if (processLink) processLink.remove();
        }
    }

    if (isCaseStudy && caseSections.length) {
        const subnav = document.createElement('nav');
        subnav.className = 'product-subnav';
        subnav.setAttribute('aria-label', 'On this page');
        const overviewLink = heroHTML
            ? `<a class="product-subnav-link" href="#section-overview">Overview</a>`
            : '';
        const demoNav = project.demoUrl
            ? `<a class="product-subnav-link" href="${project.demoUrl}">Demo</a>`
            : '';
        subnav.innerHTML = overviewLink + caseSections.map(s =>
            `<a class="product-subnav-link" href="#section-${s.id}">${s.label}</a>`
        ).join('') + (galleryHTML
            ? `<a class="product-subnav-link" href="#section-work">Work</a>`
            : '') + demoNav;
        const topbar = document.querySelector('.product-topbar');
        if (topbar) topbar.after(subnav);
    }

    bindAutoplayVideos(contentContainer);

    if (project.liveDemo === 'speech-radar') {
        const script = document.createElement('script');
        script.src = 'js/speech-radar-demo.js?v=speech-radar';
        document.body.appendChild(script);
    }

    if (project.id === 'prediction-machine') {
        if (pageNav && !pageNav.querySelector('[href="#section-demo"]')) {
            const demoLink = document.createElement('a');
            demoLink.className = 'page-nav-link';
            demoLink.href = '#section-demo';
            demoLink.textContent = 'Live Demo';
            const label = pageNav.querySelector('.page-nav-label');
            if (label && label.nextSibling) label.after(demoLink);
            else pageNav.insertBefore(demoLink, pageNav.firstChild);
        }
        const script = document.createElement('script');
        script.src = 'js/sketches/prediction-machine.js?v=orig2';
        document.body.appendChild(script);
    }

    let currentImageIndex = 0;
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxCounter = document.getElementById('lightbox-counter');
    let imageTrigger = null;

    window.openLightbox = (index) => {
        imageTrigger = document.activeElement;
        currentImageIndex = index;
        updateLightbox();
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        lightbox.querySelector('.close-lightbox').focus();
    };

    window.closeLightbox = () => {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        imageTrigger?.focus();
    };

    window.prevImage = (e) => {
        if (e) e.stopPropagation();
        currentImageIndex = (currentImageIndex - 1 + lightboxImages.length) % lightboxImages.length;
        updateLightbox();
    };

    window.nextImage = (e) => {
        if (e) e.stopPropagation();
        currentImageIndex = (currentImageIndex + 1) % lightboxImages.length;
        updateLightbox();
    };

    function updateLightbox() {
        const imgObj = lightboxImages[currentImageIndex];
        const url = typeof imgObj === 'string' ? imgObj : imgObj.url;

        lightboxImg.src = url;
        lightboxImg.alt = typeof imgObj === 'string' ? project.title : (imgObj.title || project.title);
        lightboxCounter.textContent = `${currentImageIndex + 1} / ${lightboxImages.length}`;
        lightboxCaption.innerHTML = '';

        if (typeof imgObj !== 'string') {
            if (imgObj.title || imgObj.materials || imgObj.dimensions) {
                let metadataHTML = '';
                if (imgObj.title) metadataHTML += `<div class="lightbox-title">${imgObj.title}</div>`;
                if (imgObj.materials) metadataHTML += `<div class="lightbox-materials">${imgObj.materials}</div>`;
                if (imgObj.dimensions) metadataHTML += `<div class="lightbox-dimensions">${imgObj.dimensions}</div>`;
                lightboxCaption.innerHTML = metadataHTML;
            } else if (imgObj.description) {
                lightboxCaption.textContent = imgObj.description;
            }
        }
    }

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Tab') {
            const controls = [...lightbox.querySelectorAll('button, a[href]')];
            const first = controls[0];
            const last = controls[controls.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
        if (e.key === 'ArrowLeft') prevImage();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'Escape') closeLightbox();
    });

    contentContainer.querySelectorAll('[data-lightbox-index]').forEach(trigger => {
        const open = () => {
            trigger.focus({ preventScroll: true });
            openLightbox(Number(trigger.dataset.lightboxIndex));
        };
        trigger.addEventListener('click', open);
        trigger.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                open();
            }
        });
    });

    function formatMediumsWithDots(mediums) {
        const order = ['Design Engineering', 'Photography', 'Printmaking', 'Technology'];
        const tags = [...mediums]
            .sort((a, b) => order.indexOf(a) - order.indexOf(b))
            .map(m => {
                const label = m === 'Design Engineering' ? 'Product Work' : m;
                return `<span class="medium-tag"><span class="medium-dot ${getDotClass(m)}"></span>${label}</span>`;
            })
            .join('');
        return `<span class="medium-tags">${tags}</span>`;
    }

    function getDotClass(medium) {
        const lower = medium.toLowerCase();
        if (lower === 'photography') return 'dot-photography';
        if (lower === 'printmaking') return 'dot-printmaking';
        if (lower === 'technology') return 'dot-technology';
        if (lower === 'design engineering') return 'dot-design-engineering';
        return 'dot-all';
    }

    window.scrollToSection = (section) => {
        const el = document.getElementById(`section-${section}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    bindMobileNav();
});

function bindMobileNav() {
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar || document.body.classList.contains('product-mode')) return;
    if (sidebar.querySelector('.nav-toggle')) return;

    const header = sidebar.querySelector('.sidebar-header') || sidebar;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nav-toggle';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'site-nav');
    btn.textContent = 'Menu';
    header.appendChild(btn);

    const nav = sidebar.querySelector('.filter-nav');
    if (nav && !nav.id) nav.id = 'site-nav';

    btn.addEventListener('click', () => {
        const open = sidebar.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
        btn.textContent = open ? 'Close' : 'Menu';
    });

    sidebar.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', () => {
            sidebar.classList.remove('is-open');
            btn.setAttribute('aria-expanded', 'false');
            btn.textContent = 'Menu';
        });
    });

    const mq = window.matchMedia('(max-width: 768px)');
    const syncToggle = () => {
        btn.hidden = !mq.matches;
        if (!mq.matches) {
            sidebar.classList.remove('is-open');
            btn.setAttribute('aria-expanded', 'false');
            btn.textContent = 'Menu';
        }
    };
    syncToggle();
    mq.addEventListener('change', syncToggle);
}

function bindAutoplayVideos(root) {
    const videos = (root || document).querySelectorAll('video[data-autoplay]');
    if (!videos.length) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    videos.forEach((video) => {
        video.muted = true;
        video.defaultMuted = true;
        video.playsInline = true;
        const reveal = () => video.classList.add('is-loaded');
        if (video.readyState >= 2) reveal();
        else video.addEventListener('loadeddata', reveal, { once: true });
    });

    if (reduceMotion) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const video = entry.target;
            if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
                const playPromise = video.play();
                if (playPromise && playPromise.catch) playPromise.catch(() => {});
            } else {
                video.pause();
            }
        });
    }, { threshold: [0, 0.25, 0.5] });

    videos.forEach((video) => observer.observe(video));
}
