/*
 * Địa chỉ nơi lưu dữ liệu khách gửi. Để trống ('') thì phần đó chỉ lưu tạm trong trình duyệt của khách.
 *   signatures: Cloudflare Worker lưu chữ ký (vd 'https://thiep-cuoi-api.ten-ban.workers.dev')
 *   sheet:      Google Apps Script của Google Sheet, lưu Xác nhận tham dự và Lời chúc
 *               (vd 'https://script.google.com/macros/s/AKfy.../exec')
 */
window.WEDDING_API = {
    signatures: 'https://thiep-cuoi-api.haan9xct.workers.dev',
    sheet: 'https://script.google.com/macros/s/AKfycbzQRe-8_IOQF-8A3VqDfGPVmFwI2ihShLXLX-EnFKAfvb_WfcWkJwpSHE8JkQgimauW/exec'
};
