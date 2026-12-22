# Hệ thống thi tốt nghiệp – Viện Nghiên Cứu Y Học Sự Sống (GitHub Pages)

Trang thi Level 1 → 6 chạy trên **GitHub Pages**, máy chủ vẫn là **Apps Script hiện tại** và dữ liệu vẫn ghi vào **các Google Sheet cũ**.
Trang thi trên Google Sites **giữ nguyên, chạy song song**: hai đường vào cùng gọi một máy chủ Apps Script nên không xung đột dữ liệu.

```
Học viên ──► GitHub Pages (trang này) ─┐
                                       ├──► Apps Script Level X ──► Google Sheet kết quả Level X (giữ nguyên)
Học viên ──► Google Sites (trang cũ) ──┘                       └──► Email, Zalo OA, Quản trị trung tâm (giữ nguyên)
```

## Cấu trúc
| Đường dẫn | Nội dung |
|---|---|
| `src/level-1.html` … `src/level-6.html` | Mã trang thi (bản v2.4.0), dòng `SCRIPT_URL` để chỗ trống `__LIMES_SCRIPT_URL__` |
| `config/script-urls.json` | **Đường link Web App /exec của từng Level** – chỉ cần sửa tệp này |
| `tools/build.py` | Dựng thư mục `_site` (gắn đường link vào trang thi + tạo trang chủ) |
| `tools/index.template.html` | Trang chủ chọn Level, tự kiểm tra máy chủ từng Level |
| `assets/` | Logo Viện, logo Zalo |
| `.github/workflows/pages.yml` | Tự dựng và đăng lên GitHub Pages mỗi lần có thay đổi |

## Không đưa lên kho này
Kho này **công khai** (GitHub Pages miễn phí yêu cầu kho công khai). Vì vậy **không** đưa lên đây:
mã Apps Script (`Backend_Level_X.gs` – có đáp án), dữ liệu học viên, tệp xuất từ Google Sheet, mật khẩu, khóa API, RELAY_KEY.
Mã Apps Script và gói lưu trữ đầy đủ để ở Google Drive hoặc một kho GitHub **riêng tư**.

## Thêm / đổi đường link máy chủ một Level
1. Apps Script của Level → **Triển khai → Quản lý các bản triển khai** → sao chép **URL ứng dụng web** (đuôi `/exec`).
2. GitHub → mở `config/script-urls.json` → bấm bút chì → dán vào đúng dòng `levelX` → **Commit changes**.
3. Khoảng 1–2 phút sau trang tự cập nhật (xem tab **Actions**: dấu ✓ xanh là xong).

## Cập nhật trang thi bản mới
Thay `src/level-X.html` bằng tệp `TrangThi_Level_X.html` mới, sửa dòng `const SCRIPT_URL = "…";` thành
`const SCRIPT_URL = "__LIMES_SCRIPT_URL__";` (công cụ dựng sẽ báo lỗi nếu quên), rồi Commit.

## Chạy thử trên máy
```
python3 tools/build.py
```
Mở `_site/index.html` bằng trình duyệt.
