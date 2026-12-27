# Svenska Hack

App học tiếng Thụy Điển bằng tiếng Việt, chạy trên trình duyệt. Không cần tài khoản, không cần API key.

## Ba lộ trình

| Lộ trình | Dài | Link mở thẳng |
|---|---|---|
| Mới bắt đầu, 9–13 tuổi | 14 tuần | thêm `?lt=k` vào cuối link |
| Đã nói được cơ bản, 13–17 tuổi | 12 tuần | thêm `?lt=t` vào cuối link |
| Người lớn đi làm | 17 tuần | thêm `?lt=w` vào cuối link |

Tiến độ lưu trên máy của từng người, không gửi đi đâu. Sao lưu và chuyển máy: Cài đặt > Sao lưu bằng file.

## Trong thư mục này

- `index.html`: toàn bộ app
- `a/`, `b/`: giọng đọc (gói thường `n*.mp3`, gói chậm `z*.mp3`) và danh mục `a/index.json`
- `sw.js`, `manifest.webmanifest`, `icons/`: cài lên màn hình chính và mở khi không có mạng

Giọng đọc tạo bằng Piper, giọng sv_SE-nst-medium (dữ liệu NST, KBLab, Thư viện Quốc gia Thụy Điển, CC0).
