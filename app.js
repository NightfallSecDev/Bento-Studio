document.addEventListener('DOMContentLoaded', () => {
    // ---- Filter & Drawer Logic ----
    const filterBtns = document.querySelectorAll('.filter-btn');
    const bentoCards = document.querySelectorAll('.bento-card');
    const drawer = document.getElementById('case-study-drawer');
    const closeBtn = document.querySelector('.close-drawer');

    // Filtering
    if(filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                bentoCards.forEach(card => {
                    if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.9)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 500); 
                    }
                });
            });
        });
    }

    // Drawer Reveal
    bentoCards.forEach(card => {
        // Card Mouse Glow Effect
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });

        // Click to Open Drawer
        card.addEventListener('click', () => {
            if(!drawer) return;

            // Only act if the card has a title
            const titleEl = card.querySelector('h3');
            if(!titleEl) return;

            const title = titleEl.innerText;
            const descEl = card.querySelector('.full-desc') || card.querySelector('p');
            const desc = descEl ? (descEl.innerHTML || descEl.innerText) : '';
            
            const bgImageEl = card.querySelector('.bento-bg');
            const bgImage = bgImageEl && bgImageEl.tagName === 'IMG' ? bgImageEl.src : '';
            
            const tagEl = card.querySelector('.bento-tag');
            const tag = tagEl ? tagEl.innerText : 'Detail';

            drawer.querySelector('h2').innerText = title;
            drawer.querySelector('.drawer-body').innerHTML = `<p>${desc}</p>`;
            
            const drawerHeaderImg = drawer.querySelector('.drawer-header img');
            if (bgImage) {
                drawerHeaderImg.style.display = 'block';
                drawerHeaderImg.src = bgImage;
            } else {
                drawerHeaderImg.style.display = 'none';
            }
            
            const metaItems = drawer.querySelectorAll('.drawer-meta-item span:nth-child(2)');
            if(metaItems.length >= 3) {
                metaItems[0].innerText = tag;
                metaItems[1].innerText = new Date().getFullYear();
                metaItems[2].innerText = 'View Project';
            }

            drawer.classList.add('active');
            document.body.style.overflow = 'hidden'; 
        });
    });

    if (closeBtn && drawer) {
        closeBtn.addEventListener('click', () => {
            drawer.classList.remove('active');
            document.body.style.overflow = ''; 
        });
    }

    // ---- Custom Magnetic Cursor ----
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if (cursorDot && cursorOutline) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // Adding a slight delay for the outline for a smooth trailing effect
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        // Hover effect on interactive elements
        const interactives = document.querySelectorAll('a, button, .bento-card, .filter-btn, input, textarea');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.style.width = '60px';
                cursorOutline.style.height = '60px';
                cursorOutline.style.backgroundColor = 'rgba(157, 78, 221, 0.1)';
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.style.width = '40px';
                cursorOutline.style.height = '40px';
                cursorOutline.style.backgroundColor = 'transparent';
            });
        });
    }
});
