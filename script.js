/* Basit mini çubuk grafik (canvas) — harici kütüphane yok */
(function () {
    const data = {
        labels: ["Test #1", "Test #2"],
        click: [32, 21], report: [8, 15]
    };
    const c = document.getElementById('chart');
    const ctx = c.getContext('2d');
    function draw() {
        const W = c.clientWidth, H = c.clientHeight;
        c.width = W * 2; c.height = H * 2; // retina
        ctx.scale(2, 2);
        ctx.clearRect(0, 0, W, H);
        const pad = { l: 40, r: 20, t: 14, b: 28 };
        const innerW = W - pad.l - pad.r;
        const innerH = H - pad.t - pad.b;
        const max = Math.max(...data.click, ...data.report, 40);
        // grid
        ctx.strokeStyle = '#e5e7eb';
        ctx.lineWidth = 1;
        for (let y = 0; y <= 4; y++) {
            const gy = pad.t + innerH * (y / 4);
            ctx.beginPath(); ctx.moveTo(pad.l, gy); ctx.lineTo(W - pad.r, gy); ctx.stroke();
            const val = Math.round(max * (1 - y / 4));
            ctx.fillStyle = '#6b7280'; ctx.font = '12px system-ui';
            ctx.fillText((val + '%').padStart(3, ' '), 4, gy + 4);
        }
        const groups = data.labels.length;
        const barW = innerW / (groups * 3); // click, report, gap
        for (let i = 0; i < groups; i++) {
            const baseX = pad.l + i * barW * 3 + barW * 0.5;
            // click (mavi)
            const v1 = data.click[i];
            const h1 = innerH * (v1 / max);
            ctx.fillStyle = '#0b5cff';
            ctx.fillRect(baseX, pad.t + innerH - h1, barW * 0.9, h1);
            // report (yeşil)
            const v2 = data.report[i];
            const h2 = innerH * (v2 / max);
            ctx.fillStyle = '#16a34a';
            ctx.fillRect(baseX + barW, pad.t + innerH - h2, barW * 0.9, h2);
            // etiket
            ctx.fillStyle = '#111827'; ctx.font = '12px system-ui';
            ctx.textAlign = 'center';
            ctx.fillText(data.labels[i], baseX + barW * 0.5, H - 8);
        }
        // gösterge
        ctx.fillStyle = '#111827'; ctx.font = '12px system-ui'; ctx.textAlign = 'left';
        ctx.fillRect(W - 170, 8, 10, 10); ctx.fillText('Tıklama %', W - 155, 17);
        ctx.fillStyle = '#16a34a'; ctx.fillRect(W - 170, 26, 10, 10); ctx.fillStyle = '#111827'; ctx.fillText('Raporlama %', W - 155, 35);
    }
    draw(); window.addEventListener('resize', draw, { passive: true });
})();

/* İsimleri anonimleştirme (tek tuşla geri alınır) */
let anonymized = false;
function toggleAnon() {
    document.querySelectorAll('[data-name]').forEach(td => {
        if (!td.dataset.orig) td.dataset.orig = td.textContent;
        if (!anonymized) {
            const parts = td.textContent.split(' ');
            td.textContent = (parts[0]?.[0] || 'A') + '*** ' + (parts[1]?.[0] || 'K') + '.';
        } else {
            td.textContent = td.dataset.orig;
        }
    });
    anonymized = !anonymized;
}

/* Örnek veri yükleme (gerekirse tek tuşla tabloya satır ekler) */
function fillExample() {
    const tbl = document.querySelector('#people tbody');
    const examples = [
        ['Cem Y.', 'Operasyon', 'Katıldı', '-'],
        ['Deniz A.', 'Finans', 'Katıldı', '-'],
        ['Selim R.', 'Satış', 'Katılmadı', 'İzinli'],
        ['Ece S.', 'Yönetim', 'Katıldı', '-']
    ];
    examples.forEach(r => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td data-name>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td>`;
        tbl.appendChild(tr);
    });
}