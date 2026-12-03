/*
 * Card data — the subset of the original page's window.USER_DATA that the view needs
 * (photo crops, album, music playlist, button colours), with asset URLs pointed at ./assets.
 * Guest-submitted data from the live service (wishes, signatures) is intentionally not copied.
 */
window.USER_DATA = {
  "images": {
    "IMG_DAU": {
      "url": "assets/images/hero-couple.webp",
      "offsetX": 16,
      "offsetY": 37,
      "scale": 1.1,
      "desktop": {
        "offsetX": 14,
        "offsetY": 54,
        "scale": 1.1500000000000001
      }
    },
    "IMG_CHURE": {
      "url": "assets/images/groom.webp",
      "offsetX": 0,
      "offsetY": 0,
      "scale": 1
    },
    "IMG_CODAU": {
      "url": "assets/images/bride.webp",
      "offsetX": 5,
      "offsetY": 16,
      "scale": 1.9500000000000008,
      "desktop": {
        "offsetX": 10,
        "offsetY": 26,
        "scale": 2.2
      }
    },
    "IMG_MOI": {
      "url": "assets/images/invitation.webp",
      "offsetX": 1,
      "offsetY": 23,
      "scale": 1,
      "desktop": {
        "offsetX": 0,
        "offsetY": 21,
        "scale": 1
      }
    },
    "IMG_KY": {
      "url": "assets/images/signature-backdrop.webp",
      "offsetX": 0,
      "offsetY": 0,
      "scale": 1
    },
    "IMG_XN": {
      "url": "assets/images/rsvp.webp",
      "offsetX": -7,
      "offsetY": 81,
      "scale": 1,
      "desktop": {
        "offsetX": -4,
        "offsetY": 93,
        "scale": 1
      }
    },
    "IMG_KET": {
      "url": "assets/images/thank-you.webp",
      "offsetX": 0,
      "offsetY": 0,
      "scale": 1,
      "desktop": {
        "offsetX": 9,
        "offsetY": 0,
        "scale": 1.05
      }
    },
    "ALBUM_SR_IMG_0": {
      "url": "assets/images/invitation.webp",
      "offsetX": 0,
      "offsetY": 0,
      "scale": 1,
      "borderRadius": 8,
      "borderWidth": 0,
      "borderColor": "#ffffff"
    },
    "ALBUM_SR_IMG_1": {
      "url": "assets/images/album-02.webp",
      "offsetX": 0,
      "offsetY": 0,
      "scale": 1,
      "borderRadius": 8,
      "borderWidth": 0,
      "borderColor": "#ffffff"
    },
    "ALBUM_SR_IMG_2": {
      "url": "assets/images/hero-couple.webp",
      "offsetX": 0,
      "offsetY": 0,
      "scale": 1,
      "borderRadius": 8,
      "borderWidth": 0,
      "borderColor": "#ffffff"
    },
    "ALBUM_SR_IMG_3": {
      "url": "assets/images/signature-backdrop.webp",
      "offsetX": 0,
      "offsetY": 0,
      "scale": 1,
      "borderRadius": 8,
      "borderWidth": 0,
      "borderColor": "#ffffff"
    },
    "ALBUM_SR_IMG_4": {
      "url": "assets/images/album-05.webp",
      "offsetX": 0,
      "offsetY": 0,
      "scale": 1,
      "borderRadius": 8,
      "borderWidth": 0,
      "borderColor": "#ffffff"
    },
    "ALBUM_SR_IMG_5": {
      "url": "assets/images/album-06.webp",
      "offsetX": 0,
      "offsetY": 0,
      "scale": 1,
      "borderRadius": 8,
      "borderWidth": 0,
      "borderColor": "#ffffff"
    },
    "ALBUM_SR_IMG_6": {
      "url": "assets/images/album-07.webp",
      "offsetX": 0,
      "offsetY": 0,
      "scale": 1,
      "borderRadius": 8,
      "borderWidth": 0,
      "borderColor": "#ffffff"
    },
    "ALBUM_SR_IMG_7": {
      "url": "assets/images/thank-you.webp",
      "offsetX": 0,
      "offsetY": 0,
      "scale": 1,
      "borderRadius": 8,
      "borderWidth": 0,
      "borderColor": "#ffffff"
    },
    "ALBUM_SR_IMG_8": {
      "url": "assets/images/rsvp.webp",
      "offsetX": 0,
      "offsetY": 0,
      "scale": 1,
      "borderRadius": 8,
      "borderWidth": 0,
      "borderColor": "#ffffff"
    },
    "ALBUM_SR_IMG_9": {
      "url": "assets/images/album-10.webp",
      "offsetX": 0,
      "offsetY": 0,
      "scale": 1,
      "borderRadius": 8,
      "borderWidth": 0,
      "borderColor": "#ffffff"
    }
  },
  "albumsV2": {
    "ALBUM_SR": {
      "layout": "coverflow",
      "cols": 2,
      "ratio": "2/3",
      "images": [
        "assets/images/invitation.webp",
        "assets/images/album-02.webp",
        "assets/images/hero-couple.webp",
        "assets/images/signature-backdrop.webp",
        "assets/images/album-05.webp",
        "assets/images/album-06.webp",
        "assets/images/album-07.webp",
        "assets/images/thank-you.webp",
        "assets/images/rsvp.webp",
        "assets/images/album-10.webp"
      ],
      "bgColor": "",
      "gapH": 8,
      "gapV": 8,
      "paddingH": 0,
      "paddingV": 0,
      "borderRadius": 8,
      "borderWidth": 0,
      "borderColor": "#ffffff",
      "shadow": 0,
      "imageScale": 100,
      "cylSpread": 112,
      "autoSpeed": 2
    }
  },
  "musicPlaylist": [
    {
      "url": "assets/audio/wedding-song.mp3",
      "name": "Wedding song",
      "startTime": 39.08608,
      "endTime": 177.664
    }
  ],
  "musicBtnColor": "#525252",
  "musicBtnIcon": "note",
  "dressCodeOn": true,
  "desktopMode": true,
  "autoScrollEnabled": false
};

// Guest name shown on the cover / invitation. Override per guest with ?n=Tên%20Khách in the URL.
window.GUEST_NAME = "Quý Khách";

// Countdown target and look (same values as the original "Đếm ngược" block).
window.WB_COUNTDOWN = {
    endTime: "2026-12-20T18:00:00+07:00",
    textColor: "#F4F6FD", numberColor: "#F4F6FD", labelColor: "#B3BBD6",
    bg: "rgba(6,9,22,0.55)", radius: 18
};

// Template-core configuration (from the original page; boQua = images that do not open in the viewer).
window.TMX_CAU_HINH = {
    phan: '.sr-phan', album: '#ALBUM_SR', vach: 'sr-vach', qr: '.tmx-qr', nghiLe: '.tmx-nghi-le',
    sapXep: { khung: '#srThiep', vach: '.sr-vach' },
    boQua: '.tmx-bo-qua, .ClientEditImage:not(.SEC-Album .ClientEditImage):not([id^=IMG_QR])'
};

// Signature pad settings (kyTen.js / readSignature.js read these globals).
var defaultUserTag = "weddingA1"; var colorSignature = "#F4F6FD"; var bgSignature = "#0B0F1F"; var sizeSignature = 18;
var _WB_SIG_BASE = "api/signature/";
