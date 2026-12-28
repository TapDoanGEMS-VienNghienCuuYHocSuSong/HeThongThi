/* LIMES Exam Web Chatbot Widget v1.0.0 — Hỗ trợ học viên trực tiếp trên trang thi Level 1–4 */
(function () {
  'use strict';
  if (window.__LIMES_CHATBOT_LOADED__) return;
  window.__LIMES_CHATBOT_LOADED__ = true;

  var scriptEl = document.currentScript || document.querySelector('script[src*="limes-chatbot.js"]');
  var LEVEL = (scriptEl && scriptEl.getAttribute('data-level')) || (typeof window.TEST_LEVEL === 'string' ? window.TEST_LEVEL : 'Level');
  var LV_NUM = (LEVEL.match(/\d+/) || [''])[0] || '';
  var LV_CODE = LV_NUM ? 'LV' + LV_NUM : 'LV';
  var ZALO_URL = 'https://zalo.me/3283218464434473668';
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

  function formatMsg(text) {
    var html = escHtml(text)
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
      .replace(/\n/g, '<br>');
    return html;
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

    if (/tu van|btc|ban to chuc|ho tro|zalo|nhan vien|nguoi that|e99|loi/.test(q)) {
      return {
        text: 'BTC luôn sẵn sàng hỗ trợ Quý học viên trực tiếp qua **Zalo OA của Viện**.\n' +
          'Quý học viên bấm nút bên dưới để nhắn ngay (nếu đang gặp lỗi kỹ thuật, hãy gửi kèm **ảnh báo lỗi** để hệ thống tự động chẩn đoán và sửa ngay ạ).',
        zalo: true
      };
    }

    return {
      text: 'Cảm ơn Quý học viên đã nhắn cho **Trợ lý Hệ thống thi LIMES (' + LEVEL + ')**.\n' +
        'Quý học viên có thể chọn nhanh chủ đề bên dưới (cú pháp SBD, xử lý lỗi E08/E03/E01, nộp video, tra cứu chứng nhận) hoặc bấm nút **Nhắn Zalo OA của Viện** để được trợ lý Zalo & BTC hỗ trợ trực tiếp ạ.',
      zalo: true
    };
  }

  /* --------------------------- Styles --------------------------- */
  var css = '' +
    '#limes-cb-btn{position:fixed;right:18px;bottom:18px;z-index:9998;display:inline-flex;align-items:center;gap:9px;' +
      'background:linear-gradient(135deg,#1C00CC 0%,#0875bc 100%);color:#fff;border:2px solid #D7AE4D;' +
      'border-radius:999px;padding:7px 15px 7px 8px;font:700 14px/1 "Asap",Arial,sans-serif;' +
      'box-shadow:0 10px 28px rgba(11,49,90,.28);cursor:pointer;transition:transform .18s ease,box-shadow .18s ease}' +
    '#limes-cb-btn:hover{transform:translateY(-2px);box-shadow:0 14px 32px rgba(11,49,90,.36)}' +
    '#limes-cb-btn img{width:34px;height:34px;border-radius:50%;background:#fff;padding:2px;object-fit:contain}' +
    '#limes-cb-btn .cb-dot{position:absolute;top:2px;right:4px;width:10px;height:10px;border-radius:50%;background:#2ecc71;border:2px solid #fff}' +
    '#limes-cb-panel{position:fixed;right:18px;bottom:78px;z-index:9999;width:368px;max-width:calc(100vw - 24px);' +
      'height:520px;max-height:calc(100vh - 104px);background:#fff;border-radius:20px;border:1px solid #cde4f5;' +
      'box-shadow:0 20px 50px rgba(11,49,90,.28);display:flex;flex-direction:column;overflow:hidden;' +
      'font-family:"Asap",Arial,sans-serif;transform-origin:bottom right;transition:opacity .18s ease,transform .18s ease}' +
    '#limes-cb-panel[hidden]{display:none}' +
    '.lcb-head{background:linear-gradient(135deg,#0f3f74 0%,#0b315a 100%);color:#fff;padding:12px 14px;' +
      'display:flex;align-items:center;gap:10px;border-bottom:3px solid #D7AE4D}' +
    '.lcb-head img{width:38px;height:38px;border-radius:50%;background:#fff;padding:2px;flex-shrink:0}' +
    '.lcb-title{flex:1;min-width:0}.lcb-title b{display:block;font-size:15px;line-height:1.25}' +
    '.lcb-title small{display:block;font-size:12px;color:#ffd76a;margin-top:2px}' +
    '.lcb-close{background:rgba(255,255,255,.15);color:#fff;border:0;width:30px;height:30px;border-radius:50%;' +
      'font-size:18px;line-height:1;cursor:pointer;display:grid;place-items:center}' +
    '.lcb-close:hover{background:rgba(255,255,255,.28)}' +
    '.lcb-body{flex:1;overflow-y:auto;padding:12px;background:#f4f9fd;display:flex;flex-direction:column;gap:10px}' +
    '.lcb-msg{max-width:88%;padding:10px 12px;border-radius:14px;font-size:14px;line-height:1.5;word-wrap:break-word}' +
    '.lcb-msg.bot{align-self:flex-start;background:#fff;color:#173454;border:1px solid #d5eaf6;border-bottom-left-radius:4px}' +
    '.lcb-msg.user{align-self:flex-end;background:#1C00CC;color:#fff;border-bottom-right-radius:4px}' +
    '.lcb-msg a{color:#0875bc;font-weight:700;text-decoration:underline}' +
    '.lcb-msg.user a{color:#ffd76a}' +
    '.lcb-zalo-cta{display:inline-flex;align-items:center;gap:6px;margin-top:8px;background:#0068ff;color:#fff !important;' +
      'text-decoration:none !important;padding:7px 12px;border-radius:999px;font-size:13px;font-weight:700}' +
    '.lcb-zalo-cta:hover{background:#0053cc}' +
    '.lcb-quick{padding:8px 10px;background:#fff;border-top:1px solid #e1eff9;display:flex;flex-wrap:wrap;gap:6px}' +
    '.lcb-chip{background:#ecf8ff;color:#0b315a;border:1px solid #bde0f5;border-radius:999px;padding:5px 10px;' +
      'font:600 12.5px/1.2 "Asap",Arial,sans-serif;cursor:pointer;transition:background .15s}' +
    '.lcb-chip:hover{background:#d4eefc}' +
    '.lcb-form{display:flex;gap:6px;padding:9px 10px;background:#fff;border-top:1px solid #e1eff9}' +
    '.lcb-form input{flex:1;min-width:0;border:1px solid #c3dced;border-radius:999px;padding:8px 13px;' +
      'font:500 14px "Asap",Arial,sans-serif;color:#173454;outline:none}' +
    '.lcb-form input:focus{border-color:#0875bc;box-shadow:0 0 0 2px rgba(8,117,188,.15)}' +
    '.lcb-form button{background:#1C00CC;color:#fff;border:0;border-radius:999px;padding:0 15px;' +
      'font:700 13.5px "Asap",Arial,sans-serif;cursor:pointer}' +
    '.lcb-form button:hover{background:#0875bc}' +
    '@media (max-width:480px){#limes-cb-btn{right:12px;bottom:12px;padding:6px 12px 6px 6px;font-size:13px}' +
      '#limes-cb-panel{right:10px;left:10px;bottom:68px;width:auto;max-width:none;height:72vh}}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  /* --------------------------- DOM --------------------------- */
  var btn = document.createElement('button');
  btn.id = 'limes-cb-btn';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Mở Trợ lý hỗ trợ thi LIMES');
  btn.innerHTML = '<img src="' + LOGO_URL + '" alt="LIMES"><span>Trợ lý LIMES</span><i class="cb-dot" aria-hidden="true"></i>';

  var panel = document.createElement('section');
  panel.id = 'limes-cb-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Trợ lý Hệ thống thi LIMES');
  panel.hidden = true;

  var quickItems = [
    { label: 'Cú pháp Số báo danh', q: 'Cú pháp số báo danh' },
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
      '<img src="' + LOGO_URL + '" alt="Logo LIMES">' +
      '<div class="lcb-title"><b>Trợ lý Hệ thống thi LIMES</b><small>Hỗ trợ trực tuyến · ' + escHtml(LEVEL) + '</small></div>' +
      '<button type="button" class="lcb-close" id="lcbClose" aria-label="Đóng">×</button>' +
    '</div>' +
    '<div class="lcb-body" id="lcbBody" aria-live="polite"></div>' +
    '<div class="lcb-quick" id="lcbQuick"></div>' +
    '<form class="lcb-form" id="lcbForm">' +
      '<input type="text" id="lcbInput" placeholder="Nhập câu hỏi (vd: lỗi E08, SBD, chứng nhận)..." autocomplete="off">' +
      '<button type="submit">Gửi</button>' +
    '</form>';

  document.body.appendChild(btn);
  document.body.appendChild(panel);

  var bodyEl = panel.querySelector('#lcbBody');
  var quickEl = panel.querySelector('#lcbQuick');
  var formEl = panel.querySelector('#lcbForm');
  var inputEl = panel.querySelector('#lcbInput');
  var closeEl = panel.querySelector('#lcbClose');

  function addMessage(sender, text, showZalo) {
    var div = document.createElement('div');
    div.className = 'lcb-msg ' + sender;
    div.innerHTML = formatMsg(text) + (showZalo
      ? '<br><a class="lcb-zalo-cta" href="' + ZALO_URL + '" target="_blank" rel="noopener">💬 Nhắn Zalo OA của Viện</a>'
      : '');
    bodyEl.appendChild(div);
    bodyEl.scrollTop = bodyEl.scrollHeight;
  }

  addMessage(
    'bot',
    'Xin chào Quý học viên đang làm bài **' + LEVEL + '**!\nTrợ lý LIMES có thể giải đáp nhanh cú pháp SBD, xử lý mã lỗi (E01, E03, E08, E10), nộp video hoặc kết nối trực tiếp Zalo OA của Viện.',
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
    setTimeout(function () {
      addMessage('bot', res.text, res.zalo);
    }, 180);
  }

  formEl.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = inputEl.value;
    inputEl.value = '';
    ask(v);
  });

  btn.addEventListener('click', function () {
    panel.hidden = !panel.hidden;
    if (!panel.hidden) inputEl.focus();
  });

  closeEl.addEventListener('click', function () {
    panel.hidden = true;
  });
})();
