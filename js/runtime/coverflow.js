/*
 * 3D coverflow album — the original builder's WBCoverflow module (view.js), unchanged,
 * plus a small mount step that builds the album items from USER_DATA.albumsV2.
 */
(function () {
    window.WBCoverflow = window.WBCoverflow || (function () {
        function css() {
            if (document.getElementById('wb-cf-css')) return;
            const s = document.createElement('style');
            s.id = 'wb-cf-css';
            s.textContent =
                '.wb-cf{position:relative!important;display:block!important;column-count:auto!important;perspective:1100px;overflow:hidden!important;padding:0!important;touch-action:pan-y;-webkit-user-select:none;user-select:none}' +
                '.wb-cf>.wb-cf-it{position:absolute!important;left:50%!important;margin:0!important;grid-column:auto!important;transition:transform .65s cubic-bezier(.2,.8,.2,1),opacity .45s ease,filter .65s ease!important;will-change:transform;box-shadow:0 18px 40px rgba(0,0,0,.35)}' +
                '.wb-cf>.wb-cf-it.wb-cf-ben{filter:brightness(.72) saturate(.9)}' +
                '.wb-cf>.wb-cf-it.wb-cf-nhay{transition:none!important}' +
                '.wb-cf-nut{position:absolute;top:var(--cf-giua,45%);z-index:200;width:38px;height:38px;margin-top:-19px;padding:0;border:0;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.88);color:#333;box-shadow:0 4px 14px rgba(0,0,0,.3);transition:transform .2s,background .2s}' +
                '.wb-cf-nut:hover{transform:scale(1.08);background:#fff}.wb-cf-nut svg{width:20px;height:20px}' +
                '.wb-cf-nut.truoc{left:6px}.wb-cf-nut.sau{right:6px}' +
                '.wb-cf-dots{position:absolute;left:0;right:0;bottom:10px;z-index:200;display:flex;justify-content:center;gap:7px}' +
                '.wb-cf-dots button{width:8px;height:8px;padding:0;border:0;border-radius:99px;cursor:pointer;background:rgba(127,127,127,.45);transition:width .3s,background .3s}' +
                '.wb-cf-dots button.on{width:22px;background:currentColor}';
            document.head.appendChild(s);
        }
        function flow(d) {
            const ad = Math.abs(d);
            const rot = d === 0 ? 0 : (d > 0 ? -38 : 38);
            return 'translateX(-50%) translateX(' + (d * 58) + '%) translateZ(' + (-ad * 120) + 'px) rotateY(' + rot + 'deg) scale(' + (d === 0 ? 1 : 0.84) + ')';
        }
        // khoảng cách vòng từ ô k tới ô giữa i trên N ô: -N/2 < d <= N/2
        function vong(k, i, N) { let d = ((k - i) % N + N) % N; if (d > N / 2) d -= N; return d; }
        const MUI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>';
        function mount(inner, opt) {
            if (!inner) return;
            opt = opt || {};
            css();
            // bản sao cũ bỏ đi, dựng lại theo danh sách ảnh gốc hiện tại
            Array.prototype.forEach.call(inner.querySelectorAll(':scope > .wb-cf-ban'), function (c) { c.remove(); });
            const items = Array.prototype.filter.call(inner.children, function (c) { return c.matches('.photoBookImage, .wbgv2-item'); });
            if (!items.length) return;
            const W = inner.clientWidth || (inner.parentElement && inner.parentElement.clientWidth) || 360;
            const p = String(inner.getAttribute('data-cf-ratio') || '2/3').split('/').map(Number);
            const rw = p[0] || 2, rh = p[1] || 3;
            let itemW = Math.round(Math.min(W * 0.56, 360));
            let itemH = Math.round(itemW * rh / rw);
            if (itemH > 520) { itemH = 520; itemW = Math.round(itemH * rw / rh); }
            const top = 16, H = itemH + top + 44;
            inner.style.setProperty('height', H + 'px', 'important');
            inner.style.setProperty('--cf-giua', (top + itemH / 2) + 'px');
            // ô = ảnh gốc + bản sao (album 2–4 ảnh)
            const L = items.length, o = items.slice(), goc = items.map(function (_, k) { return k; });
            if (L > 1 && L < 5) {
                const lap = Math.ceil(5 / L);
                for (let r = 1; r < lap; r++) items.forEach(function (it, k) {
                    const c = it.cloneNode(true);
                    c.removeAttribute('id'); c.querySelectorAll('[id]').forEach(function (x) { x.removeAttribute('id'); });
                    c.classList.add('wb-cf-ban'); c.setAttribute('aria-hidden', 'true'); c.setAttribute('data-cf-goc', String(k));
                    if (opt.edit) c.classList.remove('ClientEditImage', 'is-selected', 'is-editing');
                    inner.insertBefore(c, inner.querySelector(':scope > .wb-cf-nut'));
                    o.push(c); goc.push(k);
                });
            }
            let st = inner.__wbCf;
            if (!st) {
                st = inner.__wbCf = { i: Math.floor(Math.max(0, items.length - 1) / 2), auto: null, d: [] };
                const truoc = document.createElement('button');
                truoc.type = 'button'; truoc.className = 'wb-cf-nut truoc'; truoc.setAttribute('aria-label', 'Ảnh trước'); truoc.innerHTML = MUI;
                const sau = truoc.cloneNode(true); sau.className = 'wb-cf-nut sau'; sau.setAttribute('aria-label', 'Ảnh sau'); sau.querySelector('svg').style.transform = 'scaleX(-1)';
                const dots = document.createElement('div'); dots.className = 'wb-cf-dots';
                inner.appendChild(truoc); inner.appendChild(sau); inner.appendChild(dots);
                st.dots = dots;
                const tay = function (n) { st.go(n); if (st.auto) { clearInterval(st.auto); st.auto = null; } };
                truoc.addEventListener('click', function (e) { e.stopPropagation(); tay(st.i - 1); });
                sau.addEventListener('click', function (e) { e.stopPropagation(); tay(st.i + 1); });
                // chấm = ảnh gốc thứ k: đưa ô gần nhất đang mang ảnh đó ra giữa
                dots.addEventListener('click', function (e) {
                    const b = e.target.closest('button'); if (!b) return; e.stopPropagation();
                    const k = +b.dataset.k, N = st.items.length; let best = st.i, bd = 1e9;
                    st.goc.forEach(function (g, s) { if (g === k) { const d = Math.abs(vong(s, st.i, N)); if (d < bd) { bd = d; best = s; } } });
                    tay(best);
                });
                // bấm ảnh bên cạnh = đưa ảnh đó ra giữa (chặn ở pha bắt để ảnh không mở lớn / không bị chọn sửa)
                inner.addEventListener('click', function (e) {
                    const it = e.target.closest('.wb-cf-it');
                    if (!it || it.parentElement !== inner) return;
                    const k = st.items.indexOf(it);
                    if (k < 0) return;
                    if (k !== st.i) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); tay(k); return; }
                    // trang soạn: bấm BẢN SAO ở giữa → đưa ảnh gốc ra giữa rồi mở đúng ảnh gốc để sửa
                    if (st.edit && it.classList.contains('wb-cf-ban')) {
                        e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
                        const g = st.goc[k]; tay(g);
                        setTimeout(function () { const og = st.items[g]; if (og) og.click(); }, 700);
                    }
                }, true);
                let x0 = null, y0 = 0;
                inner.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; }, { passive: true });
                inner.addEventListener('pointerup', function (e) {
                    if (x0 === null) return;
                    const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
                    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) tay(st.i + (dx < 0 ? 1 : -1));
                }, { passive: true });
                st.go = function (n) {
                    const N = st.items.length;
                    st.i = ((n % N) + N) % N;
                    st.items.forEach(function (it, k) {
                        const d = N > 1 ? vong(k, st.i, N) : 0, ad = Math.abs(d), cu = st.d[k];
                        // bản sao: chép lại ảnh nền của ảnh gốc (ảnh gốc có thể vừa nạp xong / vừa được thay)
                        if (it.classList.contains('wb-cf-ban')) {
                            const a = st.items[st.goc[k]], bg1 = a && a.querySelector('.ladi-image-background'), bg2 = it.querySelector('.ladi-image-background');
                            if (bg1 && bg2) { const cs = getComputedStyle(bg1); bg2.style.setProperty('background-image', cs.backgroundImage, 'important'); bg2.style.setProperty('background-size', cs.backgroundSize, 'important'); bg2.style.setProperty('background-position', cs.backgroundPosition, 'important'); }
                        }
                        // ô vòng từ mép này sang mép kia: nhảy thẳng, không lướt ngang qua giữa
                        const nhay = cu !== undefined && Math.abs(d - cu) > 1;
                        if (nhay) it.classList.add('wb-cf-nhay');
                        it.style.setProperty('transform', flow(d), 'important');
                        it.style.setProperty('z-index', String(100 - ad), 'important');
                        it.style.setProperty('opacity', ad > 3 ? '0' : '1', 'important');
                        it.style.setProperty('pointer-events', ad > 3 ? 'none' : 'auto', 'important');
                        it.classList.toggle('wb-cf-ben', d !== 0);
                        if (nhay) { void it.offsetWidth; it.classList.remove('wb-cf-nhay'); }
                        st.d[k] = d;
                    });
                    const gi = st.goc[st.i];
                    Array.prototype.forEach.call(st.dots.children, function (b, k) { b.classList.toggle('on', k === gi); });
                };
                if (!opt.edit && items.length > 1 && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
                    st.auto = setInterval(function () { if (!document.hidden) st.go(st.i + 1); }, 3800);
                }
            }
            st.edit = !!opt.edit;
            st.items = o; st.goc = goc; st.d = [];
            if (st.i > o.length - 1) st.i = o.length - 1;
            st.dots.innerHTML = L > 1 ? items.map(function (_, k) { return '<button type="button" data-k="' + k + '" aria-label="Ảnh ' + (k + 1) + '"></button>'; }).join('') : '';
            inner.querySelectorAll('.wb-cf-nut').forEach(function (b) { b.style.display = L > 1 ? '' : 'none'; });
            o.forEach(function (it) {
                it.classList.add('wb-cf-it');
                it.style.setProperty('width', itemW + 'px', 'important');
                it.style.setProperty('height', itemH + 'px', 'important');
                it.style.setProperty('top', top + 'px', 'important');
                it.style.setProperty('aspect-ratio', 'auto', 'important');
                it.style.setProperty('max-width', 'none', 'important');
            });
            st.go(st.i);
        }
        return { mount: mount };
    })();

    function buildAlbum() {
        var ud = window.USER_DATA || {}, cfg = ud.albumsV2 && ud.albumsV2.ALBUM_SR;
        var host = document.querySelector('#ALBUM_SR > .ladi-html-code');
        if (!cfg || !cfg.images || !cfg.images.length || !host) return;
        host.innerHTML = '<div class="wbgv2 wbgv2-layout-coverflow wb-cf" data-cf-ratio="' + (cfg.ratio || '2/3') + '">' +
            cfg.images.map(function (url, i) {
                return '<div id="ALBUM_SR_IMG_' + i + '" class="ClientEditImage photoBookImage wbgv2-item" data-ratio="' + (cfg.ratio || '2/3') + '" style="border-radius:' + (cfg.borderRadius || 8) + 'px;cursor:pointer">' +
                    '<div class="ladi-image"><div class="ladi-image-background" style="background-image:url(&quot;' + url + '&quot;);background-size:cover;background-position:center;background-repeat:no-repeat"></div></div></div>';
            }).join('') + '</div>';
        var inner = host.querySelector('.wb-cf');
        window.WBCoverflow.mount(inner);
        var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { window.WBCoverflow.mount(inner); }, 200); });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildAlbum); else buildAlbum();
})();
