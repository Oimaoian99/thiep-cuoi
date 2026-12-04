/* wb-ten.js — TÊN CÔ DÂU / CHÚ RỂ ĐỒNG BỘ + RÚT GỌN KHI XUỐNG DÒNG (2026-11-26, CHƯA DUYỆT).
 * Nạp ở php/edit.php (trang soạn) và php/view.php (trang xem) cho mọi mẫu; chỉ chạy khi mẫu có ô khai báo.
 *
 * Khai báo trên ô chữ của mẫu (Tools/sinh_mau_create_AI/ten_kb.py):
 *     data-wb-ten="<vai>:<dạng>"        vai: tr (chú rể) | cd (cô dâu) | tr+cd / cd+tr (ô ghép "Bảo & Mai", đúng thứ tự trong ô)
 *                                        dạng: day — tên như chủ thiệp gõ (ô tên đầy đủ)
 *                                              goi — vài chữ CUỐI, đúng số chữ của tên mẫu trong ô ("Minh Tuấn" → 2 chữ cuối)
 *                                              dau — chữ cái đầu của tên gọi (monogram "B")
 *     data-wb-ten-1d                     ô thiết kế MỘT DÒNG → tên dài làm ô xuống dòng thì bỏ dần chữ ở ĐẦU cho tới khi vừa
 *                                        ("Hoàng Long Bảo" → "Long Bảo" → "Bảo"); không bao giờ bỏ chữ cuối. Ô ghép bỏ ở cả hai bên.
 *                                        Ô nowrap: "không vừa" = chữ vượt khung chứa; data-wb-ten-1d="<em>" = chữ mẫu vốn lấn
 *                                        sẵn <em> lần cỡ chữ (nét viết tay) → chỉ tính phần lấn hơn mức đó.
 *     data-wb-ten-co="<k>"              mẫu tự co cỡ chữ cho vừa 1 dòng (hàm vuaMotDong của mẫu, co tới k lần cỡ gốc) → chỉ rút
 *                                        khi co hết mức vẫn không vừa (create_old: mẫu chuyển 2 dòng khi phải co dưới k).
 *
 *  1) LAN TÊN (chỉ trang soạn). Chủ thiệp lưu một ô tên (hộp sửa chữ ghi USER_DATA.texts + DOM; ở đây theo dõi bằng
 *     MutationObserver — không sửa edit-text.js / edit.js):
 *       • ô còn CHỮ MẪU (lần đầu) hoặc ô NGUỒN (ô đã gõ tên lần trước) → tên mới lan sang mọi ô cùng vai đang còn chữ mẫu hoặc
 *         đang "đi theo", theo dạng của từng ô, giữ chữ HOA THẬT của mẫu, giữ tiền tố "From: " và ký tự nối của ô ghép;
 *       • ô đang ĐI THEO mà chủ thiệp sửa tay → thành ô RIÊNG (biệt danh): không lan, và từ đó không bị ghi đè. Riêng trường
 *         hợp gõ thêm họ / tên đệm vào trước ("Bảo" → "Hoàng Long Bảo") thì coi là bổ sung tên → lan tiếp;
 *       • ô RIÊNG sửa lại → chỉ điền vào các ô còn chữ mẫu.
 *     Ghi như hộp sửa chữ (texts[id].content + DOM, giữ .wb-bg-wrap, áp lại hiệu ứng chữ) → saveLocal; thông báo nhỏ
 *     "Đã điền tên vào N chỗ khác" + nút Hoàn tác. Trạng thái: USER_DATA.wbTen[<mẫu>] = {tr|cd: {nguon, id, theo:{id: chữ đã điền}}}.
 *     Mở trang không ghi gì (thiệp cũ đã sửa nhiều ô khác nhau vẫn giữ nguyên). Nhiều ô đổi cùng lúc (đổi mẫu mang tin sang,
 *     Hoàn tác…) → chỉ ghi nhận. Đang sửa ngôn ngữ phụ → không lan. Khối Mời hai nhà ([data-wb-hn]) không đụng.
 *  2) RÚT GỌN (cả hai trang). Dữ liệu lưu vẫn là tên ĐẦY ĐỦ: chữ ở đầu bị bỏ chỉ được BỌC trong <span class="wb-ten-an">
 *     (display:none) — textContent / innerHTML của ô vẫn đủ tên, nên hộp sửa chữ mở ra luôn thấy tên đầy đủ. Đo sau khi font tải
 *     xong, khi ô đổi cỡ (ResizeObserver: đổi cỡ màn hình, section hiện ra) và khi chữ đổi (ngôn ngữ, sửa chữ, hiệu ứng tách chữ).
 * Không dùng alert/confirm.
 */
(function (W, D) {
    'use strict';
    if (W.WBTEN) return;
    var T = W.WBTEN = {};
    var BUILDER = false;

    function UD() { return (typeof USER_DATA !== 'undefined' && USER_DATA) || W.USER_DATA || null; }
    function trong(el) { return el.querySelector('.ladi-headline, .ladi-paragraph, .ladi-list-paragraph') || el; }
    function chuDom(el) {
        var t = trong(el).innerHTML || '';
        return t.replace(/\r?\n\s*/g, '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\xa0/g, ' ')
            .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').trim();
    }
    function chu(o) { var u = UD(), d = u && u.texts && u.texts[o.id]; return d && typeof d.content === 'string' ? d.content : chuDom(o.el); }
    function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function gon(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
    function chuan(s) { return gon(s).normalize('NFC').toLowerCase(); }
    var CHU = 'A-Za-zÀ-ỹĐđ';
    function hoaHet(s) { var l = String(s || '').replace(new RegExp('[^' + CHU + ']', 'g'), ''); return l.length >= 2 && l === l.toUpperCase() && l !== l.toLowerCase(); }
    function hoaDau(s) { return gon(s).split(' ').map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); }).join(' '); }
    function tu(s) { return gon(s).split(' ').filter(Boolean); }

    // ─────────────────────────── tách ô: tiền tố "Nhãn: " + tên (+ ký tự nối + tên thứ hai) ───────────────────────────
    var RX_PRE = /^(\s*[^:\n&♥❤♡]{1,16}:\s*)/;
    var RX_SEP = /(\s*(?:&|＆|♥|❤️?|♡|\+|\s(?:và|and|x)\s|–|—|-|·|•|\|)\s*)/;
    /** → {pre, a, sep, b} (ô ghép) | {pre, a} (ô đơn) | null (không tách được) */
    function tach(text, o) {
        text = String(text == null ? '' : text);
        var pre = '', m = RX_PRE.exec(text);
        if (m) { pre = m[1]; text = text.slice(pre.length); }
        if (!o.cap) return { pre: pre, a: text.trim() };
        var sep = o.sep, i = sep ? text.indexOf(sep) : -1;
        if (i > 0) return { pre: pre, a: text.slice(0, i).trim(), sep: sep, b: text.slice(i + sep.length).trim() };
        m = RX_SEP.exec(text);
        if (!m || !m.index) return null;
        return { pre: pre, a: text.slice(0, m.index).trim(), sep: m[1], b: text.slice(m.index + m[1].length).trim() };
    }
    function ghep(p) { return p.pre + (p.sep != null ? p.a + p.sep + p.b : p.a); }
    function phan(p, o, r) { return !p ? null : (o.cap && r === o.vai[1] ? p.b : p.a); }
    function datPhan(p, o, r, v) { if (o.cap && r === o.vai[1]) p.b = v; else p.a = v; }

    /** tên F (dạng đầy đủ chủ thiệp gõ) → chữ cho phần vai r của ô o */
    function dang(F, o, r) {
        var w = tu(F); if (!w.length) return '';
        var v;
        if (o.dang === 'dau') v = w[w.length - 1].charAt(0).toUpperCase();
        else if (o.dang === 'goi') v = w.slice(-Math.max(1, Math.min(o.k[r] || 1, w.length))).join(' ');
        else v = w.join(' ');
        return o.hoa[r] ? v.toUpperCase() : v;
    }

    // ─────────────────────────── danh sách ô ───────────────────────────
    var O = [], theoEl = new Map();
    function quet() {
        D.querySelectorAll('[data-wb-ten]').forEach(function (el) {
            if (!el.id || theoEl.has(el) || el.closest('[data-wb-hn]')) return;
            var m = /^(tr|cd)(?:\+(tr|cd))?:(day|goi|dau)$/.exec((el.getAttribute('data-wb-ten') || '').trim());
            if (!m || m[1] === m[2]) return;
            var o = { el: el, id: el.id, vai: m[2] ? [m[1], m[2]] : [m[1]], cap: !!m[2], dang: m[3], motDong: el.hasAttribute('data-wb-ten-1d'), lan: parseFloat(el.getAttribute('data-wb-ten-1d')) || 0, co: parseFloat(el.getAttribute('data-wb-ten-co')) || 0, that: /c/.test(el.getAttribute('data-wb-ten-co') || ''), k: {}, hoa: {}, mau: chuDom(el) };
            var p0 = tach(o.mau, o);
            if (o.cap && p0) o.sep = p0.sep;
            o.vai.forEach(function (r) { var x = phan(p0, o, r) || ''; o.k[r] = tu(x).length || 1; o.hoa[r] = hoaHet(x); });
            o.mauP = p0;
            O.push(o); theoEl.set(el, o);
        });
    }

    // ─────────────────────────── 2) RÚT GỌN KHI XUỐNG DÒNG ───────────────────────────
    var dangRut = false, choRut = new Set(), henRutId = 0;
    // ô đang ẩn chờ cuộn tới (hiệu ứng hiện của mẫu) → đo lại khi vào màn hình, đợi hiệu ứng chạy xong
    var io = ("IntersectionObserver" in W) ? new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (!e.isIntersecting) return; var o = theoEl.get(e.target); io.unobserve(e.target); if (!o) return; o.choIO = false; o.thuLai = 0; setTimeout(function () { henRut(o); }, 900); });
    }) : null;
    function nutChu(inner) {
        var ds = [], tw = D.createTreeWalker(inner, NodeFilter.SHOW_TEXT, {
            acceptNode: function (n) { return n.parentNode && n.parentNode.closest && n.parentNode.closest('.edit-hint-overlay, script, style') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
        });
        while (tw.nextNode()) ds.push(tw.currentNode);
        return ds;
    }
    function boAn(inner) {
        var ds = inner.querySelectorAll('span.wb-ten-an'); if (!ds.length) return;
        var cha = new Set();
        ds.forEach(function (sp) { var p = sp.parentNode; if (!p) return; while (sp.firstChild) p.insertBefore(sp.firstChild, sp); p.removeChild(sp); cha.add(p); });
        cha.forEach(function (p) { try { p.normalize(); } catch (e) { } });
    }
    /** ẩn các đoạn ký tự [s, e) (vị trí trong chuỗi ghép các nút chữ) bằng span.wb-ten-an */
    function anDoan(inner, doan) {
        if (!doan.length) return;
        var ds = nutChu(inner), pos = 0, viec = [];
        ds.forEach(function (n) {
            var a = pos, b = pos + n.data.length; pos = b;
            doan.forEach(function (d) { var s = Math.max(a, d[0]), e = Math.min(b, d[1]); if (s < e) viec.push({ n: n, s: s - a, e: e - a }); });
        });
        // cuối → đầu trong từng nút để splitText không làm lệch vị trí
        var theoNut = new Map();
        viec.forEach(function (v) { if (!theoNut.has(v.n)) theoNut.set(v.n, []); theoNut.get(v.n).push(v); });
        viec = [];
        theoNut.forEach(function (ds) { ds.sort(function (x, y) { return y.s - x.s; }); viec = viec.concat(ds); });
        viec.forEach(function (v) {
            var n = v.n;
            if (v.e < n.data.length) n.splitText(v.e);
            var giua = v.s > 0 ? n.splitText(v.s) : n;
            var sp = D.createElement('span'); sp.className = 'wb-ten-an'; sp.setAttribute('aria-hidden', 'true'); sp.style.setProperty('display', 'none', 'important');
            giua.parentNode.insertBefore(sp, giua); sp.appendChild(giua);
        });
    }
    function vua(o, inner) {
        var cs = getComputedStyle(inner), fs = parseFloat(cs.fontSize) || 16, lh = parseFloat(cs.lineHeight) || fs * 1.2;
        var b = inner.getBoundingClientRect(), tl = inner.offsetWidth ? b.width / inner.offsetWidth : 1;
        var ty = inner.offsetHeight ? b.height / inner.offsetHeight : 1;
        var tol = Math.max(fs, lh) * 0.55 * (ty || 1), giua = [], trai = 1e9, phai = -1e9;
        var r = D.createRange();
        nutChu(inner).forEach(function (n) {
            if (!n.data.trim()) return;
            r.selectNodeContents(n);
            var rs = r.getClientRects();
            for (var i = 0; i < rs.length; i++) {
                if (rs[i].width < 0.5 || rs[i].height < 0.5) continue;
                var y = (rs[i].top + rs[i].bottom) / 2;
                trai = Math.min(trai, rs[i].left); phai = Math.max(phai, rs[i].right);
                if (!giua.some(function (g) { return Math.abs(g - y) < tol; })) giua.push(y);
            }
        });
        var nw = /nowrap|pre/.test(cs.whiteSpace) && phai > trai;
        var px = nw ? tranNgang(o.el, trai, phai) : 0;
        var em = px / (fs * (tl || 1));   // phần vượt tính theo cỡ chữ; ô mẫu vốn lấn sẵn thì data-wb-ten-1d="<em lấn của chữ mẫu>"
        var tran = em > Math.max(0.3, (o.lan || 0) + 0.15) && px > 3;
        if (o.co) {
            // mẫu tự CO CỠ CHỮ cho vừa 1 dòng (vuaMotDong của mẫu: co tới o.co lần cỡ gốc, create_old co không nổi thì chuyển
            // 2 dòng) → quyết định đúng như mẫu: đo ở trạng thái GỐC (bỏ cỡ đã co, bỏ lớp "2 dòng", ép 1 dòng), vừa khi co ≥ o.co.
            var m0 = doGoc(o, inner);
            tran = m0.rong > 0 && m0.can * o.co > m0.rong + 2;   // (phần lấn data-wb-ten-1d đo theo khung chứa, không dùng ở đây)
            o.doLan = { dong: tran ? 2 : 1, tran: tran, px: Math.round(Math.max(0, m0.can - m0.rong)), em: Math.round(m0.rong / Math.max(1, m0.can) * 100) / 100, co: true };
            return !tran;
        }
        o.doLan = { dong: giua.length, tran: tran, px: Math.round(px), em: Math.round(em * 100) / 100 };
        return o.doLan.dong <= 1 && !o.doLan.tran;
    }
    /** đo chữ ở trạng thái gốc của mẫu (như vuaMotDong của mẫu đo): {can: bề ngang chữ + đệm, rong: bề ngang ô, fs: cỡ gốc} */
    function doGoc(o, inner) {
        var hd = Array.prototype.filter.call(o.el.classList, function (c) { return /(^|-)hai-dong$/.test(c); });
        var st = inner.getAttribute('style');
        hd.forEach(function (c) { o.el.classList.remove(c); });
        inner.style.fontSize = ''; inner.style.setProperty('white-space', 'nowrap', 'important');
        var kq = { can: 0, rong: 0, fs: 16 };
        try {
            var cs = getComputedStyle(inner), b = inner.getBoundingClientRect(), tl = inner.offsetWidth ? b.width / inner.offsetWidth : 1;
            kq.fs = parseFloat(cs.fontSize) || 16;
            var r = D.createRange(), trai = 1e9, phai = -1e9;
            nutChu(inner).forEach(function (n) {
                if (!n.data.trim()) return;
                r.selectNodeContents(n);
                var rs = r.getClientRects();
                for (var i = 0; i < rs.length; i++) if (rs[i].width >= 0.5) { trai = Math.min(trai, rs[i].left); phai = Math.max(phai, rs[i].right); }
            });
            if (phai > trai) kq.can = phai - trai + ((parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0)) * (tl || 1);
            kq.rong = (o.el.clientWidth || 0) * (tl || 1);
        } finally {
            if (st == null) inner.removeAttribute('style'); else inner.setAttribute('style', st);
            hd.forEach(function (c) { o.el.classList.add(c); });
        }
        return kq;
    }
    /** ô không xuống dòng (nowrap): chữ vượt khung chứa gần nhất có bề rộng không theo chữ (ô inline-block tự nở theo chữ
     *  nên không so với chính ô) hoặc vượt màn hình → số px vượt. Vượt quá ~0,3 cỡ chữ mới tính là "không vừa" (nét bay của
     *  font viết tay thường lấn ra vài px). */
    function tranNgang(el, trai, phai) {
        var a = el.parentElement;
        while (a && a !== D.body) {
            var d = getComputedStyle(a).display;
            if (!/^inline/.test(d) && a.clientWidth > 0) break;
            a = a.parentElement;
        }
        var vw = D.documentElement.clientWidth || W.innerWidth, px = Math.max(0, -trai, phai - vw);
        if (a && a !== D.body) { var b = a.getBoundingClientRect(); px = Math.max(px, b.left - trai, phai - b.right); }
        return px;
    }
    /** vị trí các từ của phần tên trong chuỗi nút chữ: [[{s,e}...]] (ô ghép: 2 mảng) */
    function viTriTu(o, raw) {
        var bat = 0, m = RX_PRE.exec(raw);
        if (m) bat = m[1].length;
        var vung = [[bat, raw.length]];
        if (o.cap) {
            var phanSau = raw.slice(bat), i = o.sep ? phanSau.indexOf(o.sep) : -1, dai = o.sep ? o.sep.length : 0;
            if (i <= 0) { var x = RX_SEP.exec(phanSau); if (x && x.index > 0 && phanSau.slice(0, x.index).trim()) { i = x.index; dai = x[1].length; } else i = -1; }
            if (i > 0) vung = [[bat, bat + i], [bat + i + dai, raw.length]];
        }
        return vung.map(function (v) {
            var ds = [], rx = /\S+/g, t = raw.slice(v[0], v[1]), k;
            while ((k = rx.exec(t))) ds.push({ s: v[0] + k.index, e: v[0] + k.index + k[0].length });
            return ds;
        });
    }
    /** hình chữ đo được chưa: không bị thu/giãn bởi transform (hiệu ứng hiện của mẫu thường scale từ 0) */
    function doDuoc(inner, chiNgang) {   // đo trên chính ô (khối), không đo lõi chữ inline
        if (!inner.offsetWidth || !inner.offsetHeight) return false;
        var b = inner.getBoundingClientRect(), sx = b.width / inner.offsetWidth, sy = b.height / inner.offsetHeight;
        return sx > 0.3 && (chiNgang || sy > 0.3);   // co giãn đều hay lệch (phối cảnh) vẫn đo được; ô co chữ chỉ đo bề ngang
    }
    function rut(o) {
        if (!o.motDong || !o.el.isConnected) return;
        var inner = trong(o.el);
        o.soLan = (o.soLan || 0) + 1;
        if (!o.el.getClientRects().length) { o.boQua = (o.boQua || 0) + 1; return; }   // ô đang ẩn → đo khi hiện (ResizeObserver)
        if (!doDuoc(o.el, !!o.co)) {   // đang chạy hiệu ứng hiện (thu nhỏ / lật…) → hình chữ chưa thật, đo lại sau
            o.boQua = (o.boQua || 0) + 1;
            if ((o.thuLai = (o.thuLai || 0) + 1) <= 20) setTimeout(function () { henRut(o); }, 350);
            else if (io && !o.choIO) { o.choIO = true; io.observe(o.el); }   // ô chờ cuộn tới mới hiện → đo khi vào màn hình
            return;
        }
        o.thuLai = 0;
        dangRut = true;
        var rutCu = o.htmlRut;
        try {
            traThat(o, inner);
            boAn(inner);
            var htmlDu = inner.innerHTML;
            var ds = nutChu(inner), raw = ds.map(function (n) { return n.data; }).join('');
            o.vet = raw; o.soAn = 0; o.anTu = 0;
            if (inner.querySelector('br')) return;   // chủ thiệp tự xuống dòng → không đụng
            if (vua(o, inner)) return;
            var nhom = viTriTu(o, raw);
            var w0 = nhom[0] || [], w1 = nhom[1] || [], i = 0, j = 0;
            if (w0.length + w1.length < 2) return;
            for (var lan = 0; lan < 12; lan++) {
                var conA = w0.length - i, conB = w1.length - j;
                if (conA <= 1 && conB <= 1) break;
                if (conA > 1 && (conA >= conB || conB <= 1)) i++; else j++;
                boAn(inner);
                var doan = [];
                if (i > 0) doan.push([w0[0].s, w0[i].s]);
                if (j > 0) doan.push([w1[0].s, w1[j].s]);
                anDoan(inner, doan);
                o.soAn = inner.querySelectorAll('span.wb-ten-an').length; o.anTu = i + j;
                if (vua(o, inner)) break;
            }
            if (o.that && o.anTu) {
                // mẫu đo chữ bằng textContent (create_old: canvas.measureText) → phần ẩn vẫn bị tính; bỏ HẲN chữ đầu khỏi DOM
                // (giữ bản đầy đủ ở o.htmlGoc — dữ liệu vẫn là texts[id].content) rồi nhờ mẫu co chữ lại theo chữ ngắn
                inner.querySelectorAll('span.wb-ten-an').forEach(function (sp) { var p = sp.parentNode; p.removeChild(sp); try { p.normalize(); } catch (e) { } });
                o.htmlGoc = htmlDu; o.htmlRut = inner.innerHTML; o.soAn = 0;
                o.vet = nutChu(inner).map(function (n) { return n.data; }).join('');
            }
        } catch (e) { try { console.warn('wb-ten rut', o.id, e); } catch (x) { } }
        finally {
            dangRut = false; o.kieu = kieuO(o);
            if (o.that && o.htmlRut !== rutCu) canCoLai = true;
        }
    }
    /** trả chữ đầy đủ cho ô đã bỏ hẳn chữ đầu (nếu từ lúc rút chưa ai đổi ô) */
    function traThat(o, inner) {
        if (o.htmlGoc == null) return;
        if (inner.innerHTML === o.htmlRut) inner.innerHTML = o.htmlGoc;
        o.htmlGoc = o.htmlRut = null;
    }
    var canCoLai = false, henCo = 0;
    /** nhờ mẫu co chữ lại (vuaMotDong) sau khi đổi chữ ô — mẫu không mở hàm ra ngoài thì giả 1 lần đổi cỡ màn hình */
    function moiCoLai() {
        if (!canCoLai) return;
        canCoLai = false;
        try {
            if (typeof W.vuaMotDong === 'function') W.vuaMotDong();
            else { clearTimeout(henCo); henCo = setTimeout(function () { try { W.dispatchEvent(new Event('resize')); } catch (e) { } }, 30); }
        } catch (e) { }
        O.forEach(function (o) { if (o.motDong) o.kieu = kieuO(o); });
    }
    /** chữ ký class + style của ô và lõi chữ — mẫu tự co chữ / chuyển 2 dòng (đổi class, cỡ chữ) thì phải rút lại */
    function kieuO(o) { var i = trong(o.el); return o.el.className + '|' + (o.el.getAttribute('style') || '') + '|' + (i !== o.el ? i.className + '|' + (i.getAttribute('style') || '') : ''); }
    function henRut(o) {
        if (!o || !o.motDong) return;
        choRut.add(o);
        if (henRutId) return;
        henRutId = requestAnimationFrame(function () {
            henRutId = 0;
            var ds = Array.from(choRut); choRut.clear();
            ds.forEach(rut);
            moiCoLai();
        });
    }
    function rutTatCa() { O.forEach(henRut); }
    /** ô đã rút mà chữ đổi / span ẩn bị mất (hộp sửa chữ, hiệu ứng tách chữ, ngôn ngữ…) → rút lại */
    function canRutLai(o) {
        if (!o.motDong) return false;
        var inner = trong(o.el);
        if (o.htmlRut != null) return inner.innerHTML !== o.htmlRut || (o.kieu != null && kieuO(o) !== o.kieu);
        var raw = nutChu(inner).map(function (n) { return n.data; }).join('');
        return raw !== o.vet || inner.querySelectorAll('span.wb-ten-an').length !== (o.soAn || 0) || (o.kieu != null && kieuO(o) !== o.kieu);
    }

    // ─────────────────────────── 1) LAN TÊN (trang soạn) ───────────────────────────
    var nen = {}, dangGhi = false;
    function dangNNPhu() { try { return typeof W.wbNNDangSua === 'function' ? (W.wbNNDangSua() || '') : ''; } catch (e) { return ''; } }
    function ST() {
        var u = UD(); if (!u) return null;
        if (!u.wbTen || typeof u.wbTen !== 'object' || Array.isArray(u.wbTen)) u.wbTen = {};
        var k = String(u.template || '_'), s = u.wbTen[k];
        if (!s || typeof s !== 'object') s = u.wbTen[k] = {};
        ['tr', 'cd'].forEach(function (r) {
            if (!s[r] || typeof s[r] !== 'object') s[r] = { nguon: '', id: '', theo: {} };
            if (!s[r].theo || typeof s[r].theo !== 'object') s[r].theo = {};
        });
        return s;
    }
    function ghi(o, text) {
        var u = UD(); if (!u) return;
        if (!u.texts || typeof u.texts !== 'object') u.texts = {};
        if (!u.texts[o.id]) u.texts[o.id] = {};
        u.texts[o.id].content = text;
        var vao = trong(o.el), boc = vao.querySelector(':scope > .wb-bg-wrap');
        (boc || vao).innerHTML = esc(text).replace(/\n/g, '<br>').replace(/ (?= )/g, '&nbsp;');
        try { if (u.texts[o.id].effect && typeof W._applyTextEffectToEl === 'function') W._applyTextEffectToEl(o.el, u.texts[o.id].effect); } catch (e) { }
        try { if (typeof W.updateTextHint === 'function') W.updateTextHint(o.el); } catch (e) { }
        nen[o.id] = text;
        henRut(o);
    }
    function chot() { O.forEach(function (o) { nen[o.id] = chu(o); }); }
    function trangThai(o, r, v, s) {   // 'theo' | 'mau' | 'rieng'
        var th = s[r].theo[o.id];
        if (th != null && chuan(th) === chuan(v)) return 'theo';
        var m = phan(o.mauP, o, r);
        if (m != null && chuan(m) === chuan(v)) return 'mau';
        return 'rieng';
    }
    function saveLocal() { try { if (typeof W.saveLocal === 'function') W.saveLocal(); } catch (e) { } }

    /** chủ thiệp vừa lưu ô X: cu → moi */
    function lan(X, cu, moi) {
        var s = ST(); if (!s) return [];
        var pc = tach(cu, X), pm = tach(moi, X), doi = [];
        X.vai.forEach(function (r) {
            var vc = phan(pc, X, r), vm = phan(pm, X, r);
            if (vm == null || chuan(vc) === chuan(vm)) return;
            var st = vc == null ? 'rieng' : trangThai(X, r, vc, s), S = s[r], laNguon = S.id === X.id;
            delete S.theo[X.id];
            if (!gon(vm) || X.dang === 'dau' || (!X.cap && /[&＆♥❤♡+]/.test(vm))) return;   // xoá trống / chữ cái / gõ cả cặp vào ô đơn → không lan
            var F = gon(vm);
            if (X.hoa[r] && hoaHet(F)) F = hoaDau(F);   // ô mẫu viết HOA → tên lan sang ô thường viết Hoa Đầu Từ
            var cheDo;
            if (st === 'theo') cheDo = S.nguon && chuan(F).length > chuan(S.nguon).length && chuan(F).slice(-chuan(S.nguon).length - 1) === ' ' + chuan(S.nguon) ? 'het' : '';
            else if (st === 'mau' || laNguon || !S.id) cheDo = 'het';
            else cheDo = 'mau';
            if (!cheDo) return;
            if (cheDo === 'het') { S.nguon = F; S.id = X.id; }
            O.forEach(function (o) {
                if (o === X || o.vai.indexOf(r) < 0) return;
                var t = chu(o), p = tach(t, o), v = phan(p, o, r);
                if (v == null) return;
                var sto = trangThai(o, r, v, s);
                if (!(sto === 'mau' || (cheDo === 'het' && sto === 'theo'))) return;
                var nv = dang(F, o, r);
                if (!nv) return;
                S.theo[o.id] = nv;
                if (nv === v) return;
                datPhan(p, o, r, nv);
                var t2 = ghep(p), cu0 = doi.filter(function (x) { return x.o === o; })[0];
                if (cu0) cu0.moi = t2; else doi.push({ o: o, cu: t, moi: t2 });
                ghi(o, t2);
            });
        });
        return doi;
    }
    function xuLy() {
        if (dangGhi) return;
        var doiO = O.filter(function (o) { return chu(o) !== nen[o.id]; });
        if (!doiO.length) return;
        if (dangNNPhu() || doiO.length > 1) { chot(); return; }   // ngôn ngữ phụ / nhiều ô đổi cùng lúc (đổi mẫu, Hoàn tác…) → chỉ ghi nhận
        var X = doiO[0], cu = nen[X.id], moi = chu(X), s = ST(), truoc = JSON.stringify(s || {}), doi = [];
        dangGhi = true;
        try { doi = lan(X, cu, moi); } catch (e) { try { console.warn('wb-ten lan', e); } catch (x) { } }
        finally { dangGhi = false; }
        chot();
        saveLocal();
        if (doi.length) {
            try { requestAnimationFrame(function () { W.EditFunctions && W.EditFunctions.syncAllHeightFollow && W.EditFunctions.syncAllHeightFollow(); }); } catch (e) { }
            baoTin(doi, truoc);
        }
        W.__wbTenLan = doi.map(function (x) { return { id: x.o.id, cu: x.cu, moi: x.moi }; });
    }

    // ── thông báo + Hoàn tác (cùng kiểu wb-ngay-am.js) ──
    var tb = null, tbHen = 0;
    function baoTin(doi, truoc) {
        if (!tb) {
            tb = D.createElement('div'); tb.className = 'wb-ten-tb'; tb.setAttribute('role', 'status');
            tb.innerHTML = '<span class="wb-ten-tb-chu"></span><button type="button" class="wb-ten-tb-hoan">Hoàn tác</button><button type="button" class="wb-ten-tb-dong" aria-label="Đóng">×</button>';
            var st = D.createElement('style');
            st.textContent = '.wb-ten-tb{position:fixed;left:0;right:0;margin:0 auto;width:max-content;bottom:76px;transform:translateY(20px);opacity:0;pointer-events:none;z-index:2147483000;display:flex;align-items:center;gap:10px;max-width:min(560px,calc(100vw - 24px));box-sizing:border-box;padding:10px 10px 10px 16px;border-radius:12px;background:#1f2430;color:#fff;font:500 13.5px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.28);transition:opacity .2s,transform .2s}'
                + 'html.wb-mob-edit .wb-ten-tb{z-index:2147483645}'
                + '.wb-ten-tb.hien{opacity:1;transform:none;pointer-events:auto}.wb-ten-tb-chu{flex:1;min-width:0}'
                + '.wb-ten-tb button{border:0;cursor:pointer;font:inherit;border-radius:8px}.wb-ten-tb-hoan{padding:6px 12px;background:#ffd36b;color:#3a2a00;font-weight:700;white-space:nowrap}'
                + '.wb-ten-tb-dong{width:28px;height:28px;background:transparent;color:#cfd3dc;font-size:18px;line-height:1}';
            D.head.appendChild(st); D.body.appendChild(tb);
            ['pointerdown', 'mousedown', 'touchstart', 'click'].forEach(function (t) { tb.addEventListener(t, function (e) { e.stopPropagation(); }); });
            tb.querySelector('.wb-ten-tb-dong').addEventListener('click', function () { tb.classList.remove('hien'); });
            tb.querySelector('.wb-ten-tb-hoan').addEventListener('click', function () {
                var ds = tb._doi || [], cu = tb._truoc; tb._doi = null; tb.classList.remove('hien');
                dangGhi = true;
                try {
                    ds.slice().reverse().forEach(function (x) { ghi(x.o, x.cu); });
                    var u = UD(); if (u && cu) { var k = String(u.template || '_'); try { u.wbTen[k] = JSON.parse(cu); } catch (e) { } }
                } finally { dangGhi = false; }
                chot(); saveLocal();
                try { requestAnimationFrame(function () { W.EditFunctions && W.EditFunctions.syncAllHeightFollow && W.EditFunctions.syncAllHeightFollow(); }); } catch (e) { }
            });
        }
        tb._doi = doi; tb._truoc = truoc;
        tb.querySelector('.wb-ten-tb-chu').textContent = 'Đã điền tên vào ' + doi.length + ' chỗ khác.';
        tb.classList.add('hien'); clearTimeout(tbHen); tbHen = setTimeout(function () { if (tb) tb.classList.remove('hien'); }, 8000);
    }

    // ─────────────────────────── khởi động ───────────────────────────
    function khoiDong() {
        quet(); if (!O.length) return;
        BUILDER = !!(W.__WB_BUILDER__ || D.getElementById('tcxSaveTextBtn'));
        if (BUILDER) {
            // hộp sửa chữ (edit-text.js) đọc chữ từ DOM: ô đã bỏ hẳn chữ đầu thì trả chữ đầy đủ TRƯỚC khi hộp đọc (pha capture)
            D.addEventListener('click', function (e) {
                if (!e.target || !e.target.closest || !e.target.closest('#tcxEditTextBtn')) return;
                var id = null; try { id = typeof selectedTextId !== 'undefined' ? selectedTextId : null; } catch (x) { }
                O.forEach(function (o) { if (o.htmlGoc != null && (o.id === id || !id)) traThat(o, trong(o.el)); });
            }, true);
        }
        if (BUILDER) chot();   // mốc = chữ khách đã lưu hoặc chữ mẫu → bơm chữ lúc tải trang không bị coi là "sửa"
        var henLan = 0;
        var theoDoi = new MutationObserver(function (ds) {
            if (dangRut) return;
            var cham = new Set();
            ds.forEach(function (m) { var x = m.target.nodeType === 1 ? m.target : m.target.parentNode; while (x && !theoEl.has(x)) x = x.parentNode; if (x) cham.add(theoEl.get(x)); });
            cham.forEach(function (o) { if (canRutLai(o)) henRut(o); });
            if (BUILDER && !dangGhi) { clearTimeout(henLan); henLan = setTimeout(xuLy, 120); }
        });
        O.forEach(function (o) { theoDoi.observe(o.el, { subtree: true, childList: true, characterData: true, attributes: o.motDong, attributeFilter: o.motDong ? ['class', 'style'] : undefined }); });
        if ('ResizeObserver' in W) {
            var ro = new ResizeObserver(function (es) { es.forEach(function (e) { var o = theoEl.get(e.target); if (o) henRut(o); }); });
            O.forEach(function (o) { if (!o.motDong) return; ro.observe(o.el); var i = trong(o.el); if (i !== o.el) { theoEl.set(i, o); ro.observe(i); } });
        } else W.addEventListener('resize', function () { rutTatCa(); });
        rutTatCa();
        if (D.fonts && D.fonts.ready) D.fonts.ready.then(function () { setTimeout(rutTatCa, 0); }).catch(function () { });
        // font tải muộn (font của ô chỉ bắt đầu tải khi ô được vẽ) → đo lại; mẫu tự co chữ thường cũng chạy lại lúc này
        try { if (D.fonts && D.fonts.addEventListener) D.fonts.addEventListener("loadingdone", function () { setTimeout(rutTatCa, 30); }); } catch (e) { }
        W.addEventListener('load', function () { setTimeout(rutTatCa, 50); });
        T.o = function () { return O.map(function (o) { return { id: o.id, vai: o.vai.join('+'), dang: o.dang, motDong: o.motDong, anTu: o.anTu || 0, soLan: o.soLan || 0, boQua: o.boQua || 0 }; }); };
        T.rut = rutTatCa;
        /** đo 1 ô như lúc rút (để kiểm): {dong, tran, an} */
        T.doO = function (id) { var o = O.filter(function (x) { return x.id === id; })[0]; if (!o) return null; if (!o.el.getClientRects().length) return { an: 1 }; vua(o, trong(o.el)); return o.doLan; };
        T.xuLy = xuLy;
        T.trangThai = function () { var u = UD(); return u && u.wbTen ? u.wbTen[String(u.template || '_')] || null : null; };
    }
    T.tach = function (text, kb) { var o = { cap: /\+/.test(kb || '') }; return tach(text, o); };
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', khoiDong); else khoiDong();
})(window, document);
