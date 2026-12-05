/*
 * Áp dữ liệu từ js/card-data.js (do editor.html ghi) vào trang mẫu Hà Nội Xưa (Weading-A11).
 * Chạy sau khi USER_DATA được khai báo và trước view.js / local-countdown.js.
 */
(function () {
    'use strict';
    var qs = new URLSearchParams(location.search);
    var PREVIEW = qs.get('preview') === '1';
    var DRAFT_KEY = 'weddingA11.editorDraft';

    var data = window.CARD_DATA || null;
    if (PREVIEW) {
        try { var d = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null'); if (d) data = d; } catch (e) { }
    }

    var ICONS = {
        letter: '<svg width="22" height="22" fill="currentColor" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M322,185.1h-88.3c-2.8,0-5,2.2-5,5s2.2,5,5,5H322c2.8,0,5-2.2,5-5S324.7,185.1,322,185.1z"/><path d="M162.5,195.1h41.2c2.8,0,5-2.2,5-5s-2.2-5-5-5h-41.2c-2.8,0-5,2.2-5,5S159.8,195.1,162.5,195.1z"/><path d="M354.5,225.6c0-2.8-2.2-5-5-5h-187c-2.8,0-5,2.2-5,5s2.2,5,5,5h187C352.2,230.6,354.5,228.3,354.5,225.6z"/><path d="M162.5,159.6h145.5c2.8,0,5-2.2,5-5s-2.2-5-5-5H162.5c-2.8,0-5,2.2-5,5S159.8,159.6,162.5,159.6z"/><path d="M354.5,109.1V93.6c0-8.3-6.7-15-15-15h-167c-8.3,0-15,6.7-15,15v15.5c0,8.3,6.7,15,15,15h167C347.8,124.1,354.5,117.3,354.5,109.1z"/><path d="M331.7,275.3c0-0.3-0.1-0.5-0.2-0.8c0-0.1,0-0.1-0.1-0.2c-0.1-0.3-0.2-0.5-0.3-0.8l-0.1-0.2c-0.2-0.3-0.3-0.5-0.5-0.7l-0.1-0.1c-0.2-0.2-0.4-0.4-0.6-0.6l-0.1-0.1c-0.2-0.1-0.3-0.3-0.5-0.4l-41.9-24.1c-8.7-5-19.7-3.5-26.7,3.5l-4.5,4.5l-4.5-4.5c-7.1-7.1-18.1-8.5-26.7-3.5l-41.2,23.7c-1.2,0.4-2.2,1.2-2.9,2.3c-1.3,2.4-0.5,5.5,1.9,6.8c24.7,24.5,48.7,36.4,73.3,36.4c24.9,0,49.1-12.2,74.1-37.2c0.1-0.1,0.3-0.3,0.4-0.4l0.1-0.1c0.2-0.2,0.3-0.4,0.4-0.7l0.1-0.1c0.1-0.2,0.2-0.5,0.3-0.8l0.1-0.2c0.1-0.3,0.1-0.5,0.2-0.8Z"/><path d="M452.1,225.7c-2.8-3.2-6.8-5.1-11.2-5.1h-56.3v-14.7c2-0.7,4-1.9,5.6-3.5l27-27c5.7-5.7,8.9-13.6,8.8-21.6c-0.1-7.9-3.2-15.3-8.8-20.7c-10.2-9.9-26-11-37.5-2.7c-11.5-8.3-27.3-7.2-37.5,2.7c-5.6,5.4-8.8,12.8-8.8,20.7c-0.1,8,3.1,15.9,8.8,21.6l27,27c1.6,1.6,3.6,2.8,5.6,3.5v104.5l-55.4,67.2l-55.3-33.8c-4.8-3-10.8-3-15.7,0l-55.3,33.8L71.8,230.6h55.7v51.8c0,2.8,2.2,5,5,5s5-2.2,5-5V58.1c0-2.8,2.2-5,5-5h227c2.8,0,5,2.2,5,5v53.1c0,2.8,2.2,5,5,5s5-2.2,5-5V58.1c0-8.3-6.7-15-15-15h-227c-8.3,0-15,6.7-15,15v162.5H71.2c-4.4,0-8.4,1.9-11.2,5l-0.1,0.1c-2.3,2.6-3.7,6.1-3.7,9.9v218.3c0,4.7,2.2,9,5.7,11.7l0.2,0.1c2.5,2,5.7,3.1,9.1,3.1h369.6c3.4,0,6.6-1.2,9.1-3.1l0.7-0.6c3.2-2.8,5.2-6.8,5.2-11.3V235.6C455.8,231.8,454.4,228.3,452.1,225.7z"/></svg>',
        rings2: '<svg width="22" height="22" fill="currentColor" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M354.079,186.547c-37.031,0-71.12,12.818-98.079,34.241c-26.959-21.424-61.048-34.241-98.079-34.241C70.842,186.547,0,257.389,0,344.467s70.842,157.921,157.921,157.921c37.031,0,71.12-12.818,98.079-34.241c26.959,21.424,61.048,34.241,98.079,34.241c87.078,0,157.921-70.843,157.921-157.921S441.158,186.547,354.079,186.547zM157.922,468.996c-68.667,0-124.531-55.864-124.531-124.529c0-68.665,55.864-124.528,124.53-124.528c27.719,0,53.349,9.108,74.064,24.482c-22.377,27.258-35.826,62.11-35.826,100.046c0,37.937,13.45,72.789,35.827,100.047C211.272,459.888,185.641,468.996,157.922,468.996zM229.55,344.467c0-28.883,9.886-55.5,26.45-76.648c16.563,21.148,26.45,47.764,26.45,76.648s-9.887,55.5-26.45,76.648C239.437,399.967,229.55,373.349,229.55,344.467zM354.079,468.996c-27.719,0-53.35-9.108-74.064-24.482c22.377-27.258,35.827-62.11,35.827-100.047c0-37.936-13.449-72.789-35.826-100.046c20.714-15.375,46.345-24.483,74.064-24.483c68.665,0,124.53,55.864,124.53,124.528C478.609,413.133,422.745,468.996,354.079,468.996z"/><path d="M292.897,9.612c-14.68,0-27.855,6.414-36.897,16.584c-9.042-10.171-22.217-16.584-36.897-16.584c-27.263,0-49.363,22.102-49.363,49.365c0,30.645,36.965,60.627,56.195,75.501C238.386,144.109,256,155.541,256,155.541s17.614-11.432,30.066-21.063c19.23-14.874,56.195-44.856,56.195-75.501C342.261,31.713,320.16,9.612,292.897,9.612z"/></svg>',
        banquet: '<svg width="22" height="22" fill="currentColor" viewBox="0 0 354.662 354.662" xmlns="http://www.w3.org/2000/svg"><path d="M349.805,45.295c-2.924-1.098-6.221-0.273-8.279,2.074c-1.133,1.289-27.742,32.117-29.613,77.371c-1.188,28.682-1.164,46.834,9.152,57.029c4.523,4.473,10.537,6.934,18.598,7.543v113.035c0,4.143,3.357,7.5,7.5,7.5c4.142,0,7.5-3.357,7.5-7.5V181.935V52.314C354.662,49.191,352.729,46.396,349.805,45.295z"/><path d="M180.502,58.058c-65.766,0-119.271,53.506-119.271,119.275c0,65.764,53.506,119.27,119.271,119.27c65.768,0,119.272-53.506,119.272-119.27C299.774,111.564,246.27,58.058,180.502,58.058zM180.502,281.603c-57.494,0-104.271-46.777-104.271-104.27c0-57.498,46.777-104.275,104.271-104.275c57.496,0,104.272,46.777,104.272,104.275C284.774,234.826,237.998,281.603,180.502,281.603z"/><path d="M180.502,92.883c-46.563,0-84.445,37.883-84.445,84.447s37.883,84.447,84.445,84.447s84.445-37.883,84.445-84.447S227.065,92.883,180.502,92.883zM180.502,246.777c-38.293,0-69.445-31.154-69.445-69.447s31.152-69.447,69.445-69.447s69.445,31.154,69.445,69.447S218.795,246.777,180.502,246.777z"/><path d="M52.111,46.679c-4.143,0-7.5,3.357-7.5,7.5v35.482h-7.307V54.179c0-4.143-3.357-7.5-7.5-7.5c-4.142,0-7.5,3.357-7.5,7.5v35.482H15V54.179c0-4.143-3.357-7.5-7.5-7.5c-4.142,0-7.5,3.357-7.5,7.5v42.982c0,26.16,9.182,46.871,22.305,52.615v150.705c0,4.143,3.358,7.5,7.5,7.5c4.143,0,7.5-3.357,7.5-7.5V149.777c13.125-5.744,22.307-26.455,22.307-52.615V54.179C59.611,50.037,56.254,46.679,52.111,46.679z"/></svg>',
        camera: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
        video: '<svg width="22" height="22" fill="currentColor" viewBox="0 0 233.978 233.978" xmlns="http://www.w3.org/2000/svg"><path d="M185.489,90.978v-28h-9.134c7.751-6.556,12.686-16.343,12.686-27.267C189.041,16.02,173.021,0,153.33,0c-14.637,0-27.24,8.855-32.748,21.487C115.073,8.855,102.471,0,87.833,0C68.142,0,52.123,16.02,52.123,35.711c0,10.923,4.935,20.711,12.686,27.267h-11.32v23.494l-27-4.623v61.912l27-4.623v22.84h42.467l-32.547,72h22.286l22.794-51.161v51.161h21v-55.585l25.461,55.585h22.286l-32.548-72h40.801v-26h22v-45H185.489z"/></svg>',
        rings: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="9" cy="14" r="5.5"/><circle cx="15" cy="14" r="5.5"/><path d="M9 4.5l1.5-2h3L15 4.5l-3 3z"/></svg>',
        home: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" viewBox="0 0 24 24"><path d="M3 21h18M5 21V10l7-6 7 6v11"/><path d="M9 21v-6h6v6"/></svg>',
        glass: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" viewBox="0 0 24 24"><path d="M7 3h10l-1 8a4 4 0 0 1-8 0zM12 15v6M8 21h8"/></svg>',
        heart: '<svg width="22" height="22" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>'
    };
    window.CARD_ICONS = ICONS;

    if (!data) return;
    var UD = window.USER_DATA = window.USER_DATA || {};

    function $(id) { return document.getElementById(id); }
    function setText(id, html) {
        var el = $(id); if (!el || html == null) return;
        var t = el.querySelector('.ladi-headline, .ladi-paragraph') || el;
        if (t.innerHTML !== html) t.innerHTML = html;
    }
    function pad(n) { return n < 10 ? '0' + n : '' + n; }

    /* ---- texts ---- */
    function applyTexts(texts) { Object.keys(texts || {}).forEach(function (id) { setText(id, texts[id]); }); }
    applyTexts(data.texts);

    /* ---- guest name & document.title ---- */
    var urlGuest = (qs.get('n') || '').trim();
    var gDefault = data.guestDefault || 'Quý Khách';
    var gName = urlGuest || gDefault;
    window.GUEST_NAME = gName;
    window.GUEST_NAME_DEFAULT = gDefault;
    window.GUEST_NAME_EXPLICIT = true;
    window.WB_NN_KHACH_CHINH = gDefault;

    function updateTitle() {
        var m = data.main || {};
        var tx = function (id) { var e = $(id); return e ? e.innerText.replace(/\s+/g, ' ').trim() : ''; };
        var g = (m.groom || tx('TXT_DAU_TEN1') || tx('TXT_CUA_TEN1') || 'Thành Đạt').trim();
        var b = (m.bride || tx('TXT_DAU_TEN2') || tx('TXT_CUA_TEN2') || 'Ngọc Hân').trim();
        document.title = 'Kính mời ' + gName + ' tới dự tiệc cưới của ' + g + ' & ' + b;
    }
    updateTitle();

    /* ---- photos, album, music, ceremonies, qrCount, sectionOrder, dressCode ---- */
    if (data.images) {
        UD.images = UD.images || {};
        Object.keys(data.images).forEach(function (k) { UD.images[k] = data.images[k]; });
    }
    if (Array.isArray(data.album)) {
        UD.albumsV2 = UD.albumsV2 || {};
        UD.albumsV2.ALBUM_SG = UD.albumsV2.ALBUM_SG || { layout: 'random', cols: 2, ratio: '2/3', gapH: 8, gapV: 8, paddingH: 0, paddingV: 0, borderRadius: 8, borderWidth: 0, borderColor: '#ffffff', shadow: 0, imageScale: 100 };
        UD.albumsV2.ALBUM_SG.images = data.album.slice();
        UD.images = UD.images || {};
        Object.keys(UD.images).forEach(function (k) { if (k.indexOf('ALBUM_SG_IMG_') === 0) delete UD.images[k]; });
        data.album.forEach(function (url, idx) {
            UD.images['ALBUM_SG_IMG_' + idx] = { url: url, offsetX: 0, offsetY: 0, scale: 1, borderRadius: 8, borderWidth: 0, borderColor: '#ffffff' };
        });
    }
    if (data.music && data.music.url) {
        var vol = data.music.volume != null ? Math.max(0, Math.min(1, +data.music.volume / 100)) : 1;
        UD.musicPlaylist = [{ url: data.music.url, name: data.music.name || '', startTime: +data.music.start || 0, endTime: data.music.end ? +data.music.end : null, volume: vol }];
    } else {
        UD.musicPlaylist = [];
    }
    if (Array.isArray(data.ceremonies)) UD.tmxNghiLe = data.ceremonies.map(String);
    if (data.qrCount) UD.tmxQrSo = +data.qrCount;
    if (Array.isArray(data.sectionOrder)) UD.sectionOrder = data.sectionOrder.slice();
    if (Array.isArray(data.dressCode)) {
        UD.dressCode = { colors: data.dressCode.map(function (c) { return { hex: c.hex, label: c.label }; }) };
    }

    /* ---- date: countdown, calendar, Google Calendar ---- */
    var ev = data.event || {};
    if (ev.date) {
        var p = ev.date.split('-').map(Number), tm = (ev.time || '18:00').split(':').map(Number);
        var Y = p[0], M = p[1], D = p[2];
        window.endTime = ev.date + ' ' + pad(tm[0]) + ':' + pad(tm[1] || 0) + ':00';
        UD.calendar = {
            dates: [{ year: Y, month: M, day: D }],
            multiple: false,
            colors: window.WB_CAL_COLOR_DEFAULTS
        };

        var tx = function (id) { var e = $(id); return e ? e.innerText.replace(/\s+/g, ' ').trim() : ''; };
        var startUtc = new Date(Date.UTC(Y, M - 1, D, tm[0] - 7, tm[1] || 0));
        var endUtc = new Date(startUtc.getTime() + 4 * 36e5);
        var isoStart = startUtc.toISOString().slice(0, 16);
        var isoEnd = endUtc.toISOString().slice(0, 16);
        var where = [[tx('TXT_MOI_NOI'), tx('TXT_MOI_NOI2')].filter(Boolean).join(' ').trim(), tx('TXT_MOI_DIACHI')].filter(Boolean).join(', ');
        var calTitle = 'Lễ cưới ' + (tx('TXT_DAU_TEN1') || tx('TXT_CHURE_TEN')) + ' & ' + (tx('TXT_DAU_TEN2') || tx('TXT_CODAU_TEN'));
        UD.addCalendar = {
            BTN_ADDCAL: { text: calTitle, details: 'Trân trọng kính mời', location: where, startDt: isoStart, endDt: isoEnd }
        };
        var a = $('BTN_ADDCAL');
        if (a) {
            var f = function (x) { return x.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); };
            a.href = 'https://calendar.google.com/calendar/u/0/r/eventedit?text=' + encodeURIComponent(calTitle) +
                '&dates=' + f(startUtc) + '/' + f(endUtc) + '&details=' + encodeURIComponent('Trân trọng kính mời') + '&location=' + encodeURIComponent(where);
        }
    }

    /* ---- 2 địa điểm, ngày giờ & khung giờ mời riêng (?ca=1, ?ca=2…) trên Thiệp Báo Hỷ ---- */
    var caParam = parseInt(qs.get('ca') || qs.get('gio') || qs.get('khung') || '0', 10) || 0;
    var activeSlot = (Array.isArray(data.inviteSlots) && caParam >= 1 && caParam <= data.inviteSlots.length) ? data.inviteSlots[caParam - 1] : null;
    var effectiveBen = (qs.get('ben') || (activeSlot && activeSlot.side) || '').toLowerCase();

    (function () {
        var IT = data.inviteTabs, oldBar = $('sgMoiTabs');
        if (oldBar) oldBar.parentNode.removeChild(oldBar);
        var hasTabs = !!(IT && IT.on && Array.isArray(IT.tabs) && IT.tabs.length);
        if (!hasTabs && !activeSlot) return;

        var THU_INV = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
        var escInv = function (s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\r?\n/g, '<br>'); };
        var htmlOf = function (id) { var el = $(id); var h = el ? (el.querySelector('.ladi-headline, .ladi-paragraph') || el) : null; return h ? h.innerHTML : ''; };
        var base = {
            gio: htmlOf('TXT_MOI_GIO'), thu: htmlOf('TXT_MOI_THU'), ngay: htmlOf('TXT_MOI_NGAY'),
            thang: htmlOf('TXT_MOI_THANG'), nam: htmlOf('TXT_MOI_NAM'), am: htmlOf('TXT_MOI_AMLICH'),
            kind: htmlOf('TXT_MOI_NOI'), name: htmlOf('TXT_MOI_NOI2'), note: htmlOf('TXT_MOI_BANG'), addr: htmlOf('TXT_MOI_DIACHI')
        };

        function applyInviteState(t, slot) {
            t = t || {}; slot = slot || {};
            var rTime = String(slot.time || '').trim() || String(t.time || '').trim();
            var rDate = String(slot.date || '').trim() || String(t.date || '').trim();
            var rLunar = String(slot.lunar || '').trim() || String(t.lunar || '').trim();
            var rKind = String(slot.kind || '').trim() || String(t.kind || '').trim();
            var rName = String(slot.name || '').trim() || String(t.name || '').trim();
            var rNote = String(slot.note || '').trim() || String(t.note || '').trim();
            var rAddr = String(slot.addr || '').trim() || String(t.addr || '').trim();

            if (rTime) {
                var hm = /^(\d{1,2}):(\d{2})$/.exec(rTime);
                setText('TXT_MOI_GIO', hm ? (pad(+hm[1]) + ' giờ ' + pad(+hm[2])) : escInv(rTime));
            } else if (base.gio) {
                setText('TXT_MOI_GIO', base.gio);
            }

            if (rDate && /^\d{4}-\d{2}-\d{2}$/.test(rDate)) {
                var dp = rDate.split('-').map(Number);
                var wd = new Date(dp[0], dp[1] - 1, dp[2]).getDay();
                setText('TXT_MOI_THU', THU_INV[wd]);
                setText('TXT_MOI_NGAY', String(dp[2]));
                setText('TXT_MOI_THANG', 'Tháng ' + dp[1]);
                setText('TXT_MOI_NAM', String(dp[0]));
                if (rLunar) setText('TXT_MOI_AMLICH', escInv(rLunar));
                else if (base.am) setText('TXT_MOI_AMLICH', base.am);
            } else {
                if (base.thu) setText('TXT_MOI_THU', base.thu);
                if (base.ngay) setText('TXT_MOI_NGAY', base.ngay);
                if (base.thang) setText('TXT_MOI_THANG', base.thang);
                if (base.nam) setText('TXT_MOI_NAM', base.nam);
                if (base.am) setText('TXT_MOI_AMLICH', base.am);
            }

            setText('TXT_MOI_NOI', (rKind || hasTabs) ? escInv(rKind) : base.kind);
            setText('TXT_MOI_NOI2', (rName || t.label || hasTabs) ? escInv(rName || t.label) : base.name);
            setText('TXT_MOI_BANG', (rNote || hasTabs) ? escInv(rNote) : base.note);
            setText('TXT_MOI_DIACHI', (rAddr || hasTabs) ? escInv(rAddr) : base.addr);
            if (window.sgVuaMotDong) window.sgVuaMotDong();

            var calA = $('BTN_ADDCAL'), calDate = (rDate && /^\d{4}-\d{2}-\d{2}$/.test(rDate)) ? rDate : (ev && ev.date);
            if (calA && calDate) {
                var p = calDate.split('-').map(Number), tm = ((ev && ev.time) || '18:00').split(':').map(Number);
                if (rTime) {
                    var mt = /(\d{1,2})\s*(?:giờ|:|h)\s*(\d{0,2})/i.exec(rTime);
                    if (mt) { tm = [+mt[1], +(mt[2] || 0)]; }
                }
                var sUtc = new Date(Date.UTC(p[0], p[1] - 1, p[2], tm[0] - 7, tm[1] || 0));
                var eUtc = new Date(sUtc.getTime() + 4 * 36e5);
                var vKind = rKind || (!hasTabs ? (toPlainHtml(base.kind)) : ''), vName = rName || t.label || (!hasTabs ? toPlainHtml(base.name) : ''), vAddr = rAddr || (!hasTabs ? toPlainHtml(base.addr) : '');
                var where = [[vKind, vName].filter(Boolean).join(' ').trim(), vAddr.replace(/\s+/g, ' ').trim()].filter(Boolean).join(', ');
                var calTit = (UD.addCalendar && UD.addCalendar.BTN_ADDCAL && UD.addCalendar.BTN_ADDCAL.text) || 'Lễ cưới';
                if (UD.addCalendar && UD.addCalendar.BTN_ADDCAL) {
                    UD.addCalendar.BTN_ADDCAL.location = where;
                    UD.addCalendar.BTN_ADDCAL.startDt = sUtc.toISOString().slice(0, 16);
                    UD.addCalendar.BTN_ADDCAL.endDt = eUtc.toISOString().slice(0, 16);
                }
                var fmt = function (x) { return x.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); };
                calA.href = 'https://calendar.google.com/calendar/u/0/r/eventedit?text=' + encodeURIComponent(calTit) +
                    '&dates=' + fmt(sUtc) + '/' + fmt(eUtc) + '&details=' + encodeURIComponent('Trân trọng kính mời') + '&location=' + encodeURIComponent(where);
            }
        }
        function toPlainHtml(h) { return String(h || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').trim(); }

        if (!hasTabs) {
            applyInviteState(null, activeSlot);
            return;
        }

        var anchor = $('TXT_MOI_VAOLUC') || $('TXT_MOI_TAI');
        if (!anchor || !anchor.parentNode) return;
        if (!document.getElementById('sg-moi-tabs-css')) {
            var mst = document.createElement('style');
            mst.id = 'sg-moi-tabs-css';
            mst.textContent =
                '.sg-moi-tabs{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin:18px auto 0;position:relative;z-index:3}' +
                '.sg-moi-tab{font-family:inherit;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:6px 16px;border-radius:4px;border:1.5px solid #2A2420;background:#FBF6EA;color:#2A2420;cursor:pointer;box-shadow:2px 2px 0 #2A2420;transition:transform .15s,background .2s,color .2s}' +
                '.sg-moi-tab:hover{transform:translateY(-1px)}' +
                '.sg-moi-tab.on{background:#B4513A;color:#FBF6EA;border-color:#2A2420}' +
                '.sg-moi-tabs + #TXT_MOI_VAOLUC{margin-top:12px}' +
                '.sg-moi-tabs + #TXT_MOI_TAI{margin-top:14px}';
            document.head.appendChild(mst);
        }
        var tabs = IT.tabs.map(function (t, i) {
            t = t || {};
            return {
                label: String(t.label || '').trim() || (i ? 'Nhà gái' : 'Nhà trai'),
                date: String(t.date || '').trim(),
                time: String(t.time || '').trim(),
                lunar: String(t.lunar || '').trim(),
                kind: String(t.kind || '').trim(),
                name: String(t.name || '').trim(),
                note: String(t.note || '').trim(),
                addr: String(t.addr || '').trim()
            };
        });
        var idx = parseInt(IT.def, 10) || 0;
        var find = function (word) { for (var k = 0; k < tabs.length; k++) if (tabs[k].label.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').indexOf(word) >= 0) return k; return -1; };
        if (effectiveBen === 'trai' || effectiveBen === '1') idx = find('trai') >= 0 ? find('trai') : 0;
        else if (effectiveBen === 'gai' || effectiveBen === '2') idx = find('gai') >= 0 ? find('gai') : 1;
        idx = Math.min(Math.max(idx, 0), tabs.length - 1);
        var slotTabIdx = (activeSlot && activeSlot.side) ? (activeSlot.side === 'gai' ? (find('gai') >= 0 ? find('gai') : 1) : (find('trai') >= 0 ? find('trai') : 0)) : idx;

        var bar = document.createElement('div'), btns = [];
        bar.id = 'sgMoiTabs'; bar.className = 'sg-moi-tabs'; bar.setAttribute('role', 'tablist');
        var pickInv = function (i, slotOverride) {
            applyInviteState(tabs[i], slotOverride || null);
            btns.forEach(function (b, k) { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
        };
        tabs.forEach(function (t, i) {
            var b = document.createElement('button');
            b.type = 'button'; b.className = 'sg-moi-tab'; b.setAttribute('role', 'tab');
            b.textContent = t.label;
            b.addEventListener('click', function () { pickInv(i, (activeSlot && i === slotTabIdx) ? activeSlot : null); });
            btns.push(b); bar.appendChild(b);
        });
        if (tabs.length > 1) anchor.parentNode.insertBefore(bar, anchor);
        pickInv(idx, activeSlot);
    })();

    /* ---- map ---- */
    if (data.map && data.map.query) {
        var fr = document.querySelector('#MAP_SG iframe');
        if (fr) fr.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(data.map.query) + '&t=&z=16&ie=UTF8&iwloc=&output=embed';
    }

    /* ---- 2 bản đồ: Nhà trai / Nhà gái ---- */
    (function () {
        var MT = data.mapTabs, old = $('sgBdTabs'), oldGo = $('sgBdDuong');
        if (old) old.parentNode.removeChild(old);
        if (oldGo) oldGo.parentNode.removeChild(oldGo);
        if (!MT || !MT.on || !Array.isArray(MT.tabs)) return;
        var URLRE = /https?:\/\/\S+/g;
        var pinOf = function (u) {
            u = String(u || ''); try { u = decodeURIComponent(u); } catch (e) { }
            var m = /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/.exec(u); if (m) return m[1] + ',' + m[2];
            m = /(\d+)°\s*(\d+)['′]\s*([\d.]+)["″]?\s*([NS])[\s,+]+(\d+)°\s*(\d+)['′]\s*([\d.]+)["″]?\s*([EW])/i.exec(u);
            if (m) { var f = function (a, b, c, h) { var v = +a + b / 60 + c / 3600; return (/[SW]/i.test(h) ? -v : v).toFixed(6); }; return f(m[1], m[2], m[3], m[4]) + ',' + f(m[5], m[6], m[7], m[8]); }
            m = /^\s*(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)\s*$/.exec(u); if (m) return m[1] + ',' + m[2];
            m = /[?&](?:q|query|ll|destination|daddr)=([^&#]+)/.exec(u); if (m && !/^https?:/.test(m[1])) return m[1].replace(/\+/g, ' ');
            m = /\/place\/([^\/@?]+)/.exec(u); if (m) return m[1].replace(/\+/g, ' ');
            m = /@(-?\d+\.\d+),(-?\d+\.\d+)/.exec(u); if (m) return m[1] + ',' + m[2];
            return '';
        };
        var tabs = MT.tabs.map(function (t) {
            t = t || {};
            var addr = String(t.addr || '').replace(URLRE, '').trim(), oneLine = addr.replace(/\s+/g, ' ').trim();
            var link = String(t.link || '').trim() || ((String(t.addr || '').match(URLRE) || [])[0] || '');
            return { label: t.label, addr: addr, link: /^https?:/.test(link) ? link : '', query: String(t.pin || '').trim() || pinOf(link) || oneLine };
        }).filter(function (t) { return PREVIEW || t.query; });
        var frame = document.querySelector('#MAP_SG iframe'), khung = document.querySelector('#SECTION_BANDO .sg-buu-dien'), diachi = $('TXT_BD_DIACHI');
        if (!tabs.length || !frame || !khung) return;
        if (!document.getElementById('sg-bd-tabs-css')) {
            var st = document.createElement('style');
            st.id = 'sg-bd-tabs-css';
            st.textContent =
                '.sg-bd-tabs{display:flex;justify-content:center;flex-wrap:wrap;gap:10px;margin:0 auto 22px;position:relative;z-index:3}' +
                '.sg-bd-tab{font-family:inherit;font-size:14px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;padding:8px 20px;border-radius:4px;border:1.5px solid #2A2420;background:#FBF6EA;color:#2A2420;cursor:pointer;box-shadow:2px 2px 0 #2A2420;transition:transform .15s,background .2s,color .2s}' +
                '.sg-bd-tab:hover{transform:translateY(-1px)}' +
                '.sg-bd-tab.on{background:#B4513A;color:#FBF6EA;border-color:#2A2420}' +
                '.sg-bd-duong{display:table;margin:16px auto 0;padding:10px 18px;border-radius:3px;background:#2F5A87;color:#F6EBD0;text-decoration:none;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;box-shadow:0 0 0 2px #F3EBDA,0 0 0 4px #B4513A,0 8px 16px rgba(42,36,32,.25);position:relative;z-index:3}' +
                '.sg-bd-duong svg{width:15px;height:15px;vertical-align:-3px;margin-right:6px}' +
                '@media (min-width:900px){' +
                'html:not(.wb-mob-edit) .sg-bd:has(> .sg-bd-tabs, > .sg-bd-duong):not(:has(.wb-map-muc)){grid-template-rows:1fr auto auto auto auto 1fr}' +
                'html:not(.wb-mob-edit) .sg-bd:not(:has(.wb-map-muc)) > .sg-bd-tabs{grid-column:1;grid-row:2;justify-content:flex-start;margin:0 0 22px}' +
                'html:not(.wb-mob-edit) .sg-bd:has(> .sg-bd-tabs, > .sg-bd-duong):not(:has(.wb-map-muc)) > .sg-dau-muc{grid-column:1;grid-row:3;margin-bottom:12px}' +
                'html:not(.wb-mob-edit) .sg-bd:has(> .sg-bd-tabs, > .sg-bd-duong):not(:has(.wb-map-muc)) > .dia-chi-bd{grid-column:1;grid-row:4;margin-top:0}' +
                'html:not(.wb-mob-edit) .sg-bd:not(:has(.wb-map-muc)) > .sg-bd-duong{grid-column:1;grid-row:5;justify-self:start;margin:22px 0 0}' +
                'html:not(.wb-mob-edit) .sg-bd:has(> .sg-bd-tabs, > .sg-bd-duong):not(:has(.wb-map-muc)) > .sg-bd-them{grid-row:7}' +
                '}';
            document.head.appendChild(st);
        }
        var esc = function (s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\r?\n/g, '<br>'); };
        var bar = document.createElement('div'), btns = [];
        bar.id = 'sgBdTabs'; bar.className = 'sg-bd-tabs'; bar.setAttribute('role', 'tablist');
        var go = document.createElement('a');
        go.id = 'sgBdDuong'; go.className = 'sg-bd-duong'; go.target = '_blank'; go.rel = 'noopener';
        go.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg><span>Chỉ đường</span>';
        if (diachi && diachi.parentNode) diachi.parentNode.insertBefore(go, diachi.nextSibling);
        var pick = function (i) {
            var t = tabs[i];
            if (t.query) frame.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(t.query) + '&t=&z=16&ie=UTF8&iwloc=&output=embed';
            setText('TXT_BD_DIACHI', t.query ? esc(t.addr || t.label || '') : '(Chưa điền địa chỉ ' + esc(t.label || '') + ')');
            go.href = t.link || ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(t.query));
            go.style.display = t.query ? '' : 'none';
            btns.forEach(function (b, k) { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
        };
        tabs.forEach(function (t, i) {
            var b = document.createElement('button');
            b.type = 'button'; b.className = 'sg-bd-tab'; b.setAttribute('role', 'tab');
            b.textContent = String(t.label || '').trim() || ('Địa điểm ' + (i + 1));
            b.addEventListener('click', function () { pick(i); });
            btns.push(b); bar.appendChild(b);
        });
        if (tabs.length > 1) khung.parentNode.insertBefore(bar, khung);
        var ben = effectiveBen || (qs.get('ben') || '').toLowerCase(), idx = parseInt(MT.def, 10) || 0;
        var find = function (word) { for (var k = 0; k < tabs.length; k++) if (String(tabs[k].label || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').indexOf(word) >= 0) return k; return -1; };
        if (ben === 'trai' || ben === '1') idx = find('trai') >= 0 ? find('trai') : 0;
        else if (ben === 'gai' || ben === '2') idx = find('gai') >= 0 ? find('gai') : 1;
        pick(Math.min(Math.max(idx, 0), tabs.length - 1));
    })();

    /* ---- timeline ---- */
    if (Array.isArray(data.timeline)) {
        var tl = document.querySelector('#TL_SG .wb-tl');
        var escTl = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
        if (tl) tl.innerHTML = data.timeline.map(function (it, i, arr) {
            var ic = ICONS[it.icon] || ICONS.heart;
            return '<div class="wb-tl-row" style="animation-delay:' + (i * .15).toFixed(2) + 's"><div class="wb-tl-time">' + escTl(it.time) + '</div>' +
                '<div class="wb-tl-col"><div class="wb-tl-dot" style="width:46px;height:46px;background:#B4513A;border-color:#B4513A;color:#FBF6EA">' + ic + '</div>' +
                (i < arr.length - 1 ? '<div class="wb-tl-line" style="background:#B4513A"></div>' : '') + '</div><div class="wb-tl-lbl">' + escTl(it.label) + '</div></div>';
        }).join('');
    }

    /* ---- hidden sections & divider sync (supports ?qr=0 / ?noqr=1 / ?mung=0) ---- */
    var qrParam = (qs.get('qr') || qs.get('mung') || '').toLowerCase();
    var hideQrByUrl = qs.get('noqr') === '1' || qrParam === '0' || qrParam === 'false' || qrParam === 'off' || qrParam === 'no';
    var hidden = (data.hiddenSections || []).slice();
    if (hideQrByUrl && hidden.indexOf('SECTION_QR') < 0) hidden.push('SECTION_QR');
    if (qrParam === '1' || qrParam === 'true' || qrParam === 'on') {
        hidden = hidden.filter(function (id) { return id !== 'SECTION_QR'; });
    }
    hidden.forEach(function (id) {
        var s = $(id); if (s) s.classList.add('tmx-an');
    });
    function syncDividers() {
        var k = $('sgThiep'); if (!k) return;
        var kids = Array.prototype.slice.call(k.children);
        kids.forEach(function (el) {
            if (!el.classList.contains('sg-vach')) return;
            var next = el.nextElementSibling;
            while (next && next.classList.contains('sg-vach')) next = next.nextElementSibling;
            el.classList.toggle('tmx-an', !next || next.classList.contains('tmx-an'));
        });
    }
    document.addEventListener('DOMContentLoaded', function () { setTimeout(syncDividers, 0); });

    /* ---- live image helper (for editor preview sliders) ---- */
    var natural = {};
    function applyImageLive(id, imgData) {
        var el = $(id); if (!el || !imgData || !imgData.url) return;
        UD.images = UD.images || {}; UD.images[id] = imgData;
        var bg = el.querySelector('.ladi-image > .ladi-image-background') || el.querySelector('.ladi-image-background');
        if (!bg) return;
        var pos = (window.innerWidth >= 768 && imgData.desktop) ? imgData.desktop : imgData;
        var sc = pos.scale == null ? 1 : pos.scale;
        bg.style.backgroundImage = "url('" + imgData.url + "')";
        bg.style.backgroundPosition = 'calc(50% + ' + (pos.offsetX || 0) + 'px) calc(50% + ' + (pos.offsetY || 0) + 'px)';
        bg.style.backgroundRepeat = 'no-repeat';
        var n = natural[imgData.url], cw = bg.offsetWidth, ch = bg.offsetHeight;
        if (n && cw && ch) {
            var k = Math.max(cw / n.w, ch / n.h);
            bg.style.backgroundSize = (n.w * k * sc) + 'px ' + (n.h * k * sc) + 'px';
        } else {
            bg.style.backgroundSize = (sc * 100) + '%';
            if (!n) {
                var im = new Image();
                im.onload = function () { natural[imgData.url] = { w: im.naturalWidth || 1, h: im.naturalHeight || 1 }; applyImageLive(id, imgData); };
                im.src = imgData.url;
            }
        }
    }
    window.__cardApplyImage = applyImageLive;

    /* ================= editor preview mode ================= */
    if (!PREVIEW) return;
    document.documentElement.classList.add('card-preview');
    UD.musicPlaylist = [];
    UD.autoScrollEnabled = false;

    if (!document.getElementById('card-preview-css')) {
        var pst = document.createElement('style');
        pst.id = 'card-preview-css';
        pst.textContent =
            'html.card-preview .ClientEditText, html.card-preview .ClientEditImage{cursor:pointer}' +
            'html.card-preview .ClientEditText:hover, html.card-preview .ClientEditImage:hover{outline:1px dashed rgba(180,81,58,.65);outline-offset:3px}' +
            '@keyframes cardFlash{0%,100%{outline-color:rgba(180,81,58,0)}30%{outline-color:rgba(180,81,58,1)}}' +
            'html.card-preview .card-flash{outline:2px solid #B4513A;outline-offset:4px;animation:cardFlash 1.6s ease both}' +
            '.tmx-an{display:none!important}';
        document.head.appendChild(pst);
    }

    function tell(msg) { try { parent.postMessage(Object.assign({ source: 'card-preview' }, msg), '*'); } catch (e) { } }

    var showCover = qs.get('cover') === '1';
    window.addEventListener('load', function () {
        if (showCover) return;
        var btn = $('sgNutMo'); if (btn) btn.click();
        var y = +sessionStorage.getItem('weddingA11.previewScroll') || 0;
        setTimeout(function () { window.scrollTo(0, y); }, 1500);
    });
    window.addEventListener('scroll', function () { sessionStorage.setItem('weddingA11.previewScroll', String(window.scrollY)); }, { passive: true });

    document.addEventListener('click', function (e) {
        var el = e.target.closest('.ClientEditText, .ClientEditImage, .sg-phan');
        if (!el || e.target.closest('.sg-moi-tabs, .sg-bd-tabs, .sg-bd-duong, .wb-rsvp-form, .wb-msg-form, #wb-sig-root, #sgHop, .wb-cf-nut')) return;
        tell({ type: 'select', id: el.id, section: (el.closest('.sg-phan') || {}).id });
    }, true);

    window.addEventListener('message', function (e) {
        var m = e.data || {};
        if (m.source !== 'card-editor') return;
        if (m.type === 'texts') {
            applyTexts(m.texts);
            updateTitle();
            if (window.tmxDongBoChu) window.tmxDongBoChu();
            if (window.sgVuaMotDong) window.sgVuaMotDong();
        }
        if (m.type === 'image' && window.__cardApplyImage) window.__cardApplyImage(m.id, m.data);
        if (m.type === 'scrollTo') {
            var t = $(m.id); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        if (m.type === 'flash') {
            var f = $(m.id); if (!f) return;
            f.classList.remove('card-flash'); void f.offsetWidth; f.classList.add('card-flash');
        }
    });
    tell({ type: 'ready' });
})();
