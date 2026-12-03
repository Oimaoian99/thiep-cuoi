/*
 * Thay cho máy chủ PHP của thiệp gốc. Mỗi phần gửi về nơi lưu đã đặt trong js/api-config.js:
 *   - Chữ ký          -> Cloudflare Worker  (WEDDING_API.signatures)
 *   - Xác nhận, Lời chúc -> Google Sheet qua Apps Script (WEDDING_API.sheet)
 * Phần nào chưa có địa chỉ thì lưu tạm trong trình duyệt (localStorage) như trước.
 */
(function () {
    'use strict';
    var CFG = window.WEDDING_API || {};
    var SIG = String(CFG.signatures || '').replace(/\/+$/, '');
    var SHEET = String(CFG.sheet || '');
    var KEY = { rsvp: 'weddingA1.rsvp', msg: 'weddingA1.messages', sig: 'weddingA1.signatures' };

    function read(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return []; } }
    function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
    function json(body, status) {
        return Promise.resolve(new Response(JSON.stringify(body), { status: status || 200, headers: { 'Content-Type': 'application/json' } }));
    }
    function formToObj(fd) { var o = {}; if (fd && fd.forEach) fd.forEach(function (v, k) { o[k] = v; }); return o; }
    function now() { return new Date().toISOString(); }
    function err(msg) { return json({ status: 'error', success: false, error: msg }); }

    var realFetch = window.fetch ? window.fetch.bind(window) : null;
    // gửi lên Google Sheet: dạng form thường (không cần CORS preflight)
    function toSheet(type, obj) {
        var p = new URLSearchParams(); p.append('type', type);
        Object.keys(obj).forEach(function (k) { p.append(k, obj[k]); });
        return realFetch(SHEET, { method: 'POST', body: p })
            .then(function (r) { return r.json(); })
            .then(function (j) { return json(j); })
            .catch(function () { return err('Không gửi được, vui lòng thử lại'); });
    }
    function toWorker(path, init) {
        return realFetch(SIG + path, init).then(function (r) { return r.json(); }).then(function (j) { return json(j); })
            .catch(function () { return err('Lỗi kết nối'); });
    }

    window.fetch = function (input, init) {
        var url = typeof input === 'string' ? input : (input && input.url) || '';
        var path = url.split('?')[0];
        var body = init && init.body;

        if (/php\/rsvp\.php$/.test(path)) {
            var r = formToObj(body);
            if (SHEET) return toSheet('rsvp', { name: r.name || '', guestOf: r.guestOf || '', attendance: r.attendance || '', guestCount: r.guestCount || '' });
            r.timestamp = now(); var all = read(KEY.rsvp); all.push(r);
            return write(KEY.rsvp, all) ? json({ status: 'ok' }) : err('Không lưu được trên trình duyệt này');
        }
        if (/php\/message\.php$/.test(path)) {
            var m = formToObj(body);
            if (SHEET) return toSheet('message', { name: m.name || '', message: m.message || '', visibility: m.visibility || 'all' });
            m.timestamp = now(); var list = read(KEY.msg); list.push(m);
            return write(KEY.msg, list) ? json({ status: 'ok' }) : err('Không lưu được trên trình duyệt này');
        }
        if (/php\/get-messages\.php$/.test(path)) {
            if (SHEET) return realFetch(SHEET + (SHEET.indexOf('?') < 0 ? '?' : '&') + 't=' + Date.now())
                .then(function (x) { return x.json(); }).then(function (j) { return json(Array.isArray(j) ? j : []); })
                .catch(function () { return json([]); });
            return json(read(KEY.msg));
        }

        if (/save_signature\.php$/.test(path)) {
            var p = {}; try { p = JSON.parse(body || '{}'); } catch (e) { }
            if (SIG) {
                if (p.update_position) return json({ success: true });   // vị trí chỉ chọn lúc ký
                return toWorker('/save', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ signature: p.signature, pos_x: p.pos_x, pos_y: p.pos_y }) });
            }
            var sigs = read(KEY.sig);
            if (p.update_position) {
                sigs.forEach(function (s) { if (String(s.id) === String(p.id)) { s.pos_x = p.pos_x; s.pos_y = p.pos_y; } });
                write(KEY.sig, sigs); return json({ success: true });
            }
            var id = Date.now();
            sigs.push({ id: id, image_path: p.signature, pos_x: p.pos_x, pos_y: p.pos_y, timestamp: now() });
            return write(KEY.sig, sigs) ? json({ success: true, id: id }) : json({ success: false, error: 'Bộ nhớ trình duyệt đã đầy' });
        }
        if (/get_signatures\.php$/.test(path)) {
            if (SIG) return realFetch(SIG + '/list').then(function (x) { return x.json(); }).then(function (j) { return json(Array.isArray(j) ? j : []); })
                .catch(function () { return json([]); });
            return json(read(KEY.sig));
        }
        if (/delete_signature\.php$/.test(path)) {
            var d = {}; try { d = JSON.parse(body || '{}'); } catch (e) { }
            if (SIG) return toWorker('/delete', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
            write(KEY.sig, read(KEY.sig).filter(function (s) { return String(s.id) !== String(d.id); }));
            return json({ success: true });
        }
        return realFetch ? realFetch(input, init) : Promise.reject(new Error('fetch unavailable'));
    };

    // Xem dữ liệu đang lưu tạm trong trình duyệt: mở Console, gõ WeddingLocalData.export()
    window.WeddingLocalData = {
        export: function () { return { rsvp: read(KEY.rsvp), messages: read(KEY.msg), signatures: read(KEY.sig).length }; },
        clear: function () { Object.keys(KEY).forEach(function (k) { localStorage.removeItem(KEY[k]); }); }
    };
})();
