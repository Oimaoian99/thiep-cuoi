/*
 * Applies js/card-data.js (written by editor.html) to the page.
 * Runs at the end of <body>, before the template scripts, so every effect sees the final content.
 * With ?preview=1 (the editor's live preview) the unsaved draft from the editor is used instead,
 * and the page talks to the editor: live text/photo updates and click-to-select.
 */
(function () {
    'use strict';
    var qs = new URLSearchParams(location.search);
    var PREVIEW = qs.get('preview') === '1';
    var DRAFT_KEY = 'weddingA1.editorDraft';

    var data = window.CARD_DATA || null;
    if (PREVIEW) {
        try { var d = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null'); if (d) data = d; } catch (e) { }
    }
    window.CARD_ICONS = {"letter": "<svg fill=\"currentColor\" height=\"22\" viewbox=\"0 0 512 512\" width=\"22\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M322,185.1h-88.3c-2.8,0-5,2.2-5,5s2.2,5,5,5H322c2.8,0,5-2.2,5-5S324.7,185.1,322,185.1z\"></path><path d=\"M162.5,195.1h41.2c2.8,0,5-2.2,5-5s-2.2-5-5-5h-41.2c-2.8,0-5,2.2-5,5S159.8,195.1,162.5,195.1z\"></path><path d=\"M354.5,225.6c0-2.8-2.2-5-5-5h-187c-2.8,0-5,2.2-5,5s2.2,5,5,5h187C352.2,230.6,354.5,228.3,354.5,225.6z\"></path><path d=\"M162.5,159.6h145.5c2.8,0,5-2.2,5-5s-2.2-5-5-5H162.5c-2.8,0-5,2.2-5,5S159.8,159.6,162.5,159.6z\"></path><path d=\"M354.5,109.1V93.6c0-8.3-6.7-15-15-15h-167c-8.3,0-15,6.7-15,15v15.5c0,8.3,6.7,15,15,15h167C347.8,124.1,354.5,117.3,354.5,109.1z\"></path><path d=\"M331.7,275.3c0-0.3-0.1-0.5-0.2-0.8c0-0.1,0-0.1-0.1-0.2c-0.1-0.3-0.2-0.5-0.3-0.8c0,0,0,0,0-0.1l-0.1-0.1c-0.2-0.3-0.3-0.5-0.5-0.7l-0.1-0.1c-0.2-0.2-0.4-0.4-0.6-0.6l-0.1-0.1c-0.2-0.1-0.3-0.3-0.5-0.4l-41.9-24.1c-8.7-5-19.7-3.5-26.7,3.5l-4.5,4.5l-4.5-4.5c-7.1-7.1-18.1-8.5-26.7-3.5l-41.2,23.7c-1.2,0.4-2.2,1.2-2.9,2.3c-1.3,2.4-0.5,5.5,1.9,6.8c24.7,24.5,48.7,36.4,73.3,36.4c24.9,0,49.1-12.2,74.1-37.2c0.1-0.1,0.3-0.3,0.4-0.4l0.1-0.1c0.2-0.2,0.3-0.4,0.4-0.7l0.1-0.1c0.1-0.2,0.2-0.5,0.3-0.8c0-0.1,0-0.1,0-0.2c0.1-0.3,0.1-0.5,0.2-0.8C331.7,275.5,331.7,275.4,331.7,275.3z M209.6,290c4.5,0.4,8.8,0,13.1-1.2l13.4,5.4c6.3,2.5,13.1,3.8,19.9,3.8c6.8,0,13.6-1.3,19.9-3.8l13.4-5.4c3.2,0.9,6.5,1.3,9.8,1.3c1.2,0,2.4-0.1,3.6-0.2C271.3,312.3,241,312.3,209.6,290z M238.4,284.4c11.6-2.3,23.6-2.3,35.2,0l-1.4,0.6c-10.3,4.1-22.1,4.1-32.4,0L238.4,284.4z M289.5,278.4c-21.6-7.7-45.4-7.7-66.9,0c-8.3,3-15.8,2.3-26.7-2.6l34-19.6c4.8-2.7,10.8-1.9,14.7,1.9l8,8c2,2,5.1,2,7.1,0l8-8c3.9-3.9,9.9-4.7,14.7-1.9l33.9,19.5C305.4,280.7,297.8,281.4,289.5,278.4z\"></path><path d=\"M452.1,225.7c-2.8-3.2-6.8-5.1-11.2-5.1h-56.3v-14.7c2-0.7,4-1.9,5.6-3.5l27-27c5.7-5.7,8.9-13.6,8.8-21.6c-0.1-7.9-3.2-15.3-8.8-20.7c-10.2-9.9-26-11-37.5-2.7c-11.5-8.3-27.3-7.2-37.5,2.7c-5.6,5.4-8.8,12.8-8.8,20.7c-0.1,8,3.1,15.9,8.8,21.6l27,27c1.6,1.6,3.6,2.8,5.6,3.5v104.5l-55.4,67.2l-55.3-33.8c-4.8-3-10.8-3-15.7,0l-55.3,33.8L71.8,230.6h55.7v51.8c0,2.8,2.2,5,5,5s5-2.2,5-5V58.1c0-2.8,2.2-5,5-5h227c2.8,0,5,2.2,5,5v53.1c0,2.8,2.2,5,5,5s5-2.2,5-5V58.1c0-8.3-6.7-15-15-15h-227c-8.3,0-15,6.7-15,15v162.5H71.2c-4.4,0-8.4,1.9-11.2,5l-0.1,0.1c-2.3,2.6-3.7,6.1-3.7,9.9v218.3c0,4.7,2.2,9,5.7,11.7l0.2,0.1c2.5,2,5.7,3.1,9.1,3.1h369.6c3.4,0,6.6-1.2,9.1-3.1l0.3-0.3l0.2-0.1l0.2-0.2c3.2-2.8,5.2-6.8,5.2-11.3V235.6C455.8,231.8,454.4,228.3,452.1,225.7z M384.5,230.6h55.7l-55.7,67.6V230.6z M66.2,399h50.3c2.8,0,5-2.2,5-5s-2.2-5-5-5H66.2v-25.5h38c2.8,0,5-2.2,5-5c0-2.8-2.2-5-5-5h-38v-25.5h25.7c2.8,0,5-2.2,5-5s-2.2-5-5-5H66.2v-78.6l118.1,143.3l-118,72.2c-0.1-0.3-0.1-0.7-0.1-1V399z M445.8,453.9c0,0.3,0,0.7-0.1,1l-118-72.2l118.1-143.3V453.9z\"></path></svg>", "rings2": "<svg fill=\"currentColor\" height=\"22\" viewbox=\"0 0 512 512\" width=\"22\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M354.079,186.547c-37.031,0-71.12,12.818-98.079,34.241c-26.959-21.424-61.048-34.241-98.079-34.241C70.842,186.547,0,257.389,0,344.467s70.842,157.921,157.921,157.921c37.031,0,71.12-12.818,98.079-34.241c26.959,21.424,61.048,34.241,98.079,34.241c87.078,0,157.921-70.843,157.921-157.921S441.158,186.547,354.079,186.547zM157.922,468.996c-68.667,0-124.531-55.864-124.531-124.529c0-68.665,55.864-124.528,124.53-124.528c27.719,0,53.349,9.108,74.064,24.482c-22.377,27.258-35.826,62.11-35.826,100.046c0,37.937,13.45,72.789,35.827,100.047C211.272,459.888,185.641,468.996,157.922,468.996zM229.55,344.467c0-28.883,9.886-55.5,26.45-76.648c16.563,21.148,26.45,47.764,26.45,76.648s-9.887,55.5-26.45,76.648C239.437,399.967,229.55,373.349,229.55,344.467zM354.079,468.996c-27.719,0-53.35-9.108-74.064-24.482c22.377-27.258,35.827-62.11,35.827-100.047c0-37.936-13.449-72.789-35.826-100.046c20.714-15.375,46.345-24.483,74.064-24.483c68.665,0,124.53,55.864,124.53,124.528C478.609,413.133,422.745,468.996,354.079,468.996z\"></path></g><g><path d=\"M292.897,9.612c-14.68,0-27.855,6.414-36.897,16.584c-9.042-10.171-22.217-16.584-36.897-16.584c-27.263,0-49.363,22.102-49.363,49.365c0,30.645,36.965,60.627,56.195,75.501C238.386,144.109,256,155.541,256,155.541s17.614-11.432,30.066-21.063c19.23-14.874,56.195-44.856,56.195-75.501C342.261,31.713,320.16,9.612,292.897,9.612z\"></path></g></svg>", "banquet": "<svg fill=\"currentColor\" height=\"22\" viewbox=\"0 0 354.662 354.662\" width=\"22\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M349.805,45.295c-2.924-1.098-6.221-0.273-8.279,2.074c-1.133,1.289-27.742,32.117-29.613,77.371c-1.188,28.682-1.164,46.834,9.152,57.029c4.523,4.473,10.537,6.934,18.598,7.543v113.035c0,4.143,3.357,7.5,7.5,7.5c4.142,0,7.5-3.357,7.5-7.5V181.935V52.314C354.662,49.191,352.729,46.396,349.805,45.295zM339.662,174.246c-3.695-0.424-6.355-1.467-8.055-3.145c-5.875-5.809-5.635-23.377-4.709-45.742c0.791-19.137,6.758-35.553,12.764-47.471V174.246z\"></path><path d=\"M180.502,58.058c-65.766,0-119.271,53.506-119.271,119.275c0,65.764,53.506,119.27,119.271,119.27c65.768,0,119.272-53.506,119.272-119.27C299.774,111.564,246.27,58.058,180.502,58.058zM180.502,281.603c-57.494,0-104.271-46.777-104.271-104.27c0-57.498,46.777-104.275,104.271-104.275c57.496,0,104.272,46.777,104.272,104.275C284.774,234.826,237.998,281.603,180.502,281.603z\"></path><path d=\"M180.502,92.883c-46.563,0-84.445,37.883-84.445,84.447s37.883,84.447,84.445,84.447s84.445-37.883,84.445-84.447S227.065,92.883,180.502,92.883zM180.502,246.777c-38.293,0-69.445-31.154-69.445-69.447s31.152-69.447,69.445-69.447s69.445,31.154,69.445,69.447S218.795,246.777,180.502,246.777z\"></path><path d=\"M52.111,46.679c-4.143,0-7.5,3.357-7.5,7.5v35.482h-7.307V54.179c0-4.143-3.357-7.5-7.5-7.5c-4.142,0-7.5,3.357-7.5,7.5v35.482H15V54.179c0-4.143-3.357-7.5-7.5-7.5c-4.142,0-7.5,3.357-7.5,7.5v42.982c0,26.16,9.182,46.871,22.305,52.615v150.705c0,4.143,3.358,7.5,7.5,7.5c4.143,0,7.5-3.357,7.5-7.5V149.777c13.125-5.744,22.307-26.455,22.307-52.615V54.179C59.611,50.037,56.254,46.679,52.111,46.679zM29.805,136.375c-5.244,0-12.877-12.381-14.496-31.713h28.992C42.682,123.994,35.049,136.375,29.805,136.375z\"></path></svg>", "video": "<svg fill=\"currentColor\" height=\"22\" viewbox=\"0 0 233.978 233.978\" width=\"22\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M185.489,90.978v-28h-9.134c7.751-6.556,12.686-16.343,12.686-27.267C189.041,16.02,173.021,0,153.33,0c-14.637,0-27.24,8.855-32.748,21.487C115.073,8.855,102.471,0,87.833,0C68.142,0,52.123,16.02,52.123,35.711c0,10.923,4.935,20.711,12.686,27.267h-11.32v23.494l-27-4.623v61.912l27-4.623v22.84h42.467l-32.547,72h22.286l22.794-51.161v51.161h21v-55.585l25.461,55.585h22.286l-32.548-72h40.801v-26h22v-45H185.489zM120.581,49.935c2.209,5.065,5.558,9.52,9.723,13.042h-19.445C115.024,59.455,118.373,55,120.581,49.935zM156.037,120.263c-5.73,9.733-35.742,29.223-35.742,29.223s-30.124-19.574-35.816-29.223c-2.85-4.831-4.871-10.163-4.536-17.169c0.594-12.404,9.673-22.648,20.792-22.648c11.431,0,19.524,9.104,19.524,9.104s8.583-9.104,19.523-9.104c11.119,0,20.197,10.244,20.792,22.648C160.909,110.101,158.893,115.411,156.037,120.263z\"></path></svg>", "rings": "<svg fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.8\" viewbox=\"0 0 24 24\"><circle cx=\"9\" cy=\"14\" r=\"5.5\"></circle><circle cx=\"15\" cy=\"14\" r=\"5.5\"></circle><path d=\"M9 4.5l1.5-2h3L15 4.5l-3 3z\"></path></svg>", "home": "<svg fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.8\" viewbox=\"0 0 24 24\"><path d=\"M3 21h18M5 21V10l7-6 7 6v11\"></path><path d=\"M9 21v-6h6v6\"></path></svg>", "glass": "<svg fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.8\" viewbox=\"0 0 24 24\"><path d=\"M7 3h10l-1 8a4 4 0 0 1-8 0zM12 15v6M8 21h8\"></path></svg>", "heart": "<svg fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.8\" viewbox=\"0 0 24 24\"><path d=\"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z\"></path></svg>"};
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
    if (data.guestDefault) window.GUEST_NAME = data.guestDefault;

    /* ---- photos, album, music (read later by page.js / coverflow.js / template-core.js) ---- */
    if (data.images) { UD.images = UD.images || {}; Object.keys(data.images).forEach(function (k) { UD.images[k] = data.images[k]; }); }
    if (Array.isArray(data.album)) {
        UD.albumsV2 = UD.albumsV2 || {}; UD.albumsV2.ALBUM_SR = UD.albumsV2.ALBUM_SR || { layout: 'coverflow', ratio: '2/3', borderRadius: 8 };
        UD.albumsV2.ALBUM_SR.images = data.album.slice();
    }
    if (data.music && data.music.url) UD.musicPlaylist = [{ url: data.music.url, name: data.music.name || '', startTime: +data.music.start || 0, endTime: data.music.end ? +data.music.end : null }];
    if (Array.isArray(data.ceremonies)) UD.tmxNghiLe = data.ceremonies.map(String);
    if (data.qrCount) UD.tmxQrSo = +data.qrCount;
    if (Array.isArray(data.sectionOrder)) UD.sectionOrder = data.sectionOrder.slice();

    /* ---- date: countdown, calendar, "add to calendar" ---- */
    var ev = data.event || {};
    if (ev.date) {
        var p = ev.date.split('-').map(Number), tm = (ev.time || '18:00').split(':').map(Number);
        var Y = p[0], M = p[1], D = p[2];
        window.WB_COUNTDOWN = window.WB_COUNTDOWN || {};
        window.WB_COUNTDOWN.endTime = ev.date + 'T' + pad(tm[0]) + ':' + pad(tm[1] || 0) + ':00+07:00';

        var body = $('calendar-body');
        if (body) {
            var first = (new Date(Y, M - 1, 1).getDay() + 6) % 7;          // Monday-first grid
            var days = new Date(Y, M, 0).getDate(), prev = new Date(Y, M - 1, 0).getDate();
            var cells = [];
            for (var i = first; i > 0; i--) cells.push('<div class="calendar-day empty">' + (prev - i + 1) + '</div>');
            for (var k = 1; k <= days; k++) cells.push('<div class="calendar-day' + (k === D ? ' selected' : '') + '">' + k + '</div>');
            for (var n = 1; cells.length % 7; n++) cells.push('<div class="calendar-day empty">' + n + '</div>');
            body.innerHTML = cells.join('');
        }
        var a = $('BTN_ADDCAL');
        if (a) {
            var start = new Date(Date.UTC(Y, M - 1, D, tm[0] - 7, tm[1] || 0)), end = new Date(start.getTime() + 4 * 36e5);
            var f = function (x) { return x.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); };
            var tx = function (id) { var e = $(id); return e ? e.innerText.replace(/\s+/g, ' ').trim() : ''; };
            var where = [tx('TXT_MOI_NOI'), tx('TXT_MOI_NOI2')].join(' ').trim() + ', ' + tx('TXT_MOI_DIACHI');
            a.href = 'https://calendar.google.com/calendar/u/0/r/eventedit?text=' + encodeURIComponent('Lễ cưới ' + tx('TXT_CHURE_TEN') + ' & ' + tx('TXT_CODAU_TEN')) +
                '&dates=' + f(start) + '/' + f(end) + '&details=' + encodeURIComponent('Trân trọng kính mời') + '&location=' + encodeURIComponent(where);
        }
    }

    /* ---- map ---- */
    if (data.map && data.map.query) {
        var fr = document.querySelector('#MAP_SR iframe');
        if (fr) fr.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(data.map.query) + '&t=&z=16&ie=UTF8&iwloc=&output=embed';
    }

    /* ---- 2 bản đồ để khách chọn: Nhà trai / Nhà gái (data.mapTabs) ---- */
    (function () {
        var MT = data.mapTabs, old = $('srBdTabs'), oldGo = $('srBdDuong');
        if (old) old.parentNode.removeChild(old);
        if (oldGo) oldGo.parentNode.removeChild(oldGo);
        if (!MT || !MT.on || !Array.isArray(MT.tabs)) return;
        var URLRE = /https?:\/\/\S+/g;
        // vị trí từ link dài Google Maps hoặc toạ độ dán thẳng (21.30, 105.52 / 21°18'06.4"N 105°31'26.2"E)
        var pinOf = function (u) {
            u = String(u || ''); try { u = decodeURIComponent(u); } catch (e) { }
            var m = /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/.exec(u); if (m) return m[1] + ',' + m[2];
            m = /(\d+)°\s*(\d+)['′]\s*([\d.]+)["″]?\s*([NS])[\s,+]+(\d+)°\s*(\d+)['′]\s*([\d.]+)["″]?\s*([EW])/i.exec(u);
            if (m) { var f = function (a, b, c, h) { var v = +a + b / 60 + c / 3600; return (/[SW]/i.test(h) ? -v : v).toFixed(6); }; return f(m[1], m[2], m[3], m[4]) + ',' + f(m[5], m[6], m[7], m[8]); }
            m = /^\s*(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)\s*$/.exec(u); if (m) return m[1] + ',' + m[2];
            m = /@(-?\d+\.\d+),(-?\d+\.\d+)/.exec(u); if (m) return m[1] + ',' + m[2];
            return '';
        };
        var tabs = MT.tabs.map(function (t) {
            t = t || {};
            var addr = String(t.addr || '').replace(URLRE, '').trim(), oneLine = addr.replace(/\s+/g, ' ').trim();
            var link = String(t.link || '').trim() || ((String(t.addr || '').match(URLRE) || [])[0] || '');
            return { label: t.label, addr: addr, link: /^https?:/.test(link) ? link : '', query: String(t.pin || '').trim() || pinOf(link) || oneLine };
        }).filter(function (t) { return PREVIEW || t.query; });   // xem trước: luôn hiện đủ nút để dễ sửa
        var frame = document.querySelector('#MAP_SR iframe'), khung = $('srKhungBd'), diachi = $('TXT_BD_DIACHI');
        if (!tabs.length || !frame || !khung) return;
        var esc = function (s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\r?\n/g, '<br>'); };
        var bar = document.createElement('div'), btns = [];
        bar.id = 'srBdTabs'; bar.className = 'sr-bd-tabs'; bar.setAttribute('role', 'tablist');
        var go = document.createElement('a');
        go.id = 'srBdDuong'; go.className = 'sr-bd-duong'; go.target = '_blank'; go.rel = 'noopener';
        go.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg><span>Chỉ đường</span>';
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
            b.type = 'button'; b.className = 'sr-bd-tab'; b.setAttribute('role', 'tab');
            b.textContent = String(t.label || '').trim() || ('Địa điểm ' + (i + 1));
            b.addEventListener('click', function () { pick(i); });
            btns.push(b); bar.appendChild(b);
        });
        if (tabs.length > 1) khung.parentNode.insertBefore(bar, khung);
        // ?ben=trai / ?ben=gai (hoặc 1 / 2) mở sẵn bản đồ bên đó
        var ben = (qs.get('ben') || '').toLowerCase(), idx = parseInt(MT.def, 10) || 0;
        var find = function (word) { for (var k = 0; k < tabs.length; k++) if (String(tabs[k].label || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').indexOf(word) >= 0) return k; return -1; };
        if (ben === 'trai' || ben === '1') idx = find('trai') >= 0 ? find('trai') : 0;
        else if (ben === 'gai' || ben === '2') idx = find('gai') >= 0 ? find('gai') : 1;
        pick(Math.min(Math.max(idx, 0), tabs.length - 1));
    })();

    /* ---- timeline ---- */
    if (Array.isArray(data.timeline)) {
        var tl = document.querySelector('#TL_SR .wb-tl');
        var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
        if (tl) tl.innerHTML = data.timeline.map(function (it, i, arr) {
            var ic = (window.CARD_ICONS[it.icon] || window.CARD_ICONS.heart);
            if (!/ width=/.test(ic)) ic = ic.replace(/<svg /, '<svg width="22" height="22" ');
            return '<div class="wb-tl-row" style="animation-delay:' + (i * .15).toFixed(2) + 's"><div class="wb-tl-time">' + esc(it.time) + '</div>' +
                '<div class="wb-tl-col"><div class="wb-tl-dot" style="width:46px;height:46px;background:#DDE3F7;border-color:#DDE3F7;color:#1B2552">' + ic + '</div>' +
                (i < arr.length - 1 ? '<div class="wb-tl-line" style="background:#B3BBD6"></div>' : '') + '</div><div class="wb-tl-lbl">' + esc(it.label) + '</div></div>';
        }).join('');
    }

    /* ---- dress code (the template's own "star" swatch design) ---- */
    if (Array.isArray(data.dressCode)) {
        var ds = document.querySelector('#DC_SR .sr-dc-ds');
        var e2 = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
        if (ds) ds.innerHTML = data.dressCode.map(function (c, i) {
            var tre = 'animation-delay:' + (-i * 1.1).toFixed(1) + 's';
            return '<div class="sr-dc-o dc-swatch-wrap"><div class="sr-dc-sao" style="--c:' + e2(c.hex) + '">' +
                '<div class="duong"><i class="vet mo" style="' + tre + '"></i><i class="vet" style="' + tre + '"></i><i class="hat" style="animation-delay:' + (-i * .7).toFixed(1) + 's"></i></div>' +
                '<i class="lap" style="' + tre + '"><svg viewBox="0 0 20 20"><use href="#sr-sao"/></svg></i><i class="dau"></i></div>' +
                '<span class="sr-dc-ten dc-fs-el" style="--tc:#E6EAF7;color:#E6EAF7">' + e2(c.label) + '</span></div>';
        }).join('');
    }

    /* ---- hidden sections (and the divider above each) ---- */
    (data.hiddenSections || []).forEach(function (id) {
        var s = $(id); if (!s) return;
        s.classList.add('tmx-an');
    });
    function syncDividers() {
        var k = $('srThiep'); if (!k) return;
        var kids = Array.prototype.slice.call(k.children), lastVisible = null;
        kids.forEach(function (el) {
            if (!el.classList.contains('sr-vach')) { if (!el.classList.contains('tmx-an')) lastVisible = el; return; }
            var next = el.nextElementSibling;
            while (next && next.classList.contains('sr-vach')) next = next.nextElementSibling;
            el.classList.toggle('tmx-an', !next || next.classList.contains('tmx-an'));
        });
    }
    document.addEventListener('DOMContentLoaded', function () { setTimeout(syncDividers, 0); });

    /* ================= editor preview mode ================= */
    if (!PREVIEW) return;
    document.documentElement.classList.add('card-preview');
    UD.musicPlaylist = [];                                // no music while editing

    function tell(msg) { try { parent.postMessage(Object.assign({ source: 'card-preview' }, msg), '*'); } catch (e) { } }

    // skip the opening screen unless the editor asked to see it, then go back to where we were
    var showCover = qs.get('cover') === '1';
    window.addEventListener('load', function () {
        if (showCover) return;
        var btn = $('srNutMo'); if (btn) btn.click();
        var y = +sessionStorage.getItem('weddingA1.previewScroll') || 0;
        setTimeout(function () { window.scrollTo(0, y); }, 1500);
    });
    window.addEventListener('scroll', function () { sessionStorage.setItem('weddingA1.previewScroll', String(window.scrollY)); }, { passive: true });

    // click a text or photo in the preview -> the editor jumps to its field
    document.addEventListener('click', function (e) {
        var el = e.target.closest('.ClientEditText, .ClientEditImage, .sr-phan');
        if (!el || e.target.closest('.sr-bd-tabs, .sr-bd-duong, .wb-rsvp-form, .wb-msg-form, #wb-sig-root, .nut-mo-bd, #srHopQua, .wb-cf-nut')) return;
        tell({ type: 'select', id: el.id, section: (el.closest('.sr-phan') || {}).id });
    }, true);

    // live updates without reloading
    window.addEventListener('message', function (e) {
        var m = e.data || {};
        if (m.source !== 'card-editor') return;
        if (m.type === 'texts') {
            applyTexts(m.texts);
            if (window.tmxDongBoChu) window.tmxDongBoChu();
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
