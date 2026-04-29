document.addEventListener('DOMContentLoaded', function(){
    // Header background on scroll
    const header = document.querySelector('.site-header');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 40) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
    });

    // Mobile nav toggle (accessible)
    const WA_NUMBER = '244934982941';
    const navToggle = document.getElementById('navToggle');
    const navList = document.querySelector('.nav-list');
    if(navToggle){
        navToggle.setAttribute('aria-expanded','false');
        navToggle.addEventListener('click', () => {
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', String(!expanded));
            if(!expanded){
                navList.style.display = 'flex';
                navList.setAttribute('aria-hidden','false');
            } else {
                navList.style.display = 'none';
                navList.setAttribute('aria-hidden','true');
            }
        });
    }

    // Product modal (Encomendar)
    const modal = document.getElementById('orderModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalPrice = document.getElementById('modalPrice');
    const modalWhats = document.getElementById('modalWhats');
    const modalClose = document.getElementById('modalClose');

    function openModal(name, price){
        modalTitle.textContent = name;
        modalPrice.textContent = price + ' Kz';
        const text = encodeURIComponent(`${name} - ${price} Kz`);
        modalWhats.href = `https://wa.me/${WA_NUMBER}?text=${text}`;
        // store last focused element then show modal
        lastFocused = document.activeElement;
        modal.setAttribute('aria-hidden','false');
        // focus close for keyboard users
        setTimeout(()=> modalClose && modalClose.focus(), 50);
    }

    function closeModal(){
        modal.setAttribute('aria-hidden','true');
        // restore focus
        try{ lastFocused && lastFocused.focus(); }catch(e){}
    }

    modalClose && modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e)=>{ if(e.target === modal) closeModal(); });
    // close modal with Escape and trap focus inside modal when open
    document.addEventListener('keydown', (e)=>{
        if(e.key === 'Escape') closeModal();
        // simple focus trap
        if(e.key === 'Tab' && modal.getAttribute('aria-hidden') === 'false'){
            const focusable = modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
            if(!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length-1];
            if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
            else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
        }
    });

    let lastFocused = null;

    document.querySelectorAll('[data-buy]').forEach(btn=>{
        // attach accessible label and click handler
        const card = btn.closest('.card');
        const name = card && (card.dataset.name || (card.querySelector('h3') && card.querySelector('h3').innerText)) || 'produto';
        const price = card && (card.dataset.price || (card.querySelector('.price') && card.querySelector('.price').innerText)) || '';
        btn.setAttribute('aria-label', `Encomendar ${name} ${price}`);
        btn.type = 'button';
        btn.addEventListener('click', (e)=>{
            const c = e.target.closest('.card');
            const n = c && (c.dataset.name || c.querySelector('h3').innerText);
            const p = c && (c.dataset.price || c.querySelector('.price').innerText);
            openModal(n, p);
        });
    });

    // Reveal animations using IntersectionObserver (staggered)
    const revealEls = Array.from(document.querySelectorAll('.card, .hero-content'));
    if('IntersectionObserver' in window && revealEls.length){
        const obs = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if(entry.isIntersecting){
                    // Stagger cards
                    if(entry.target.classList.contains('card')){
                        const idx = revealEls.indexOf(entry.target);
                        setTimeout(()=> entry.target.classList.add('reveal'), (idx % 6) * 90);
                    } else entry.target.classList.add('reveal');
                    observer.unobserve(entry.target);
                }
            });
        }, {threshold: 0.12});

        revealEls.forEach(el => obs.observe(el));
    } else {
        // fallback: show all
        revealEls.forEach(el=>el.classList.add('reveal'));
    }
});