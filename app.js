// app.js — Web3 Lite Courses
// Responsabilidades: cursor glow, reveal on scroll, download e-book, smooth scroll

document.addEventListener('DOMContentLoaded', () => {

    // ── 1. CURSOR GLOW ──────────────────────────────────────
    const glow = document.getElementById('cursorGlow');
    if (glow) {
        let mouseX = 0, mouseY = 0;
        let glowX = 0, glowY = 0;
        let rafId = null;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            if (!rafId) {
                rafId = requestAnimationFrame(animateGlow);
            }
        });

        function animateGlow() {
            // Lerp suave para não seguir o cursor 1:1
            glowX += (mouseX - glowX) * 0.08;
            glowY += (mouseY - glowY) * 0.08;
            glow.style.left = glowX + 'px';
            glow.style.top  = glowY + 'px';
            rafId = requestAnimationFrame(animateGlow);
        }

        // Esconde o glow ao sair da janela
        document.addEventListener('mouseleave', () => {
            glow.style.opacity = '0';
        });
        document.addEventListener('mouseenter', () => {
            glow.style.opacity = '1';
        });
    }

    // ── 2. REVEAL ON SCROLL (Intersection Observer) ─────────
    const revealEls = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    revealEls.forEach((el) => revealObserver.observe(el));

    // ── 3. DOWNLOAD E-BOOK ───────────────────────────────────
    const downloadBtn = document.getElementById('downloadEbookBtn');

    if (downloadBtn) {
        downloadBtn.addEventListener('click', (e) => {
            e.preventDefault();

            // Feedback imediato no botão
            const originalHTML = downloadBtn.innerHTML;
            downloadBtn.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" class="spin">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" stroke-dasharray="31.4" stroke-dashoffset="10"/>
                </svg>
                <span>Gerando PDF...</span>
            `;
            downloadBtn.disabled = true;
            downloadBtn.style.opacity = '0.7';

            setTimeout(() => {
                // Tenta fazer download da imagem real como JPEG
                const link = document.createElement('a');
                link.href = 'capa.jpg';
                link.download = 'Web3Lite_Ebook_Gratuito.jpg';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                // Restaura o botão
                downloadBtn.innerHTML = originalHTML;
                downloadBtn.disabled = false;
                downloadBtn.style.opacity = '';

                // Toast de confirmação
                showToast('✦ E-book baixado com sucesso!');
            }, 600);
        });
    }

    // ── 4. SMOOTH SCROLL para âncoras ───────────────────────
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offset = 70; // altura do banner
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ── 5. HELPER: Toast notification ───────────────────────
    function showToast(message) {
        const toast = document.getElementById('toast');
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3500);
    }

    // Expõe showToast globalmente para uso em outros módulos
    window.showToast = showToast;

});