document.addEventListener('DOMContentLoaded', () => {
    const emailLink = document.getElementById('email-link');

    if (emailLink) {
        emailLink.addEventListener('click', (event) => {
            const mailtoUrl = 'mailto:mox25nader@gmail.com?subject=Hello%20from%20your%20website';
            const fallbackUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=mox25nader@gmail.com';

            if (emailLink.getAttribute('href') === fallbackUrl) {
                return;
            }

            event.preventDefault();
            window.location.href = mailtoUrl;
            window.setTimeout(() => {
                window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
            }, 250);
        });
    }

    const articles = Array.from(document.querySelectorAll('main article'));

    if (!articles.length) return;

    const overlay = document.createElement('div');
    overlay.className = 'image-lightbox';
    overlay.innerHTML = `
        <div class="image-lightbox__inner">
            <button class="image-lightbox__close" type="button" aria-label="Close image viewer">×</button>
            <button class="image-lightbox__nav image-lightbox__nav--prev" type="button" aria-label="Previous image">←</button>
            <img class="image-lightbox__image" src="" alt="">
            <button class="image-lightbox__nav image-lightbox__nav--next" type="button" aria-label="Next image">→</button>
        </div>
    `;

    document.body.appendChild(overlay);

    const imageEl = overlay.querySelector('.image-lightbox__image');
    const closeBtn = overlay.querySelector('.image-lightbox__close');
    const prevBtn = overlay.querySelector('.image-lightbox__nav--prev');
    const nextBtn = overlay.querySelector('.image-lightbox__nav--next');

    let currentGroup = [];
    let currentIndex = 0;

    const openLightbox = (images, index) => {
        currentGroup = images;
        currentIndex = index;
        updateLightbox();
        overlay.classList.add('is-open');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        overlay.classList.remove('is-open');
        document.body.style.overflow = '';
    };

    const updateLightbox = () => {
        if (!currentGroup.length) return;
        const currentImage = currentGroup[currentIndex];
        imageEl.src = currentImage.src;
        imageEl.alt = currentImage.alt;
    };

    const showPrev = () => {
        currentIndex = (currentIndex - 1 + currentGroup.length) % currentGroup.length;
        updateLightbox();
    };

    const showNext = () => {
        currentIndex = (currentIndex + 1) % currentGroup.length;
        updateLightbox();
    };

    articles.forEach((article) => {
        const images = Array.from(article.querySelectorAll('img'));
        images.forEach((img, index) => {
            img.style.cursor = 'zoom-in';
            img.addEventListener('click', () => openLightbox(images, index));
        });
    });

    closeBtn.addEventListener('click', closeLightbox);
    overlay.addEventListener('click', (event) => {
        if (event.target === overlay) closeLightbox();
    });
    prevBtn.addEventListener('click', showPrev);
    nextBtn.addEventListener('click', showNext);

    document.addEventListener('keydown', (event) => {
        if (!overlay.classList.contains('is-open')) return;
        if (event.key === 'Escape') closeLightbox();
        if (event.key === 'ArrowLeft') showPrev();
        if (event.key === 'ArrowRight') showNext();
    });
});
