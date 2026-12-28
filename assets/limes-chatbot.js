/* LIMES Exam Web Chatbot Widget v1.4.0 — Khung chat lớn gấp 3 trên máy tính & toàn màn hình trên điện thoại */
(function () {
  'use strict';
  if (window.__LIMES_CHATBOT_LOADED__) return;
  window.__LIMES_CHATBOT_LOADED__ = true;

  var scriptEl = document.currentScript || document.querySelector('script[src*="limes-chatbot.js"]');
  var LEVEL = (scriptEl && scriptEl.getAttribute('data-level')) || (typeof window.TEST_LEVEL === 'string' ? window.TEST_LEVEL : 'Level');
  var LV_NUM = (LEVEL.match(/\d+/) || [''])[0] || '';
  var LV_CODE = LV_NUM ? 'LV' + LV_NUM : 'LV';
  var ZALO_URL = 'https://zalo.me/3283218464434473668';
  var HOTLINE_TEL = '0972972817';
  var HOTLINE_DISPLAY = '0972 972 817';
  var LOGO_URL = '../assets/favicon.png';

  function norm(s) {
    return String(s || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[đĐ]/g, 'd')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function nowTime() {
    var d = new Date();
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  function formatMsg(text) {
    return escHtml(text)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
      .replace(/\n/g, '<br>');
  }

  function getReply(raw) {
    var q = norm(raw);

    if (/so bao danh|sbd|cu phap|ma nhom|nhap thong tin/.test(q)) {
      return {
        text: 'Cú pháp **Số báo danh** của **' + LEVEL + '**:\n' +
          '• **' + LV_CODE + ' - Mã nhóm đại sứ - Họ và tên**\n' +
          '• Ví dụ: `' + LV_CODE + ' - DS01 - NGUYỄN VĂN AN`\n' +
          '• Lưu ý: các phần cách nhau bằng dấu gạch ngang có khoảng trắng hai bên (` - `), họ tên gõ **tiếng Việt có dấu đầy đủ** đúng như BTC đã gửi đầu buổi học.',
        zalo: false
      };
    }

    if (/e08|khong tim thay ho so|lech sdt|sai so dien thoai|doi so|086|khop ca so dien thoai/.test(q)) {
      return {
        text: '**Xử lý lỗi ' + LV_CODE.replace('LV', 'L') + '-E08 (Không tìm thấy hồ sơ khớp SĐT & Email):**\n' +
          '1. Kiểm tra lại xem lúc thi trước đó Quý học viên có gõ nhầm 1–2 chữ số điện thoại hoặc dùng Gmail khác không.\n' +
          '2. Nếu vẫn báo lỗi, bấm nút **"Báo lỗi cho BTC"** trên thông báo lỗi để lưu ảnh rồi gửi qua **Zalo OA của Viện** — hệ thống **tự động kiểm tra và đồng bộ lại SĐT/Email** cho Quý học viên ngay trong vài giây ạ!',
        zalo: true
      };
    }

    if (/e03|danh sach thanh vien|chua co trong danh sach|chua dang ky/.test(q)) {
      return {
        text: '**Xử lý lỗi ' + LV_CODE.replace('LV', 'L') + '-E03 (Chưa có trong danh sách thành viên):**\n' +
          '• Kiểm tra lại đúng **Số điện thoại 10 số** (bắt đầu bằng số `0`, không dấu cách) và **Gmail** đã đăng ký thành viên Viện.\n' +
          '• Nếu chắc chắn đã đăng ký thành viên nhưng vẫn báo E03, Quý học viên gửi ảnh lỗi qua **Zalo OA của Viện** để hệ thống đối chiếu và mở khóa ngay ạ.',
        zalo: true
      };
    }

    if (/e01|e10|mat mang|khong ket noi|quay mai|cham|server|may chu|timeout|treo/.test(q)) {
      return {
        text: '**Xử lý lỗi kết nối (E01 / E10):**\n' +
          '• **Yên tâm:** Thông tin đã nhập và bài đã làm **vẫn được giữ nguyên** trên trang.\n' +
          '• Kiểm tra lại Wi-Fi / 4G, đợi khoảng **30–60 giây** rồi bấm lại nút vừa thao tác.\n' +
          '• Nếu dùng trình duyệt mở trong Zalo/Facebook bị chậm, nên mở link trang thi bằng **Chrome** hoặc **Safari**.',
        zalo: false
      };
    }

    if (/e02|dong bai|het han|mo thi|chua mo/.test(q)) {
      return {
        text: '**Lỗi E02 (Bài thi hoặc hạn nộp đã đóng):**\n' +
          'Đợt thi/hạn nộp hiện đã đóng theo lịch của BTC. Quý học viên vui lòng nhắn **Zalo OA của Viện** kèm họ tên và số báo danh để BTC hỗ trợ kiểm tra lịch thi ạ.',
        zalo: true
      };
    }

    if (/video|nop video|2 link|link video|youtube|drive/.test(q)) {
      return {
        text: '**Hướng dẫn nộp 2 link video (Level 4):**\n' +
          '• Chuẩn bị sẵn 2 đường link video (YouTube chế độ Công khai/Không công khai hoặc Google Drive đã mở quyền **Bất kỳ ai có đường liên kết đều xem được**).\n' +
          '• Nhập đúng **SĐT** và **Gmail** đã dùng khi thi đạt Level 4.\n' +
          '• Nếu hệ thống báo `L4-E08` do lệch SĐT, gửi ảnh báo lỗi vào **Zalo OA của Viện** để hệ thống tự sửa tự động ngay ạ.',
        zalo: true
      };
    }

    if (/chung nhan|giay chung nhan|tra cuu|bang|ket qua|gui mail|email/.test(q)) {
      return {
        text: '**Nhận & tra cứu Giấy chứng nhận:**\n' +
          '• Kết quả và giấy chứng nhận bản mềm được gửi về đúng **Gmail** Quý học viên đã nhập (nhớ kiểm tra cả mục **Thư rác / Spam**).\n' +
          '• Để tra cứu tự động 24/7, Quý học viên nhắn **Số điện thoại đã đăng ký thi** vào **Zalo OA của Viện**, trợ lý sẽ xác minh Gmail và gửi thông tin chứng nhận ngay ạ.',
        zalo: true
      };
    }

    if (/dia chi|van phong|tru so|ha noi|thu duc|hcm/.test(q)) {
      return {
        text: '**Địa điểm Viện Nghiên Cứu Y Học Sự Sống (LIMES):**\n' +
          '• **Trụ sở chính:** 25 đường 37, KĐT Vạn Phúc, P. Hiệp Bình Phước, TP. Thủ Đức, TP. HCM.\n' +
          '• **Văn phòng Hà Nội:** 146 A4, KĐT Đại Kim, Q. Hoàng Mai, Hà Nội.',
        zalo: false
      };
    }

    if (/hotline|so dien thoai vien|lien he|goi dien|tu van|btc|ban to chuc|ho tro|zalo|nhan vien|nguoi that|e99|loi/.test(q)) {
      return {
        text: 'BTC luôn sẵn sàng hỗ trợ Quý học viên trực tiếp qua:\n' +
          '• **Hotline:** `0972 972 817` (bấm nút gọi màu đỏ cam bên ngoài hoặc gọi trực tiếp)\n' +
          '• **Zalo OA của Viện:** bấm nút bên dưới để nhắn ngay (nếu đang gặp lỗi kỹ thuật, hãy gửi kèm **ảnh báo lỗi** để hệ thống tự động chẩn đoán và sửa ngay ạ).',
        zalo: true
      };
    }

    return {
      text: 'Cảm ơn Quý học viên đã nhắn cho **Trợ lý Hệ thống thi LIMES (' + LEVEL + ')**.\n' +
        'Quý học viên có thể chọn nhanh chủ đề ở thanh gợi ý bên dưới (cú pháp SBD, xử lý lỗi E08/E03/E01, nộp video, tra cứu chứng nhận) hoặc bấm nút **Nhắn Zalo OA của Viện** để được hỗ trợ trực tiếp ạ.',
      zalo: true
    };
  }

  /* --------------------------- Premium Styles --------------------------- */
  var css = '' +
    '@keyframes lcbCallPulse{0%{box-shadow:0 0 0 0 rgba(242,68,35,.38),0 0 0 7px rgba(242,68,35,.16)}70%{box-shadow:0 0 0 12px rgba(242,68,35,0),0 0 0 16px rgba(242,68,35,0)}100%{box-shadow:0 0 0 0 rgba(242,68,35,0),0 0 0 7px rgba(242,68,35,.16)}}' +
    '@keyframes lcbFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}' +
    '#limes-cb-dock{position:fixed;right:20px;bottom:20px;z-index:9998;display:flex;flex-direction:column;align-items:flex-end;gap:14px;font-family:"Asap",Arial,sans-serif}' +
    '#limes-cb-dock[hidden]{display:none !important}' +
    '.lcb-fab-zalo{width:54px;height:54px;border-radius:50%;background:transparent;display:grid;place-items:center;' +
      'text-decoration:none;transition:transform .18s ease}' +
    '.lcb-fab-zalo:hover{transform:scale(1.09)}' +
    '.lcb-fab-zalo img{width:52px;height:52px;object-fit:contain;display:block;filter:drop-shadow(0 6px 14px rgba(0,104,255,.28))}' +
    '.lcb-fab-call{width:54px;height:54px;border-radius:50%;background:linear-gradient(145deg,#ff6a45 0%,#f24423 100%);color:#fff;' +
      'display:grid;place-items:center;text-decoration:none;box-shadow:0 0 0 7px rgba(242,68,35,.18),0 8px 20px rgba(242,68,35,.32);' +
      'animation:lcbCallPulse 2.2s infinite;transition:transform .18s ease}' +
    '.lcb-fab-call:hover{transform:scale(1.08)}' +
    '.lcb-chat-row{display:flex;align-items:center;gap:10px;background:transparent;border:0;padding:0;cursor:pointer;outline:none}' +
    '.lcb-chat-pill{position:relative;background:linear-gradient(90deg,#2541f5 0%,#6352f8 100%);color:#fff;' +
      'font:800 13.5px/1 "Asap",Arial,sans-serif;letter-spacing:.04em;padding:12px 18px;border-radius:12px;' +
      'box-shadow:0 8px 22px rgba(56,67,246,.34);transition:transform .18s ease,box-shadow .18s ease;animation:lcbFloat 3s ease-in-out infinite}' +
    '.lcb-chat-pill::after{content:"";position:absolute;right:-7px;top:50%;transform:translateY(-50%);' +
      'border-top:7px solid transparent;border-bottom:7px solid transparent;border-left:8px solid #6352f8}' +
    '.lcb-chat-row:hover .lcb-chat-pill{transform:translateX(-2px);box-shadow:0 12px 26px rgba(56,67,246,.44)}' +
    '.lcb-chat-circle{position:relative;width:56px;height:56px;border-radius:50%;' +
      'background:linear-gradient(145deg,#38b6ff 0%,#1C00CC 100%);padding:3px;' +
      'box-shadow:0 10px 26px rgba(28,0,204,.32);display:grid;place-items:center;transition:transform .18s ease}' +
    '.lcb-chat-row:hover .lcb-chat-circle{transform:scale(1.07)}' +
    '.lcb-chat-circle img{width:100%;height:100%;border-radius:50%;background:#fff;padding:3px;object-fit:contain;display:block}' +
    '.lcb-chat-circle .cb-dot{position:absolute;right:1px;bottom:1px;width:12px;height:12px;border-radius:50%;background:#22c55e;border:2.5px solid #fff}' +

    '#limes-cb-backdrop{position:fixed;inset:0;z-index:9998;background:rgba(10,32,64,.45);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);animation:lcbFade .2s ease}' +
    '#limes-cb-backdrop[hidden]{display:none !important}' +
    '@keyframes lcbFade{from{opacity:0}to{opacity:1}}' +
    '@keyframes lcbIn{from{opacity:0;transform:translate(-50%,-48%) scale(.96)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}' +
    '@keyframes lcbMsgIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}' +
    '@keyframes lcbBlink{0%,80%,100%{opacity:.25;transform:scale(.85)}40%{opacity:1;transform:scale(1)}}' +

    '#limes-cb-panel{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:9999;' +
      'width:min(860px,calc(100vw - 48px));height:min(760px,calc(100vh - 48px));' +
      'background:#fff;border-radius:24px;border:1px solid rgba(11,49,90,.14);' +
      'box-shadow:0 32px 84px rgba(8,32,68,.38),0 6px 20px rgba(11,49,90,.12);display:flex;flex-direction:column;overflow:hidden;' +
      'font-family:"Asap",Arial,sans-serif;animation:lcbIn .22s cubic-bezier(.22,1,.36,1)}' +
    '#limes-cb-panel[hidden]{display:none !important}' +

    '.lcb-head{background:linear-gradient(135deg,#0a2a52 0%,#0f3f74 60%,#154c8a 100%);color:#fff;padding:18px 24px;' +
      'display:flex;align-items:center;gap:14px;border-bottom:3px solid #D7AE4D;flex-shrink:0}' +
    '.lcb-head-logo{position:relative;flex-shrink:0}' +
    '.lcb-head-logo img{width:48px;height:48px;border-radius:50%;background:#fff;padding:3px;display:block;box-shadow:0 3px 12px rgba(0,0,0,.24)}' +
    '.lcb-head-logo i{position:absolute;right:0;bottom:0;width:13px;height:13px;border-radius:50%;background:#22c55e;border:2.5px solid #0d3666}' +
    '.lcb-title{flex:1;min-width:0}' +
    '.lcb-title b{display:block;font-size:19px;font-weight:800;line-height:1.25;letter-spacing:.01em}' +
    '.lcb-title small{display:flex;align-items:center;gap:8px;font-size:13.5px;color:#dbeafe;margin-top:4px;font-weight:500}' +
    '.lcb-badge{background:rgba(215,174,77,.22);color:#ffd76a;border:1px solid rgba(215,174,77,.5);border-radius:999px;padding:2px 10px;font-size:12.5px;font-weight:700}' +
    '.lcb-close{background:rgba(255,255,255,.14);color:#fff;border:1px solid rgba(255,255,255,.22);width:40px;height:40px;border-radius:50%;' +
      'cursor:pointer;display:grid;place-items:center;transition:background .15s ease,transform .15s ease;flex-shrink:0}' +
    '.lcb-close:hover{background:rgba(255,255,255,.26);transform:rotate(90deg)}' +

    '.lcb-body{flex:1;overflow-y:auto;padding:22px 26px 16px;background:linear-gradient(180deg,#f6faff 0%,#eef5fb 100%);' +
      'display:flex;flex-direction:column;gap:16px;scrollbar-width:thin;scrollbar-color:#bdd5ea transparent}' +
    '.lcb-body::-webkit-scrollbar{width:6px}' +
    '.lcb-body::-webkit-scrollbar-track{background:transparent}' +
    '.lcb-body::-webkit-scrollbar-thumb{background:#bdd5ea;border-radius:999px}' +
    '.lcb-body::-webkit-scrollbar-thumb:hover{background:#94badc}' +

    '.lcb-row{display:flex;align-items:flex-end;gap:10px;animation:lcbMsgIn .18s ease}' +
    '.lcb-row.user{justify-content:flex-end}' +
    '.lcb-av{width:34px;height:34px;border-radius:50%;background:#fff;padding:2.5px;border:1px solid #d5e6f5;flex-shrink:0;box-shadow:0 2px 6px rgba(11,49,90,.08)}' +
    '.lcb-col{display:flex;flex-direction:column;max-width:78%;min-width:0}' +
    '.lcb-row.user .lcb-col{align-items:flex-end}' +
    '.lcb-msg{padding:14px 18px;border-radius:18px;font-size:16.5px;line-height:1.65;word-wrap:break-word}' +
    '.lcb-row.bot .lcb-msg{background:#fff;color:#173454;border:1px solid #dcebf7;border-bottom-left-radius:6px;box-shadow:0 3px 10px rgba(11,49,90,.06)}' +
    '.lcb-row.user .lcb-msg{background:linear-gradient(135deg,#1C00CC 0%,#0875bc 100%);color:#fff;border-bottom-right-radius:6px;box-shadow:0 4px 14px rgba(28,0,204,.22)}' +
    '.lcb-msg code{background:#eef6fd;color:#0b315a;padding:2px 7px;border-radius:6px;font-size:14.5px;font-family:Consolas,monospace}' +
    '.lcb-msg a{color:#0875bc;font-weight:700;text-decoration:underline}' +
    '.lcb-row.user .lcb-msg a{color:#ffd76a}' +
    '.lcb-time{font-size:12px;color:#7b93ab;margin-top:4px;padding:0 4px}' +
    '.lcb-zalo-cta{display:inline-flex;align-items:center;gap:8px;margin-top:12px;background:linear-gradient(135deg,#0068ff 0%,#0052cc 100%);' +
      'color:#fff !important;text-decoration:none !important;padding:10px 18px;border-radius:999px;font-size:15px;font-weight:700;' +
      'box-shadow:0 5px 14px rgba(0,104,255,.26);transition:transform .15s ease}' +
    '.lcb-zalo-cta:hover{transform:translateY(-1px)}' +

    '.lcb-typing{display:inline-flex;align-items:center;gap:5px;padding:6px 2px}' +
    '.lcb-typing span{width:8px;height:8px;border-radius:50%;background:#0875bc;animation:lcbBlink 1.1s infinite ease-in-out}' +
    '.lcb-typing span:nth-child(2){animation-delay:.18s}' +
    '.lcb-typing span:nth-child(3){animation-delay:.36s}' +

    '.lcb-quick-wrap{background:#fff;border-top:1px solid #e4f0fa;padding:12px 22px 10px;flex-shrink:0}' +
    '.lcb-quick-lbl{font-size:12px;font-weight:700;color:#6c849c;text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px}' +
    '.lcb-quick{display:flex;flex-wrap:wrap;gap:8px}' +
    '.lcb-chip{flex:0 0 auto;background:#f0f7fe;color:#0b315a;border:1px solid #cce3f6;border-radius:999px;padding:8px 15px;' +
      'font:600 14.5px/1.2 "Asap",Arial,sans-serif;cursor:pointer;white-space:nowrap;transition:all .15s ease}' +
    '.lcb-chip:hover{background:#0b315a;color:#fff;border-color:#0b315a}' +

    '.lcb-form{display:flex;align-items:center;gap:10px;padding:14px 22px 16px;background:#fff;border-top:1px solid #edf4fa;flex-shrink:0}' +
    '.lcb-form input{flex:1;min-width:0;background:#f4f8fc;border:1.5px solid #d5e6f5;border-radius:999px;padding:12px 18px;' +
      'font:500 16px "Asap",Arial,sans-serif;color:#173454;outline:none;transition:border-color .15s,background .15s}' +
    '.lcb-form input:focus{background:#fff;border-color:#0875bc;box-shadow:0 0 0 3px rgba(8,117,188,.14)}' +
    '.lcb-send{background:linear-gradient(135deg,#1C00CC 0%,#0875bc 100%);color:#fff;border:0;width:46px;height:46px;border-radius:50%;' +
      'cursor:pointer;display:grid;place-items:center;flex-shrink:0;box-shadow:0 5px 14px rgba(28,0,204,.26);transition:transform .15s ease}' +
    '.lcb-send:hover{transform:scale(1.06)}' +
    '.lcb-send:active{transform:scale(.96)}' +

    '@media (max-width:768px){' +
      '#limes-cb-dock{right:12px;bottom:14px;gap:12px}' +
      '.lcb-fab-zalo,.lcb-fab-call{width:48px;height:48px}.lcb-fab-zalo img{width:46px;height:46px}' +
      '.lcb-chat-circle{width:50px;height:50px}.lcb-chat-pill{font-size:12.5px;padding:10px 14px}' +
      '@keyframes lcbIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}' +
      '#limes-cb-panel{left:0;top:0;right:0;bottom:0;transform:none;width:100vw;height:100vh;height:100dvh;max-width:100vw;max-height:100dvh;border-radius:0;border:0;box-shadow:none}' +
      '.lcb-head{padding:calc(12px + env(safe-area-inset-top,0px)) 16px 12px}' +
      '.lcb-head-logo img{width:42px;height:42px}.lcb-title b{font-size:16.5px}.lcb-title small{font-size:12.5px}' +
      '.lcb-body{padding:14px 14px 10px;gap:12px}.lcb-col{max-width:86%}.lcb-av{width:28px;height:28px}' +
      '.lcb-msg{padding:11px 14px;font-size:15.5px;line-height:1.58}' +
      '.lcb-quick-wrap{padding:9px 14px 7px}.lcb-quick{flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px;scrollbar-width:none}.lcb-quick::-webkit-scrollbar{display:none}' +
      '.lcb-chip{padding:7px 13px;font-size:13.5px}' +
      '.lcb-form{padding:10px 14px calc(12px + env(safe-area-inset-bottom,0px))}' +
      '.lcb-form input{padding:11px 16px;font-size:16px}.lcb-send{width:44px;height:44px}}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  /* --------------------------- DOM --------------------------- */
  var dock = document.createElement('div');
  dock.id = 'limes-cb-dock';
  dock.innerHTML =
    '<a class="lcb-fab-zalo" href="' + ZALO_URL + '" target="_blank" rel="noopener" aria-label="Nhắn Zalo OA Viện LIMES" title="Nhắn Zalo OA của Viện">' +
      '<img src="../assets/zalo.png" alt="Zalo">' +
    '</a>' +
    '<a class="lcb-fab-call" href="tel:' + HOTLINE_TEL + '" aria-label="Gọi Hotline ' + HOTLINE_DISPLAY + '" title="Hotline: ' + HOTLINE_DISPLAY + '">' +
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>' +
        '<path d="M14.05 2a9 9 0 0 1 8 7.94"/><path d="M14.05 6A5 5 0 0 1 18 10"/>' +
      '</svg>' +
    '</a>' +
    '<button type="button" class="lcb-chat-row" id="limes-cb-btn" aria-label="Mở Trợ lý hỗ trợ thi LIMES">' +
      '<span class="lcb-chat-pill">CHAT NGAY</span>' +
      '<span class="lcb-chat-circle"><img src="' + LOGO_URL + '" alt="LIMES"><i class="cb-dot" aria-hidden="true"></i></span>' +
    '</button>';

  var btn = dock.querySelector('#limes-cb-btn');

  var backdrop = document.createElement('div');
  backdrop.id = 'limes-cb-backdrop';
  backdrop.hidden = true;

  var panel = document.createElement('section');
  panel.id = 'limes-cb-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Trợ lý Hệ thống thi LIMES');
  panel.hidden = true;

  var quickItems = [
    { label: 'Cú pháp SBD', q: 'Cú pháp số báo danh' },
    { label: LV_NUM === '4' ? 'Lỗi L4-E08 / Lệch SĐT' : 'Lỗi E08 / Hồ sơ', q: 'Bị báo lỗi E08 không tìm thấy hồ sơ' },
    { label: 'Lỗi E03 / Thành viên', q: 'Lỗi E03 chưa có trong danh sách thành viên' },
    { label: 'Mất mạng / Quay mãi', q: 'Mất mạng không kết nối được E01 E10' }
  ];
  if (LV_NUM === '4') {
    quickItems.push({ label: 'Nộp 2 link video', q: 'Hướng dẫn nộp 2 link video Level 4' });
  } else {
    quickItems.push({ label: 'Nhận chứng nhận', q: 'Cách nhận và tra cứu giấy chứng nhận' });
  }
  quickItems.push({ label: 'Nhắn Zalo OA BTC', q: 'Gặp tư vấn viên Zalo OA' });

  panel.innerHTML =
    '<div class="lcb-head">' +
      '<div class="lcb-head-logo"><img src="' + LOGO_URL + '" alt="Logo LIMES"><i aria-hidden="true"></i></div>' +
      '<div class="lcb-title">' +
        '<b>Trợ lý Hệ thống thi LIMES</b>' +
        '<small><span>Trực tuyến 24/7</span><span class="lcb-badge">' + escHtml(LEVEL) + '</span></small>' +
      '</div>' +
      '<button type="button" class="lcb-close" id="lcbClose" aria-label="Thu gọn hộp thoại" title="Đóng">' +
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>' +
      '</button>' +
    '</div>' +
    '<div class="lcb-body" id="lcbBody" aria-live="polite"></div>' +
    '<div class="lcb-quick-wrap">' +
      '<div class="lcb-quick-lbl">Câu hỏi nhanh</div>' +
      '<div class="lcb-quick" id="lcbQuick"></div>' +
    '</div>' +
    '<form class="lcb-form" id="lcbForm">' +
      '<input type="text" id="lcbInput" placeholder="Nhập câu hỏi cần hỗ trợ..." autocomplete="off">' +
      '<button type="submit" class="lcb-send" aria-label="Gửi tin nhắn" title="Gửi">' +
        '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>' +
      '</button>' +
    '</form>';

  document.body.appendChild(dock);
  document.body.appendChild(backdrop);
  document.body.appendChild(panel);

  var bodyEl = panel.querySelector('#lcbBody');
  var quickEl = panel.querySelector('#lcbQuick');
  var formEl = panel.querySelector('#lcbForm');
  var inputEl = panel.querySelector('#lcbInput');
  var closeEl = panel.querySelector('#lcbClose');

  function addMessage(sender, text, showZalo) {
    var row = document.createElement('div');
    row.className = 'lcb-row ' + sender;
    var zaloHtml = showZalo
      ? '<br><a class="lcb-zalo-cta" href="' + ZALO_URL + '" target="_blank" rel="noopener">💬 Nhắn Zalo OA của Viện</a>'
      : '';
    var avatarHtml = sender === 'bot' ? '<img class="lcb-av" src="' + LOGO_URL + '" alt="">' : '';
    row.innerHTML =
      avatarHtml +
      '<div class="lcb-col">' +
        '<div class="lcb-msg">' + formatMsg(text) + zaloHtml + '</div>' +
        '<span class="lcb-time">' + nowTime() + '</span>' +
      '</div>';
    bodyEl.appendChild(row);
    bodyEl.scrollTop = bodyEl.scrollHeight;
  }

  function showTyping() {
    var row = document.createElement('div');
    row.className = 'lcb-row bot';
    row.innerHTML =
      '<img class="lcb-av" src="' + LOGO_URL + '" alt="">' +
      '<div class="lcb-col"><div class="lcb-msg"><div class="lcb-typing"><span></span><span></span><span></span></div></div></div>';
    bodyEl.appendChild(row);
    bodyEl.scrollTop = bodyEl.scrollHeight;
    return row;
  }

  addMessage(
    'bot',
    'Xin chào Quý học viên đang làm bài **' + LEVEL + '**!\nTrợ lý LIMES sẵn sàng hỗ trợ nhanh cú pháp SBD, xử lý mã lỗi (E01, E03, E08, E10), nộp video hoặc kết nối trực tiếp Zalo OA của Viện.',
    false
  );

  quickItems.forEach(function (item) {
    var c = document.createElement('button');
    c.type = 'button';
    c.className = 'lcb-chip';
    c.textContent = item.label;
    c.addEventListener('click', function () { ask(item.q); });
    quickEl.appendChild(c);
  });

  function ask(text) {
    var clean = String(text || '').trim();
    if (!clean) return;
    addMessage('user', clean, false);
    var res = getReply(clean);
    var typingRow = showTyping();
    setTimeout(function () {
      if (typingRow && typingRow.parentNode) typingRow.parentNode.removeChild(typingRow);
      addMessage('bot', res.text, res.zalo);
    }, 280);
  }

  var prevOverflow = '';
  function openChat() {
    backdrop.hidden = false;
    panel.hidden = false;
    dock.hidden = true;
    prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setTimeout(function () { inputEl.focus(); }, 60);
  }

  function closeChat() {
    backdrop.hidden = true;
    panel.hidden = true;
    dock.hidden = false;
    document.body.style.overflow = prevOverflow;
  }

  formEl.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = inputEl.value;
    inputEl.value = '';
    ask(v);
  });

  btn.addEventListener('click', openChat);
  closeEl.addEventListener('click', closeChat);
  backdrop.addEventListener('click', closeChat);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden) closeChat();
  });
})();
