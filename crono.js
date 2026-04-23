// crono.js — Web3 Lite Courses
// Responsabilidade: gerenciar a contagem regressiva promocional no banner

(function () {

    // ── CONFIGURAÇÃO ─────────────────────────────────────────
    // Atualizar esta data para a próxima promoção ativa
    const PROMO_END = new Date('2026-05-31T23:59:59').getTime();

    // ── ELEMENTOS ────────────────────────────────────────────
    const el = document.getElementById('countdown');
    if (!el) return;

    // ── FORMATA com zero à esquerda ──────────────────────────
    function pad(n) {
        return String(n).padStart(2, '0');
    }

    // ── TICK ─────────────────────────────────────────────────
    function tick() {
        const now      = Date.now();
        const distance = PROMO_END - now;

        if (distance <= 0) {
            el.textContent = 'Promoção encerrada — fique de olho nas próximas!';
            clearInterval(intervalId);
            return;
        }

        const days    = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours   = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60))       / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60))            / 1000);

        // Monta a string respeitando os dias (só exibe dias se > 0)
        let timeStr;
        if (days > 0) {
            timeStr = `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
        } else {
            timeStr = `${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
        }

        el.textContent = `Oferta de lançamento expira em: ${timeStr}`;
    }

    // ── START ─────────────────────────────────────────────────
    tick(); // chama de imediato para evitar delay de 1s
    const intervalId = setInterval(tick, 1000);

})();