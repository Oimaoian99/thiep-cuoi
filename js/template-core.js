
        (function () {
            var CH = window.TMX_CAU_HINH || {};
            var SEL_PHAN = CH.phan || 'section';
            var laSoan = !!document.querySelector('[data-wb-edit-ui]') || /[?&]mode=edit\b/.test(location.search) || typeof window.IS_EDIT_MODE !== 'undefined';

            // ---- 1. Gỡ chiều cao bị ép (album V2, dress code, kyTen…) khỏi các phần bố cục tự do ----
            function goChieuCao(el) {
                if (!el || !el.style) return;
                if (el.style.height) el.style.removeProperty('height');
                if (el.style.minHeight) el.style.removeProperty('min-height');
            }
            function canhGacChieuCao() {
                var mo = new MutationObserver(function (ds) { ds.forEach(function (d) { goChieuCao(d.target); }); });
                document.querySelectorAll(SEL_PHAN).forEach(function (p) {
                    goChieuCao(p);
                    mo.observe(p, { attributes: true, attributeFilter: ['style'] });
                    var nen = p.querySelector(':scope > .ladi-section-background');
                    if (nen) { goChieuCao(nen); mo.observe(nen, { attributes: true, attributeFilter: ['style'] }); }
                });
            }

            // ---- 2. Ký tên: nới khung theo phần tràn (nút, ô ký, nút lưu) để không đè phần dưới ----
            function canhKyTen() {
                var sig = document.querySelector('.edit_signature');
                if (!sig) return;
                var dangTinh = false;
                function tinh() {
                    if (dangTinh) return; dangTinh = true;
                    requestAnimationFrame(function () {
                        dangTinh = false;
                        var hc = sig.querySelector('.ladi-html-code');
                        var root = document.getElementById('wb-sig-root');
                        if (!hc || !root) return;
                        var day = hc.getBoundingClientRect().bottom, max = day;
                        root.querySelectorAll(':scope > *').forEach(function (c) {
                            if (c.id === 'wb-sig-display' || c.id === 'wb-sig-spacer') return;
                            if (getComputedStyle(c).display === 'none') return;
                            var b = c.getBoundingClientRect().bottom;
                            if (b > max) max = b;
                        });
                        var them = Math.max(0, Math.ceil(max - day)) + 18;
                        if (sig.style.marginBottom !== them + 'px') sig.style.marginBottom = them + 'px';
                    });
                }
                new MutationObserver(tinh).observe(sig, { attributes: true, childList: true, subtree: true });
                window.addEventListener('resize', tinh);
                [300, 1000, 2500, 5000].forEach(function (t) { setTimeout(tinh, t); });
                tinh();
            }

            // ---- 3. Trình xem ảnh + QR (chỉ trang xem; trang soạn bấm ảnh là để sửa) ----
            var xem, xemAnh, xemDs, xemSo, xemChu, dsAnh = [], viTri = 0;
            function urlNen(el) {
                var bg = el && el.querySelector('.ladi-image-background');
                if (!bg) return '';
                var m = /url\(["']?([^"')]+)["']?\)/.exec(getComputedStyle(bg).backgroundImage || '');
                if (!m) return '';
                if (/^data:/.test(m[1])) return ''; // ảnh trống / biểu tượng giữ chỗ
                return m[1];
            }
            function dungXem() {
                if (xem) return;
                xem = document.createElement('div');
                xem.className = 'tmx-xem';
                xem.innerHTML = '<div class="tmx-dau"><span class="tmx-so"></span><button type="button" class="tmx-dong" aria-label="Đóng">×</button></div>' +
                    '<div class="tmx-khung"><button type="button" class="tmx-mui trai" aria-label="Ảnh trước">‹</button><img alt=""><button type="button" class="tmx-mui phai" aria-label="Ảnh sau">›</button></div>' +
                    '<div class="tmx-chu-qr"></div><div class="tmx-ds"></div>';
                document.body.appendChild(xem);
                xemAnh = xem.querySelector('img'); xemDs = xem.querySelector('.tmx-ds');
                xemSo = xem.querySelector('.tmx-so'); xemChu = xem.querySelector('.tmx-chu-qr');
                xem.querySelector('.tmx-dong').onclick = dongXem;
                xem.querySelector('.tmx-mui.trai').onclick = function () { den(viTri - 1); };
                xem.querySelector('.tmx-mui.phai').onclick = function () { den(viTri + 1); };
                xem.addEventListener('click', function (e) { if (e.target === xem || e.target.classList.contains('tmx-khung')) dongXem(); });
                document.addEventListener('keydown', function (e) {
                    if (!xem.classList.contains('mo')) return;
                    if (e.key === 'Escape') dongXem();
                    if (e.key === 'ArrowLeft') den(viTri - 1);
                    if (e.key === 'ArrowRight') den(viTri + 1);
                });
                var x0 = null;
                var khung = xem.querySelector('.tmx-khung');
                khung.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
                khung.addEventListener('touchend', function (e) {
                    if (x0 === null) return;
                    var dx = e.changedTouches[0].clientX - x0; x0 = null;
                    if (Math.abs(dx) > 50) den(viTri + (dx < 0 ? 1 : -1));
                });
            }
            function den(i) {
                if (!dsAnh.length) return;
                viTri = (i + dsAnh.length) % dsAnh.length;
                xemAnh.style.opacity = '0';
                setTimeout(function () { xemAnh.src = dsAnh[viTri]; xemAnh.style.opacity = '1'; }, 120);
                xemSo.textContent = (viTri + 1) + ' / ' + dsAnh.length;
                Array.prototype.forEach.call(xemDs.children, function (b, k) { b.classList.toggle('dang', k === viTri); });
                var b = xemDs.children[viTri];
                if (b) b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            }
            function moXem(list, i, chuQr) {
                dungXem();
                dsAnh = list;
                xem.classList.toggle('chi-mot', list.length < 2);
                xem.classList.toggle('la-qr', !!chuQr);
                xemChu.textContent = chuQr || '';
                xemChu.style.display = chuQr ? 'block' : 'none';
                xemDs.innerHTML = '';
                list.forEach(function (u, k) {
                    var b = document.createElement('button');
                    b.type = 'button'; b.style.backgroundImage = 'url("' + u + '")';
                    b.setAttribute('aria-label', 'Ảnh ' + (k + 1));
                    b.onclick = function () { den(k); };
                    xemDs.appendChild(b);
                });
                xem.classList.add('mo');
                document.documentElement.style.overflow = 'hidden';
                den(i);
            }
            function dongXem() { if (!xem) return; xem.classList.remove('mo'); document.documentElement.style.overflow = ''; }

            function laQr(el) { return el.closest(CH.qr || '.tmx-qr'); }
            function cacAnhTrang() {
                var ds = [], seen = {};
                document.querySelectorAll('.ClientEditImage, .wbgv2-item, .wbgv2-sphere-item, .wbgv2-cylinder-item, .photoBookImage').forEach(function (el) {
                    if (laQr(el) || el.closest(CH.boQua || '.tmx-bo-qua')) return;
                    if (el.closest('.tmx-xem')) return;
                    var u = urlNen(el);
                    if (u && !seen[u]) { seen[u] = 1; ds.push(u); }
                });
                return ds;
            }
            function batXemAnh() {
                if (laSoan) return;
                var x = 0, y = 0;
                document.addEventListener('pointerdown', function (e) { x = e.clientX; y = e.clientY; }, true);
                document.addEventListener('click', function (e) {
                    if (Math.abs(e.clientX - x) > 8 || Math.abs(e.clientY - y) > 8) return; // đang kéo (album cầu/trụ)
                    var el = e.target.closest('.ClientEditImage, .wbgv2-item, .wbgv2-sphere-item, .wbgv2-cylinder-item, .photoBookImage');
                    if (!el || el.closest('.tmx-xem') || el.closest(CH.boQua || '.tmx-bo-qua')) return;
                    var u = urlNen(el);
                    if (!u) return;
                    var qr = laQr(el);
                    if (qr) {
                        var tk = qr.querySelector(CH.chuQr || '.tmx-chu-tk');
                        var vai = qr.querySelector(CH.vaiQr || '.tmx-vai-qr');
                        var chu = ((vai ? vai.innerText.trim() + '\n' : '') + (tk ? tk.innerText.trim() : '')).trim();
                        moXem([u], 0, chu || ' ');
                        return;
                    }
                    var ds = cacAnhTrang();
                    var i = ds.indexOf(u);
                    moXem(ds.length ? ds : [u], Math.max(0, i));
                });
                // gắn con trỏ phóng to cho ảnh đã có
                setTimeout(function () {
                    document.querySelectorAll('.ClientEditImage, .wbgv2-item, .wbgv2-sphere-item, .wbgv2-cylinder-item').forEach(function (el) {
                        if (urlNen(el)) el.classList.add('tmx-co-the-xem');
                    });
                }, 2500);
            }

            // ---- 4. Album trống ở trang xem → ẩn cả phần album ----
            function anAlbumTrong() {
                if (laSoan || !CH.album) return;
                var al = document.querySelector(CH.album);
                if (!al) return;
                var co = (window.USER_DATA && window.USER_DATA.albumsV2 && window.USER_DATA.albumsV2[al.id] && (window.USER_DATA.albumsV2[al.id].images || []).length);
                if (!co && !al.querySelector('.wbgv2')) {
                    var phan = al.closest(SEL_PHAN);
                    if (phan) phan.classList.add('tmx-an');
                    // dải ngăn để hệ thống lo (view.js wbDongBoVach giữ đúng 1 dải giữa 2 phần đang hiện) — tự ẩn ở đây sẽ chọi
                    if (typeof window.wbDongBoVach === 'function') { try { window.wbDongBoVach(false); } catch (e) { } }
                }
            }

            // USER_DATA: trang xem = window.USER_DATA; trang soạn khai báo `let USER_DATA` (không thành window.USER_DATA)
            function UD() { try { return USER_DATA; } catch (e) { return window.USER_DATA; } }

            // ---- 6. Nghi lễ: ô phụ + ẩn ô trống ----
            function nghiLe() {
                var kv = document.querySelector(CH.nghiLe || '.tmx-nghi-le');
                if (!kv) return;
                var cacO = Array.prototype.slice.call(kv.querySelectorAll('[data-tmx-nl]'));
                var nut = null;
                function dsBat() {
                    var u = UD(), d = u && u.tmxNghiLe;
                    if (Array.isArray(d)) return d.map(String);
                    return cacO.filter(function (o) { return !o.classList.contains('tmx-nl-phu'); }).map(function (o) { return o.getAttribute('data-tmx-nl'); });
                }
                function ve() {
                    var ds = dsBat();
                    cacO.forEach(function (o) { o.classList.toggle('tmx-nl-tat', ds.indexOf(o.getAttribute('data-tmx-nl')) < 0); });
                    if (nut) nut.style.display = ds.length >= cacO.length ? 'none' : '';
                }
                function luu(ds) {
                    var u = UD(); if (!u) return;
                    u.tmxNghiLe = ds;
                    try { saveLocal(); } catch (e) { }
                    try { saveGalleryToServer(); } catch (e) { }
                    ve();
                }
                if (laSoan) {
                    nut = document.createElement('button');
                    nut.type = 'button'; nut.className = 'tmx-nut-them-nl'; nut.textContent = '＋ Thêm nghi lễ';
                    nut.addEventListener('click', function () {
                        var ds = dsBat();
                        var o = cacO.filter(function (x) { return ds.indexOf(x.getAttribute('data-tmx-nl')) < 0; })[0];
                        if (!o) return;
                        ds.push(o.getAttribute('data-tmx-nl'));
                        ds.sort(function (a, b) { return a - b; });
                        luu(ds);
                        setTimeout(function () { o.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 50);
                    });
                    kv.parentNode.insertBefore(nut, kv.nextSibling);
                    cacO.forEach(function (o) {
                        var x = document.createElement('button');
                        x.type = 'button'; x.className = 'tmx-nut-xoa-nl'; x.title = 'Xoá nghi lễ này'; x.textContent = '✕';
                        x.addEventListener('click', function (ev) {
                            ev.preventDefault(); ev.stopPropagation();
                            luu(dsBat().filter(function (v) { return v !== o.getAttribute('data-tmx-nl'); }));
                        });
                        o.appendChild(x);
                    });
                }
                ve();
                if (!laSoan) {
                    // Sau khi view.js áp chữ của khách: ô xoá hết chữ thì ẩn, không còn ô nào thì ẩn cả phần
                    window.addEventListener('load', function () {
                        setTimeout(function () {
                            var conHien = 0;
                            cacO.forEach(function (o) {
                                if (o.classList.contains('tmx-nl-tat')) return;
                                var chu = Array.prototype.map.call(o.querySelectorAll('.ladi-headline, .ladi-paragraph'), function (e) { return e.textContent; }).join('').replace(/\s+/g, '');
                                if (!chu) o.classList.add('tmx-nl-tat'); else conHien++;
                            });
                            if (!conHien) {
                                var p = kv.closest(SEL_PHAN);
                                if (p) {
                                    p.classList.add('tmx-an');
                                    var v = p.previousElementSibling;
                                    if (v && v.classList.contains(CH.vach || 'tmx-vach')) v.classList.add('tmx-an');
                                }
                            }
                        }, 400);
                    });
                }
            }

            // ---- 7. Hiệu ứng riêng của mẫu ↔ bảng Hiệu ứng ----
            var hu = { daMo: false, dangChay: false };
            function luaChonHieuUng() {
                var u = UD(), e = u && u.effect;
                return (e === undefined || e === null) ? '__mau__' : e;
            }
            function capNhatHieuUng(id) {
                var mau = window.TMX_HIEU_UNG_MAU;
                if (!mau) return;
                if (id === undefined) id = luaChonHieuUng();
                var chay = id === '__mau__' && (hu.daMo || laSoan);
                if (chay && !hu.dangChay) { try { mau.bat(); hu.dangChay = true; } catch (e) { } }
                if (!chay && hu.dangChay) { try { mau.tat(); } catch (e) { } hu.dangChay = false; }
            }
            window.tmxThiepDaMo = function () { hu.daMo = true; capNhatHieuUng(); };
            window.addEventListener('wb-effect-change', function (e) { capNhatHieuUng(e.detail); });

            // ---- 8. Sắp xếp thứ tự các phần ----
            var SX = CH.sapXep || null;
            function cacPhan(k) {
                return Array.prototype.filter.call(k.children, function (e) { return e.hasAttribute('data-tmx-ten') && e.id; });
            }
            function sapXep(order) {
                var k = SX && document.querySelector(SX.khung);
                if (!k) return;
                var secs = cacPhan(k);
                if (secs.length < 2) return;
                secs.forEach(function (s, i) { if (!s.hasAttribute('data-tmx-stt')) s.setAttribute('data-tmx-stt', i); });
                var vachMau = k.querySelector(':scope > ' + SX.vach);
                vachMau = vachMau ? vachMau.cloneNode(true) : null;
                if (vachMau) vachMau.classList.remove('tmx-an');
                var moc = document.createComment('tmx-sap-xep');
                k.insertBefore(moc, secs[0]);
                Array.prototype.slice.call(k.children).forEach(function (c) { if (c.matches(SX.vach)) c.remove(); });
                var goc = secs.slice().sort(function (a, b) { return a.getAttribute('data-tmx-stt') - b.getAttribute('data-tmx-stt'); });
                var coDinh = goc.filter(function (s) { return s.hasAttribute('data-tmx-co-dinh'); });
                var dong = goc.filter(function (s) { return !s.hasAttribute('data-tmx-co-dinh'); });
                if (Array.isArray(order)) {
                    var theo = order.map(function (id) { return dong.filter(function (s) { return s.id === id; })[0]; }).filter(Boolean);
                    dong.forEach(function (s) { if (theo.indexOf(s) < 0) theo.push(s); });
                    dong = theo;
                }
                coDinh.concat(dong).forEach(function (s, i) {
                    if (i > 0 && vachMau) k.insertBefore(vachMau.cloneNode(true), moc);
                    k.insertBefore(s, moc);
                });
                moc.parentNode.removeChild(moc);
            }
            if (SX) {
                window.tmxSapXep = {
                    danhSach: function () {
                        var k = document.querySelector(SX.khung);
                        return k ? cacPhan(k).map(function (e) { return { id: e.id, ten: e.getAttribute('data-tmx-ten'), coDinh: e.hasAttribute('data-tmx-co-dinh') }; }) : [];
                    },
                    apDung: sapXep
                };
            }

            // ---- 9. Chữ trên lá thư / thiệp con theo ô đã sửa ----
            function layChu(id) {
                var u = UD(), t = u && u.texts && u.texts[id];
                if (t && typeof t.content === 'string' && t.content.trim()) return { chu: t.content, sua: true };
                var el = document.getElementById(id);
                var n = el && (el.querySelector('.ladi-headline, .ladi-paragraph') || el);
                return { chu: n ? (n.innerText || n.textContent || '') : '', sua: false };
            }
            window.tmxDongBoChu = function () {
                document.querySelectorAll('[data-tmx-theo]').forEach(function (el) {
                    var ids = el.getAttribute('data-tmx-theo').split(',').map(function (x) { return x.trim(); });
                    var chon = null;
                    for (var i = 0; i < ids.length; i++) { var r = layChu(ids[i]); if (r.sua) { chon = r.chu; break; } }
                    if (chon === null) chon = layChu(ids[0]).chu;
                    chon = String(chon).replace(/\s+/g, ' ').trim();
                    if (!chon) return;
                    if (el.getAttribute('data-tmx-lay') === 'cuoi') { var w = chon.split(' '); chon = w[w.length - 1]; }
                    if (el.textContent !== chon) el.textContent = chon;
                });
            };

            // ---- 10. Icon nghi lễ: đổi bằng thư viện icon Timeline ----
            var THE_SVG = ['svg', 'g', 'path', 'circle', 'ellipse', 'rect', 'line', 'polyline', 'polygon', 'defs', 'lineargradient', 'radialgradient', 'stop'];
            var THUOC_TINH = /^(viewbox|xmlns|fill|fill-rule|fill-opacity|clip-rule|stroke|stroke-width|stroke-linecap|stroke-linejoin|stroke-miterlimit|stroke-dasharray|stroke-opacity|opacity|d|cx|cy|r|rx|ry|x|y|x1|y1|x2|y2|width|height|points|transform|offset|stop-color|stop-opacity|gradientunits|gradienttransform|id)$/;
            function locSvg(chuoi) {
                if (typeof chuoi !== 'string' || chuoi.length > 60000) return null;
                var doc;
                try { doc = new DOMParser().parseFromString(chuoi, 'image/svg+xml'); } catch (e) { return null; }
                var goc = doc && doc.documentElement;
                if (!goc || goc.nodeName.toLowerCase() !== 'svg' || doc.getElementsByTagName('parsererror').length) return null;
                var NS = 'http://www.w3.org/2000/svg';
                function chep(n) {
                    var ten = n.nodeName.toLowerCase();
                    if (THE_SVG.indexOf(ten) < 0) return null;
                    var m = document.createElementNS(NS, n.nodeName);
                    Array.prototype.forEach.call(n.attributes, function (a) {
                        var k = a.name.toLowerCase(), v = a.value;
                        if (!THUOC_TINH.test(k) || /url\s*\(\s*['"]?\s*[^#'"\s]|javascript:|expression/i.test(v)) return;
                        // màu đen cứng → theo màu chữ của khung icon (icon đen trên nền đậm sẽ mất hút)
                        if ((k === 'fill' || k === 'stroke') && /^(#000|#000000|black)$/i.test(v.trim())) v = 'currentColor';
                        if (k === 'xmlns') return;
                        m.setAttribute(a.name, v);
                    });
                    Array.prototype.forEach.call(n.childNodes, function (c) { if (c.nodeType === 1) { var x = chep(c); if (x) m.appendChild(x); } });
                    return m;
                }
                var kq = chep(goc);
                if (kq) { kq.removeAttribute('width'); kq.removeAttribute('height'); kq.setAttribute('aria-hidden', 'true'); }
                return kq;
            }
            function bangIconNL() {
                var u = UD(); if (!u) return {};
                if (!u.tmxIconNL || typeof u.tmxIconNL !== 'object' || Array.isArray(u.tmxIconNL)) return {};
                return u.tmxIconNL;
            }
            function iconNghiLe() {
                var kv = document.querySelector(CH.nghiLe || '.tmx-nghi-le');
                if (!kv) return;
                var cacO = Array.prototype.slice.call(kv.querySelectorAll('[data-tmx-nl]'));
                function hop(o) { return o.querySelector('.bieu-tuong'); }
                cacO.forEach(function (o) { var h = hop(o); if (h && !h.__tmxGoc) h.__tmxGoc = h.innerHTML; });
                function veO(o) {
                    var h = hop(o); if (!h) return;
                    var muc = bangIconNL()['nl' + o.getAttribute('data-tmx-nl')];
                    var nut = null;
                    if (muc && typeof muc.emoji === 'string' && muc.emoji.trim() && muc.emoji.length <= 16) {
                        nut = document.createElement('span'); nut.className = 'tmx-icon-emoji'; nut.textContent = muc.emoji;
                    } else if (muc && typeof muc.img === 'string' && /^(https?:\/\/[^\/\s"'<>]+)?(\/[^\s"'<>]*)?\/assets\/timeline-icons\/[^\/\s"'<>]+$/.test(muc.img)) {
                        nut = document.createElement('img'); nut.className = 'tmx-icon-anh'; nut.alt = ''; nut.src = muc.img;
                    } else if (muc) {
                        nut = locSvg(muc.svg);
                    }
                    if (nut) { h.innerHTML = ''; h.appendChild(nut); h.setAttribute('data-tmx-icon', muc.id || ''); }
                    else { h.innerHTML = h.__tmxGoc; h.removeAttribute('data-tmx-icon'); }
                }
                cacO.forEach(veO);
                if (!laSoan) return;
                function luu(o, muc) {
                    var u = UD(); if (!u) return;
                    var b = bangIconNL(), moi = {};
                    Object.keys(b).forEach(function (k) { moi[k] = b[k]; });
                    var k = 'nl' + o.getAttribute('data-tmx-nl');
                    if (muc) moi[k] = muc; else delete moi[k];
                    u.tmxIconNL = moi;
                    try { saveLocal(); } catch (e) { }
                    try { saveGalleryToServer(); } catch (e) { }
                    veO(o);
                }
                function moBang(o) {
                    if (window.WB_ICON_PICKER) {
                        var m0 = bangIconNL()['nl' + o.getAttribute('data-tmx-nl')];
                        window.WB_ICON_PICKER.open({
                            title: 'Chọn icon nghi lễ',
                            current: m0 ? (m0.emoji || m0.id || '') : '',
                            accent: '#c8954a',
                            onPick: function (sel) {
                                if (sel.type === 'emoji') luu(o, { id: 'emoji', emoji: sel.value });
                                else if (sel.type === 'img') luu(o, { id: 'img:' + sel.file, img: new URL(sel.url, location.href).href });
                                else luu(o, { id: sel.id, svg: sel.svg });
                            },
                            onReset: function () { luu(o, null); },
                            resetLabel: 'Dùng icon gốc của mẫu'
                        });
                        return;
                    }
                    var ds = Array.isArray(window.WB_TL_ICONS) ? window.WB_TL_ICONS : [];
                    var dangChon = hop(o).getAttribute('data-tmx-icon') || '';
                    var nen = document.createElement('div');
                    nen.className = 'tmx-chon-icon';
                    nen.innerHTML = '<div class="tmx-ci-hop" role="dialog" aria-label="Chọn icon"><div class="tmx-ci-dau"><b>Chọn icon nghi lễ</b>' +
                        '<input type="search" placeholder="Tìm icon…"><button type="button" class="tmx-ci-dong" title="Đóng">×</button></div>' +
                        '<div class="tmx-ci-luoi"></div><div class="tmx-ci-chan"><button type="button" class="tmx-ci-goc">Dùng icon gốc của mẫu</button></div></div>';
                    var luoi = nen.querySelector('.tmx-ci-luoi');
                    ds.forEach(function (ic) {
                        var svg = locSvg(ic.s);
                        if (!svg) return;
                        var b = document.createElement('button');
                        b.type = 'button'; b.className = 'tmx-ci-o' + (ic.id === dangChon ? ' chon' : '');
                        b.title = ic.l || ic.id; b.setAttribute('data-ten', ((ic.l || '') + ' ' + ic.id).toLowerCase());
                        b.appendChild(svg);
                        var t = document.createElement('span'); t.textContent = ic.l || ic.id; b.appendChild(t);
                        b.addEventListener('click', function () { luu(o, { id: ic.id, svg: ic.s }); dong(); });
                        luoi.appendChild(b);
                    });
                    if (!luoi.children.length) luoi.textContent = 'Chưa tải được thư viện icon. Hãy tải lại trang soạn.';
                    nen.querySelector('input').addEventListener('input', function () {
                        var q = this.value.trim().toLowerCase();
                        Array.prototype.forEach.call(luoi.children, function (b) { b.style.display = !q || (b.getAttribute('data-ten') || '').indexOf(q) >= 0 ? '' : 'none'; });
                    });
                    function dong() { nen.remove(); document.removeEventListener('keydown', phim, true); }
                    function phim(e) { if (e.key === 'Escape') { e.stopPropagation(); dong(); } }
                    document.addEventListener('keydown', phim, true);
                    nen.addEventListener('click', function (e) { if (e.target === nen) dong(); });
                    nen.querySelector('.tmx-ci-dong').addEventListener('click', dong);
                    nen.querySelector('.tmx-ci-goc').addEventListener('click', function () { luu(o, null); dong(); });
                    document.body.appendChild(nen);
                }
                cacO.forEach(function (o) {
                    var h = hop(o); if (!h) return;
                    h.classList.add('tmx-doi-icon');
                    h.removeAttribute('aria-hidden');
                    h.title = 'Bấm để đổi icon';
                    h.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); moBang(o); });
                });
            }
            window.tmxLocSvg = locSvg;

            // ---- 11. Thanh cuộn gọn ở trang xem ----
            if (!laSoan) document.documentElement.classList.add('tmx-cuon-gon');

            document.addEventListener('DOMContentLoaded', function () {
                var u0 = UD();
                if (SX && u0 && Array.isArray(u0.sectionOrder)) sapXep(u0.sectionOrder);
                window.tmxDongBoChu();
                canhGacChieuCao();
                canhKyTen();
                batXemAnh();
                nghiLe();
                iconNghiLe();
                if (laSoan) setTimeout(function () { capNhatHieuUng(); }, 1500);
            });
            window.addEventListener('load', function () { setTimeout(anAlbumTrong, 600); setTimeout(window.tmxDongBoChu, 300); });
        })();
    