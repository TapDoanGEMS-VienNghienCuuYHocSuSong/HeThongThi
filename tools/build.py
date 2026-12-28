# -*- coding: utf-8 -*-
"""Dựng thư mục _site cho GitHub Pages.

- Lấy 6 trang thi trong src/ và gắn đường link Apps Script (Web App /exec) từ config/script-urls.json.
- Level chưa có đường link: trang thi vẫn được dựng nhưng tự báo "chưa cấu hình", trang chủ ghi "Chưa mở".
- Tạo trang chủ index.html có danh sách 6 Level, trạng thái mở/đóng kiểm tra trực tiếp từ Apps Script.

Chạy thử trên máy:  python3 tools/build.py   → mở _site/index.html
GitHub Actions chạy lệnh này mỗi lần có thay đổi trên nhánh main.
"""
import json, os, re, shutil, sys, html as H

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, '_site')
URL_RE = re.compile(r'^https://script\.google\.com/macros/s/[A-Za-z0-9_-]+/exec$')
PLACEHOLDER = '__LIMES_SCRIPT_URL__'


def fail(msg):
    print('LỖI: ' + msg)
    sys.exit(1)


def main():
    cfg = json.load(open(os.path.join(ROOT, 'config', 'script-urls.json'), encoding='utf-8'))
    if os.path.isdir(SITE):
        shutil.rmtree(SITE)
    os.makedirs(SITE)
    shutil.copytree(os.path.join(ROOT, 'assets'), os.path.join(SITE, 'assets'))
    levels = []
    for n in range(1, 7):
        url = str(cfg.get('level%d' % n, '') or '').strip()
        if url and not URL_RE.match(url):
            fail('config/script-urls.json: level%d không phải đường link Web App dạng https://script.google.com/macros/s/…/exec' % n)
        src = open(os.path.join(ROOT, 'src', 'level-%d.html' % n), encoding='utf-8').read()
        if src.count(PLACEHOLDER) != 1:
            fail('src/level-%d.html phải có đúng một dòng const SCRIPT_URL = "%s";' % (n, PLACEHOLDER))
        # Chưa có đường link → để chỗ trống mẫu cũ, trang thi tự nhận biết là "chưa cấu hình".
        page = src.replace(PLACEHOLDER, url or 'https://script.google.com/macros/s/THAY_MA_DEPLOY_LEVEL_%d/exec' % n)
        # Chèn favicon logo Viện cho tất cả các trang thi (Level 1–6)
        favicon_tags = '  <link rel="icon" type="image/png" href="../assets/favicon.png">\n  <link rel="apple-touch-icon" href="../assets/favicon.png">\n'
        if 'rel="icon"' not in page:
            page = page.replace('</head>', favicon_tags + '</head>', 1)
        # Chèn Chatbot Trợ lý LIMES trên giao diện web của các trang thi Level 1, 2, 3, 4
        if n in (1, 2, 3, 4) and 'limes-chatbot.js' not in page:
            chatbot_tag = '  <script src="../assets/limes-chatbot.js?v=2.3" data-level="Level %d" defer></script>\n' % n
            page = page.replace('</body>', chatbot_tag + '</body>', 1)
        course = re.search(r'<header class="hero">.*?<h2>(.*?)</h2>', page, re.S)
        os.makedirs(os.path.join(SITE, 'level-%d' % n))
        open(os.path.join(SITE, 'level-%d' % n, 'index.html'), 'w', encoding='utf-8').write(page)
        levels.append({'n': n, 'url': url, 'course': re.sub(r'<[^>]+>', '', course.group(1)).strip() if course else ''})
    index = open(os.path.join(ROOT, 'tools', 'index.template.html'), encoding='utf-8').read()
    index = index.replace('/*__LEVELS__*/[]', json.dumps(levels, ensure_ascii=False))
    open(os.path.join(SITE, 'index.html'), 'w', encoding='utf-8').write(index)
    open(os.path.join(SITE, '404.html'), 'w', encoding='utf-8').write(
        '<!doctype html><meta charset="utf-8"><link rel="icon" type="image/png" href="assets/favicon.png"><meta http-equiv="refresh" content="0;url=./"><title>Chuyển về trang chủ</title>'
        '<a href="./">Về trang chủ hệ thống thi</a>')
    open(os.path.join(SITE, '.nojekyll'), 'w').write('')
    for lv in levels:
        print('Level %d: %s' % (lv['n'], 'ĐÃ GẮN máy chủ' if lv['url'] else 'chưa có đường link (Chưa mở)'))
    print('Xong: ' + SITE)


if __name__ == '__main__':
    main()
