/*
 * Page runtime — local replacement for the builder runtime (view.js / code.js / message-box-local.js)
 * that the original card loads from builder.27biggroup.com. Each block mirrors the original behaviour:
 *
 *   1. Guest name from ?n=          5. Timeline rows fade in on scroll
 *   2. Scroll lock helpers          6. Background music + floating button
 *   3. Photo crops (cover × zoom)   7. RSVP + wishes forms, success popup
 *   4. Countdown                    8. Guest-book list
 */
(function () {
    'use strict';
    var UD = window.USER_DATA || {};
    var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    function onReady(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

    /* ---------- 1. Guest name (?n=Tên khách) ---------- */
    function guestName() {
        var n = '';
        try { n = (new URLSearchParams(location.search).get('n') || '').trim(); } catch (e) { }
        var name = n || window.GUEST_NAME || 'Quý Khách';
        document.querySelectorAll('.class_tenKhachMoi .ladi-headline').forEach(function (h) { h.textContent = name; });
        document.title = 'Kính mời ' + name + ' tới dự tiệc cưới của Minh Tuấn - Thu Hà';
    }

    /* ---------- 2. Scroll lock (code.js API used by the template) ---------- */
    function prevent(e) { e.preventDefault(); }
    window.disableScroll = function () {
        document.body.style.overflow = 'hidden';
        document.addEventListener('wheel', prevent, { passive: false });
        document.addEventListener('touchmove', prevent, { passive: false });
    };
    window.enableScroll = function () {
        document.body.style.overflow = '';
        document.removeEventListener('wheel', prevent, { passive: false });
        document.removeEventListener('touchmove', prevent, { passive: false });
    };

    /* ---------- 3. Photo crops: "true cover" size × zoom, offsets per mobile/desktop ---------- */
    var natural = {};
    function applyImage(id, data) {
        var el = document.getElementById(id);
        if (!el || !data || !data.url) return;
        var bg = el.querySelector('.ladi-image > .ladi-image-background') || el.querySelector('.ladi-image-background');
        if (!bg) return;
        var pos = (window.innerWidth >= 768 && data.desktop) ? data.desktop : data;
        var sc = pos.scale == null ? 1 : pos.scale;
        bg.style.setProperty('background-image', "url('" + data.url + "')", 'important');
        bg.style.setProperty('background-position', 'calc(50% + ' + (pos.offsetX || 0) + 'px) calc(50% + ' + (pos.offsetY || 0) + 'px)', 'important');
        bg.style.setProperty('background-repeat', 'no-repeat', 'important');
        var n = natural[data.url], cw = bg.offsetWidth, ch = bg.offsetHeight;
        if (n && cw && ch) {
            var k = Math.max(cw / n.w, ch / n.h);
            bg.style.setProperty('background-size', (n.w * k * sc) + 'px ' + (n.h * k * sc) + 'px', 'important');
        } else {
            bg.style.setProperty('background-size', (sc * 100) + '%', 'important');
            if (!n) {
                var im = new Image();
                im.onload = function () { natural[data.url] = { w: im.naturalWidth || 1, h: im.naturalHeight || 1 }; applyImage(id, data); };
                im.src = data.url;
            }
        }
    }
    window.__cardApplyImage = function (id, d) { UD.images = UD.images || {}; UD.images[id] = d; applyImage(id, d); };
    function applyImages() { var im = UD.images || {}; Object.keys(im).forEach(function (id) { applyImage(id, im[id]); }); }

    /* ---------- 4. Countdown ---------- */
    function countdown() {
        var cfg = window.WB_COUNTDOWN || {};
        var end = new Date(cfg.endTime).getTime();
        var el = { d: document.getElementById('cd-day'), h: document.getElementById('cd-hour'), m: document.getElementById('cd-min'), s: document.getElementById('cd-sec') };
        if (!el.d || isNaN(end)) return;
        function pad(v) { return v < 10 ? '0' + v : String(v); }
        function tick() {
            var t = Math.max(0, end - Date.now());
            var d = Math.floor(t / 864e5), h = Math.floor(t % 864e5 / 36e5), m = Math.floor(t % 36e5 / 6e4), s = Math.floor(t % 6e4 / 1e3);
            el.d.textContent = d; el.h.textContent = pad(h); el.m.textContent = pad(m); el.s.textContent = pad(s);
        }
        tick(); setInterval(tick, 1000);
    }

    /* ---------- 5. Timeline rows: wbTlViewIn, staggered 150 ms when scrolled into view ---------- */
    function timeline() {
        document.querySelectorAll('.wb-tl').forEach(function (wrap) {
            var rows = Array.prototype.slice.call(wrap.querySelectorAll('.wb-tl-row'));
            rows.forEach(function (r) { r.style.animation = 'none'; r.style.opacity = '0'; });
            if (!('IntersectionObserver' in window)) { rows.forEach(function (r) { r.style.opacity = ''; }); return; }
            var io = new IntersectionObserver(function (es) {
                if (!es[0].isIntersecting) return;
                io.disconnect();
                rows.forEach(function (r, i) { setTimeout(function () { r.style.animation = 'wbTlViewIn 0.7s ease-out both'; r.style.opacity = ''; }, i * 150); });
            }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
            io.observe(wrap);
        });
    }

    /* ---------- 6. Music: starts with "Mở thiệp", loops the configured excerpt, floating toggle ---------- */
    var ICON_NOTE = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>';
    var ICON_PAUSE = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
    function music() {
        var list = UD.musicPlaylist || [];
        if (!list.length) return;
        var track = list[0], started = false;
        var audio = document.getElementById('audio_music');
        audio.preload = 'auto';
        audio.src = track.url;

        function play() {
            var start = track.startTime || 0;
            var go = function () { try { audio.currentTime = start; } catch (e) { } audio.play().catch(function () { }); };
            if (audio.readyState >= 1) go(); else audio.addEventListener('loadedmetadata', go, { once: true });
        }
        audio.addEventListener('timeupdate', function () {
            var end = track.endTime > (track.startTime || 0) ? track.endTime : audio.duration;
            if (end && audio.currentTime >= end - 0.3) play();   // one-track playlist → loop the excerpt
        });
        audio.addEventListener('ended', play);
        function start() { if (started) { audio.play().catch(function () { }); return; } started = true; play(); }

        var btn = document.createElement('div');
        btn.id = 'wb-music-btn';
        btn.style.background = UD.musicBtnColor || '#2A3A86';
        btn.style.display = 'none';
        btn.setAttribute('role', 'button');
        btn.setAttribute('aria-label', 'Bật / tắt nhạc');
        function sync() {
            var on = !audio.paused;
            btn.className = on ? 'Btn_closeMusic playing' : 'Btn_openMusic';
            btn.innerHTML = on ? ICON_PAUSE : ICON_NOTE;
        }
        sync();
        ['play', 'pause', 'ended'].forEach(function (t) { audio.addEventListener(t, sync); });
        btn.addEventListener('click', function () {
            if (!audio.paused) audio.pause(); else start();
            setTimeout(sync, 150);
        });
        document.body.appendChild(btn);

        // the cover's "Mở thiệp" button opens the card AND starts the music (browser autoplay needs this gesture)
        document.querySelectorAll('.Btn_opencard.Btn_openMusic').forEach(function (b) {
            b.addEventListener('click', function () { start(); btn.style.display = 'flex'; });
        });
    }

    /* ---------- 7. Forms + popup ---------- */
    var ICONS = {
        heart: '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M32 56S8 40 8 22a14 14 0 0128 0 14 14 0 0128 0C64 40 32 56 32 56z" fill="#AC7134"/><path d="M32 56S8 40 8 22a14 14 0 0128 0 14 14 0 0128 0C64 40 32 56 32 56z" fill="url(#hg)"/><defs><linearGradient id="hg" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse"><stop stop-color="#E6B066"/><stop offset="1" stop-color="#AC7134"/></linearGradient></defs></svg>',
        check: '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="30" fill="url(#cg)"/><path d="M20 33l9 9 16-18" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><defs><linearGradient id="cg" x1="2" y1="2" x2="62" y2="62" gradientUnits="userSpaceOnUse"><stop stop-color="#E6B066"/><stop offset="1" stop-color="#AC7134"/></linearGradient></defs></svg>'
    };
    // the template restyles #wb-popup-icon with its own star icon (css/template-popup.css)
    var TB_ICON = '<span class="vong"></span><span class="sao"><svg viewBox="0 0 24 24"><path d="M12 0C12.6 8 16 11.4 24 12C16 12.6 12.6 16 12 24C11.4 16 8 12.6 0 12C8 11.4 11.4 8 12 0Z" fill="currentColor"/></svg></span>' +
        [1, 2, 3].map(function (i) { return '<span class="nho n' + i + '"><svg viewBox="0 0 24 24"><path d="M12 0C12.6 8 16 11.4 24 12C16 12.6 12.6 16 12 24C11.4 16 8 12.6 0 12C8 11.4 11.4 8 12 0Z" fill="currentColor"/></svg></span>'; }).join('');

    function showPopup(o) {
        var old = document.getElementById('wb-popup-overlay'); if (old) old.remove();
        var ov = document.createElement('div');
        ov.id = 'wb-popup-overlay';
        ov.innerHTML = '<div id="wb-popup-box"><div id="wb-popup-icon" data-tb="1">' + TB_ICON + '</div>' +
            '<div id="wb-popup-title">' + (o.title || '') + '</div><div id="wb-popup-desc">' + (o.desc || '') + '</div>' +
            '<button id="wb-popup-btn">' + (o.btnLabel || 'Đóng') + '</button>' +
            '<div id="wb-popup-bar-wrap"><div id="wb-popup-bar"></div></div></div>';
        document.body.appendChild(ov);
        function close() { ov.classList.add('wb-closing'); setTimeout(function () { ov.remove(); }, 210); }
        ov.querySelector('#wb-popup-btn').addEventListener('click', close);
        ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
        var bar = ov.querySelector('#wb-popup-bar'), ms = o.autoClose || 4500;
        bar.style.transitionDuration = ms + 'ms';
        requestAnimationFrame(function () { requestAnimationFrame(function () { bar.style.width = '0%'; }); });
        setTimeout(close, ms);
    }
    window.wbShowPopup = showPopup;

    function cfgOf(wrapper) { var s = wrapper.querySelector('.wb-form-config'); try { return JSON.parse(s.textContent); } catch (e) { return {}; } }
    function bindOpts(root) {
        root.querySelectorAll('.wb-opt-group').forEach(function (g) {
            g.querySelectorAll('[data-val]').forEach(function (l) {
                l.addEventListener('click', function () {
                    g.querySelectorAll('[data-val]').forEach(function (x) { x.classList.remove('active'); });
                    l.classList.add('active');
                });
            });
        });
    }
    function opt(root, name) { var a = root.querySelector('[data-name="' + name + '"] .active'); return a ? a.getAttribute('data-val') : ''; }
    function fail(fb, msg) { fb.className = 'wb-feedback err'; fb.textContent = msg; }

    function rsvp() {
        var w = document.getElementById('RSVP_SR'); if (!w) return;
        var cfg = cfgOf(w); bindOpts(w);
        var count = w.querySelector('.wb-guest-count-field'), val = w.querySelector('.wb-counter-val');
        w.querySelector('[data-name="attendance"]').addEventListener('click', function () { count.style.display = opt(w, 'attendance') === 'yes' ? '' : 'none'; });
        w.querySelector('.wb-dec').addEventListener('click', function () { var v = parseInt(val.value) || 1; if (v > 1) val.value = v - 1; });
        w.querySelector('.wb-inc').addEventListener('click', function () { var v = parseInt(val.value) || 1; if (v < 20) val.value = v + 1; });
        var btn = w.querySelector('.wb-submit-btn'), label0 = btn.textContent, fb = w.querySelector('.wb-feedback'), note = fb.innerHTML;
        btn.addEventListener('click', function () {
            var name = w.querySelector('[name=name]').value.trim(), guestOf = opt(w, 'guestOf'), att = opt(w, 'attendance');
            fb.className = 'wb-feedback'; fb.innerHTML = note;
            if (!name) return fail(fb, 'Vui lòng nhập tên');
            if (!guestOf) return fail(fb, 'Vui lòng chọn bạn là khách của ai');
            if (!att) return fail(fb, 'Vui lòng chọn xác nhận tham dự');
            btn.disabled = true; btn.textContent = 'Đang gửi...';
            var fd = new FormData();
            fd.append('slug', 'weddingA1'); fd.append('name', name); fd.append('guestOf', guestOf);
            fd.append('attendance', att); fd.append('guestCount', parseInt(val.value) || 1); fd.append('extraFields', '[]');
            fetch('php/rsvp.php', { method: 'POST', body: fd }).then(function (r) { return r.json(); }).then(function (j) {
                if (j.status !== 'ok') throw new Error(j.error || 'Lỗi không xác định');
                btn.textContent = 'Đã xác nhận';
                showPopup({ title: cfg.successTitle, desc: cfg.successDesc, btnLabel: cfg.successBtnLabel, autoClose: 4500 });
            }).catch(function (e) { fail(fb, e.message || 'Có lỗi xảy ra, vui lòng thử lại'); btn.disabled = false; btn.textContent = label0; });
        });
    }

    function wishes() {
        var w = document.getElementById('MSG_SR'); if (!w) return;
        var cfg = cfgOf(w); bindOpts(w);
        var ta = w.querySelector('[name=message]'), cc = w.querySelector('.wb-char-count');
        function upd() { var n = ta.value.length; cc.querySelector('.wb-char-num').textContent = n; cc.classList.toggle('full', n >= 1500); }
        ta.addEventListener('input', upd);
        var btn = w.querySelector('.wb-submit-btn'), label0 = btn.textContent, fb = w.querySelector('.wb-feedback'), note = fb.innerHTML;
        btn.addEventListener('click', function () {
            var name = w.querySelector('[name=name]').value.trim(), msg = ta.value.trim(), vis = opt(w, 'visibility') || 'all';
            fb.className = 'wb-feedback'; fb.innerHTML = note;
            if (!name) return fail(fb, 'Vui lòng nhập tên');
            if (!msg) return fail(fb, 'Vui lòng nhập lời nhắn');
            btn.disabled = true; btn.textContent = 'Đang gửi...';
            var fd = new FormData();
            fd.append('slug', 'weddingA1'); fd.append('name', name); fd.append('visibility', vis); fd.append('message', msg);
            fetch('php/message.php', { method: 'POST', body: fd }).then(function (r) { return r.json(); }).then(function (j) {
                if (j.status !== 'ok') throw new Error(j.error || 'Lỗi không xác định');
                w.querySelector('[name=name]').value = ''; ta.value = ''; upd();
                btn.disabled = false; btn.textContent = label0;
                showPopup({ title: cfg.successTitle, desc: cfg.successDesc, btnLabel: cfg.successBtnLabel, autoClose: 4500 });
                loadMessages(false);
            }).catch(function (e) { fail(fb, e.message || 'Có lỗi xảy ra, vui lòng thử lại'); btn.disabled = false; btn.textContent = label0; });
        });
    }

    /* ---------- 8. Guest book list (public wishes, newest first) ---------- */
    var shown = {};
    function loadMessages(first) {
        var box = document.getElementById('MessageBox'); if (!box) return;
        fetch('php/get-messages.php').then(function (r) { return r.json(); }).then(function (list) {
            var pub = list.filter(function (m) { return m.visibility !== 'private' && String(m.name || '').trim() && String(m.message || '').trim(); });
            var total = pub.length;
            pub.forEach(function (m, i) {
                var id = 'msg_' + i; if (shown[id]) return; shown[id] = 1;
                var d = document.createElement('div');
                d.className = 'MessageBox-item ' + (first ? 'wb-msg-first' : 'wb-msg-enter');
                d.setAttribute('data-id', id);
                if (first) d.style.animationDelay = ((total - 1 - i) * 60) + 'ms';
                d.innerHTML = '<h2 class="MessageBox-item-name">' + esc(m.name) + '</h2><p class="MessageBox-item-message">' + esc(m.message) + '</p>' +
                    '<div class="MessageBox-item-reply" style="display:' + (m.reply ? 'block' : 'none') + '"><div class="MessageBox-item-reply-title">Cô dâu - Chú rể trả lời</div><div class="MessageBox-item-reply-content">' + esc(m.reply || '') + '</div></div>';
                box.insertBefore(d, box.firstChild);
            });
            var ph = document.getElementById('MessageBox-placeholder');
            if (ph) { ph.style.display = box.querySelector('.MessageBox-item') ? 'none' : 'block'; box.appendChild(ph); }
        }).catch(function () { });
    }

    guestName();
    onReady(function () {
        guestName();
        applyImages();
        setTimeout(applyImages, 700);
        var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(applyImages, 150); });
        countdown();
        if (!reduceMotion) timeline();
        music();
        rsvp();
        wishes();
        loadMessages(true);
    });
})();
