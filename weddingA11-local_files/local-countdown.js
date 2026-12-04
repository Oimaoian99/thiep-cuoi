/*
 * Standalone local countdown widget for .edit_countDown elements.
 * Uses the template configuration variables defined in weddingA11-local.html
 * and styling rules from code.css.
 */
(function () {
    'use strict';

    var containers = Array.prototype.slice.call(document.querySelectorAll('.edit_countDown'));
    if (!containers.length) return;

    function parseTargetDate(str) {
        if (typeof str === 'number') return str;
        var s = String(str || '').trim();
        var m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T\s](\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?$/);
        if (m) {
            return new Date(
                Number(m[1]),
                Number(m[2]) - 1,
                Number(m[3]),
                Number(m[4] || 0),
                Number(m[5] || 0),
                Number(m[6] || 0)
            ).getTime();
        }
        var ts = new Date(s).getTime();
        return isNaN(ts) ? Date.now() : ts;
    }

    function toRgba(color, alpha) {
        var s = String(color || '').trim();
        var m = s.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
        if (m) return 'rgba(' + m[1] + ',' + m[2] + ',' + m[3] + ',' + alpha + ')';
        var h = s.replace('#', '');
        if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
        if (h.length < 6) return 'rgba(172,113,52,' + alpha + ')';
        return 'rgba(' + parseInt(h.slice(0, 2), 16) + ',' + parseInt(h.slice(2, 4), 16) + ',' + parseInt(h.slice(4, 6), 16) + ',' + alpha + ')';
    }

    var cfgEndTime = (typeof endTime !== 'undefined') ? endTime : '2030-01-01 00:00:00';
    var cfgTextColor = (typeof textColor !== 'undefined') ? textColor : '#AC7134';
    var cfgNumColor = (typeof cdNumberColor !== 'undefined' && cdNumberColor) ? cdNumberColor : cfgTextColor;
    var cfgLabelColor = (typeof cdLabelColor !== 'undefined' && cdLabelColor) ? cdLabelColor : '';
    var cfgStyle = (typeof cdStyle !== 'undefined' && cdStyle) ? cdStyle : 'vertical';
    var cfgShape = (typeof cdItemShape !== 'undefined' && cdItemShape) ? cdItemShape : 'none';
    var cfgItemSize = (typeof cdItemSize !== 'undefined' && cdItemSize) ? Number(cdItemSize) : null;
    var cfgMobileItemSize = (typeof cdMobileItemSize !== 'undefined' && cdMobileItemSize > 0) ? Number(cdMobileItemSize) : null;
    var cfgItemBg = (typeof cdItemBg !== 'undefined' && cdItemBg) ? String(cdItemBg) : '';
    var cfgBorderC1 = (typeof cdBorderColor1 !== 'undefined' && cdBorderColor1) ? cdBorderColor1 : null;
    var cfgBorderC2 = (typeof cdBorderColor2 !== 'undefined' && cdBorderColor2) ? cdBorderColor2 : null;
    var cfgBorderW = (typeof cdBorderWidth !== 'undefined') ? Number(cdBorderWidth) : null;
    var cfgBorderAngle = (typeof cdBorderAngle !== 'undefined') ? Number(cdBorderAngle) : null;
    var cfgRadius = (typeof cdRadius !== 'undefined') ? Number(cdRadius) : null;
    var cfgBgType = (typeof cdBgType !== 'undefined') ? cdBgType : 'none';
    var cfgBgC1 = (typeof cdBgColor1 !== 'undefined') ? cdBgColor1 : null;
    var cfgBgC2 = (typeof cdBgColor2 !== 'undefined') ? cdBgColor2 : null;
    var cfgBgAngle = (typeof cdBgAngle !== 'undefined') ? Number(cdBgAngle) : 180;
    var cfgNumFs = (typeof cdNumFontSize !== 'undefined' && cdNumFontSize > 0) ? Number(cdNumFontSize) : null;
    var cfgLabelFs = (typeof cdLabelFontSize !== 'undefined' && cdLabelFontSize > 0) ? Number(cdLabelFontSize) : null;
    var cfgMobileNumFs = (typeof cdMobileNumFontSize !== 'undefined' && cdMobileNumFontSize > 0) ? Number(cdMobileNumFontSize) : null;
    var cfgMobileLabelFs = (typeof cdMobileLabelFontSize !== 'undefined' && cdMobileLabelFontSize > 0) ? Number(cdMobileLabelFontSize) : null;

    var labels = [
        (typeof cdLabelDay !== 'undefined' && cdLabelDay) ? cdLabelDay : 'Ngày',
        (typeof cdLabelHour !== 'undefined' && cdLabelHour) ? cdLabelHour : 'Giờ',
        (typeof cdLabelMin !== 'undefined' && cdLabelMin) ? cdLabelMin : 'Phút',
        (typeof cdLabelSec !== 'undefined' && cdLabelSec) ? cdLabelSec : 'Giây'
    ];

    var shapeIcons = {
        heart: '<svg class="cd-shape-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1792 1896.0833"><path d="M896 1664q-26 0-44-18l-624-602q-10-8-27.5-26T145 952.5 77 855 23.5 734 0 596q0-220 127-344t351-124q62 0 126.5 21.5t120 58T820 276t76 68q36-36 76-68t95.5-68.5 120-58T1314 128q224 0 351 124t127 344q0 221-229 450l-623 600q-18 18-44 18z"/></svg>',
        star: '<svg class="cd-shape-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1664 1896.0833"><path d="M1664 647q0 22-26 48l-363 354 86 500q1 7 1 20 0 21-10.5 35.5T1321 1619q-19 0-40-12l-449-236-449 236q-22 12-40 12-21 0-31.5-14.5T301 1569q0-6 2-20l86-500L25 695Q0 668 0 647q0-37 56-46l502-73L783 73q19-41 49-41t49 41l225 455 502 73q56 9 56 46z"/></svg>',
        flower: '<svg class="cd-shape-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150.1 150"><path d="M140.1,54.4a36,36,0,0,1,4.4-22.5A19.4,19.4,0,0,0,118.2,5.3,36.1,36.1,0,0,1,95.8,9.9,35.7,35.7,0,0,1,75.2.2V0h-.3l-.2.2A37.2,37.2,0,0,1,54,9.9,35.9,35.9,0,0,1,31.7,5.3,19,19,0,0,0,17,3.4a19.1,19.1,0,0,0-11.8,9,19.4,19.4,0,0,0,.1,19.4A35.6,35.6,0,0,1,9.7,54.3,36.1,36.1,0,0,1,.2,74.7l-.2.2v.3l.2.2A37.2,37.2,0,0,1,9.9,95.9a35.9,35.9,0,0,1-4.6,22.3,19.4,19.4,0,0,0,26.6,26.4,35.6,35.6,0,0,1,22.5-4.4,36.9,36.9,0,0,1,20.3,9.6l.2.2h.5A37.2,37.2,0,0,1,96,140.2a35.9,35.9,0,0,1,22.3,4.6,19.3,19.3,0,0,0,26.5-7.1,19.5,19.5,0,0,0-.1-19.5,35.6,35.6,0,0,1-4.4-22.5,36.9,36.9,0,0,1,9.6-20.3l.2-.2v-.3l-.2-.2a35.4,35.4,0,0,1-9.8-20.3Z"/></svg>'
    };

    function getBox(el) {
        return el.querySelector('.ladi-html-code') || el.querySelector('.ladi-box');
    }

    function buildMarkup(includeIds) {
        var ids = ['cd-day', 'cd-hour', 'cd-min', 'cd-sec'];
        return labels.map(function (lbl, idx) {
            var idAttr = includeIds ? (' id="' + ids[idx] + '"') : '';
            var item =
                '<div class="countdown-item">' +
                    '<div class="countdown-shape"><div class="countdown-number"' + idAttr + '>0</div></div>' +
                    '<div class="countdown-label">' + lbl + '</div>' +
                '</div>';
            return idx < labels.length - 1 ? item + '<span class="countdown-sep">:</span>' : item;
        }).join('');
    }

    containers.forEach(function (el, index) {
        var box = getBox(el);
        if (!box) return;

        box.innerHTML = buildMarkup(index === 0);
        box.style.color = cfgTextColor;

        if (cfgBorderC1 !== null) {
            el.style.setProperty('--cd-border-c1', cfgBorderC1);
            el.style.setProperty('--cd-shadow', cfgBorderW === 0 ? 'none' : toRgba(cfgBorderC1, 0.35));
            el.style.setProperty('--cd-item-bg', toRgba(cfgBorderC1, 0.12));
        }
        if (cfgBorderC2 !== null) el.style.setProperty('--cd-border-c2', cfgBorderC2);
        if (cfgBorderW !== null && !isNaN(cfgBorderW)) el.style.setProperty('--cd-border-w', cfgBorderW + 'px');
        if (cfgBorderAngle !== null && !isNaN(cfgBorderAngle)) el.style.setProperty('--cd-border-angle', cfgBorderAngle + 'deg');
        if (cfgRadius !== null && !isNaN(cfgRadius)) {
            el.style.setProperty('--cd-radius', cfgRadius + 'px');
            box.style.borderRadius = cfgRadius + 'px';
        }

        if (cfgBgType === 'solid' && cfgBgC1) {
            box.style.background = cfgBgC1;
        } else if (cfgBgType === 'gradient' && cfgBgC1 && cfgBgC2) {
            box.style.background = 'linear-gradient(' + cfgBgAngle + 'deg, ' + cfgBgC1 + ', ' + cfgBgC2 + ')';
        }

        if (cfgItemSize !== null && !isNaN(cfgItemSize)) el.style.setProperty('--cd-item-size', cfgItemSize + 'px');
        if (cfgMobileItemSize !== null && !isNaN(cfgMobileItemSize)) el.style.setProperty('--cd-item-size-m', cfgMobileItemSize + 'px');
        if (cfgItemBg) el.style.setProperty('--cd-item-bg', cfgItemBg);
        if (cfgNumFs) el.style.setProperty('--cd-num-fs', cfgNumFs + 'px');
        if (cfgLabelFs) el.style.setProperty('--cd-label-fs', cfgLabelFs + 'px');
        if (cfgMobileNumFs) el.style.setProperty('--cd-num-fs-m', cfgMobileNumFs + 'px');
        if (cfgMobileLabelFs) el.style.setProperty('--cd-label-fs-m', cfgMobileLabelFs + 'px');
    });

    var targetTs = parseTargetDate(cfgEndTime);
    var timerId = null;

    function tick() {
        var diff = Math.max(0, targetTs - Date.now());
        var values = [
            Math.floor(diff / 86400000),
            Math.floor((diff % 86400000) / 3600000),
            Math.floor((diff % 3600000) / 60000),
            Math.floor((diff % 60000) / 1000)
        ];

        containers.forEach(function (el) {
            var nums = el.querySelectorAll('.countdown-number');
            for (var i = 0; i < values.length; i++) {
                if (nums[i]) nums[i].textContent = String(values[i]);
            }
        });

        if (diff === 0 && timerId) {
            clearInterval(timerId);
            timerId = null;
        }
    }

    function start() {
        if (timerId) clearInterval(timerId);
        tick();
        timerId = setInterval(tick, 1000);
    }

    window.setCountDownEndTime = function (nextTime) {
        targetTs = parseTargetDate(nextTime);
        start();
    };

    window.setCountDownColor = function (color) {
        containers.forEach(function (el) {
            var box = getBox(el);
            if (!box) return;
            box.querySelectorAll('.countdown-number').forEach(function (n) { n.style.color = color; });
        });
    };

    window.setCountDownLabelColor = function (color) {
        containers.forEach(function (el) {
            var box = getBox(el);
            if (!box) return;
            box.querySelectorAll('.countdown-label, .countdown-sep').forEach(function (n) { n.style.color = color || ''; });
        });
    };

    window.setCountDownLabels = function (d, h, m, s) {
        var next = [d, h, m, s];
        containers.forEach(function (el) {
            var box = getBox(el);
            if (!box) return;
            box.querySelectorAll('.countdown-label').forEach(function (lbl, i) {
                if (next[i] != null && next[i] !== '') lbl.textContent = next[i];
            });
        });
    };

    window.setCountDownStyle = function (style) {
        containers.forEach(function (el) {
            if (style && style !== 'vertical') el.dataset.cdStyle = style;
            else delete el.dataset.cdStyle;
        });
    };

    window.setCountDownItemShape = function (shape) {
        containers.forEach(function (el) {
            var box = getBox(el);
            if (!box) return;
            box.querySelectorAll('.cd-shape-svg').forEach(function (s) { s.remove(); });
            if (shape && shape !== 'none') {
                el.dataset.cdItemShape = shape;
                if (shapeIcons[shape]) {
                    box.querySelectorAll('.countdown-shape').forEach(function (sh) {
                        sh.insertAdjacentHTML('afterbegin', shapeIcons[shape]);
                    });
                }
            } else {
                delete el.dataset.cdItemShape;
            }
        });
    };

    window.setCountDownItemSize = function (size) {
        if (size == null) return;
        containers.forEach(function (el) { el.style.setProperty('--cd-item-size', Number(size) + 'px'); });
    };

    window.setCountDownItemBg = function (color) {
        cfgItemBg = color ? String(color) : '';
        containers.forEach(function (el) {
            if (color) el.style.setProperty('--cd-item-bg', color);
            else if (cfgBorderC1) el.style.setProperty('--cd-item-bg', toRgba(cfgBorderC1, 0.12));
            else el.style.removeProperty('--cd-item-bg');
        });
    };

    window.setCountDownRadius = function (r) {
        var val = isNaN(Number(r)) ? r : Number(r) + 'px';
        containers.forEach(function (el) {
            el.style.setProperty('--cd-radius', val);
            var box = getBox(el);
            if (box) box.style.borderRadius = val;
        });
    };

    window.setCountDownBorder = function (c1, c2, w, angle) {
        var bw = w != null ? Number(w) : null;
        if (c1 != null) cfgBorderC1 = c1;
        containers.forEach(function (el) {
            if (c1 != null) {
                el.style.setProperty('--cd-border-c1', c1);
                if (!cfgItemBg) el.style.setProperty('--cd-item-bg', toRgba(c1, 0.12));
            }
            if (c2 != null) el.style.setProperty('--cd-border-c2', c2);
            if (w != null) el.style.setProperty('--cd-border-w', isNaN(bw) ? w : bw + 'px');
            if (angle != null) el.style.setProperty('--cd-border-angle', Number(angle) + 'deg');
            if (bw === 0) el.style.setProperty('--cd-shadow', 'none');
            else if (c1 != null) el.style.setProperty('--cd-shadow', toRgba(c1, 0.35));
        });
    };

    window.setCountDownBg = function (type, c1, c2, angle) {
        containers.forEach(function (el) {
            var box = getBox(el);
            if (!box) return;
            if (!type || type === 'none') box.style.removeProperty('background');
            else if (type === 'solid') box.style.background = c1 || 'transparent';
            else if (type === 'gradient') box.style.background = 'linear-gradient(' + (angle || 180) + 'deg, ' + (c1 || '#ECDBD4') + ', ' + (c2 || '#ffffff') + ')';
        });
    };

    window.setCountDownNumFontSize = function (size) {
        containers.forEach(function (el) {
            if (size) el.style.setProperty('--cd-num-fs', size + 'px');
            else el.style.removeProperty('--cd-num-fs');
        });
    };

    window.setCountDownLabelFontSize = function (size) {
        containers.forEach(function (el) {
            if (size) el.style.setProperty('--cd-label-fs', size + 'px');
            else el.style.removeProperty('--cd-label-fs');
        });
    };

    window.setCountDownItemShape(cfgShape);
    window.setCountDownStyle(cfgStyle);
    if (cfgNumColor) window.setCountDownColor(cfgNumColor);
    if (cfgLabelColor) window.setCountDownLabelColor(cfgLabelColor);

    start();
})();
