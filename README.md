# PWA Tra Cứu Tháng Sinh

## Nội dung
- `index.html`: giao diện ứng dụng.
- `styles.css`: toàn bộ CSS tách riêng.
- `app.js`: mã nghiệp vụ gốc được tách từ HTML người dùng cung cấp.
- `pwa-register.js`: đăng ký Service Worker, kiểm tra cập nhật (tự động + nút thủ công) và hiển thị thông báo.
- `sw.js`: lưu bộ khung ứng dụng để chạy offline và quản lý kích hoạt phiên bản mới.
- `manifest.webmanifest`: cấu hình cài đặt PWA.
- `icons/`: biểu tượng ứng dụng.


## Footer bản quyền
Footer hiện hiển thị tên ứng dụng, mô tả ngắn, số hỗ trợ **0918 323 458** (gọi điện) và liên kết Zalo. Năm bản quyền tự cập nhật theo năm hiện tại. Trang tham chiếu không công khai địa chỉ thực tế nên gói này không tự thêm địa chỉ. Nếu cần hiển thị địa chỉ văn phòng, hãy bổ sung địa chỉ chính xác vào phần `site-footer` trong `index.html`.

## Triển khai lên hosting HTTPS
1. Giải nén gói ZIP trên máy tính.
2. Tải **toàn bộ nội dung bên trong thư mục** `pwa-tra-cuu-thang-sinh/` lên thư mục gốc website (hoặc một thư mục con riêng) qua File Manager/FTP.
3. Đảm bảo website được phục vụ qua HTTPS. Service Worker không hoạt động trên HTTP thông thường (ngoại lệ localhost).
4. Mở URL `https://tenmien-cua-ban/` và tải lại một lần. Trình duyệt sẽ đăng ký Service Worker.
5. Trên điện thoại, chọn “Thêm vào màn hình chính” / “Install app” nếu trình duyệt hỗ trợ.

## Phát hành phiên bản mới
Mỗi lần cập nhật:
1. Sửa `app.js`, `styles.css` hoặc `index.html`.
2. Trong `sw.js`, chỉ đổi **một dòng** `const VERSION = "1.0.3";` sang số mới (ví dụ `"1.0.4"`). Số này tự động dùng làm tên cache, số phiên bản ở chân trang và trong thông báo cập nhật.
3. Đẩy/tải toàn bộ tệp lên hosting.
4. Người dùng sẽ nhận thông báo "Có phiên bản mới" khi: mở ứng dụng, quay lại ứng dụng từ nền, có mạng trở lại, hoặc bấm **Kiểm tra cập nhật** ở chân trang (kết quả hiện ngay: "đang dùng bản mới nhất" / "có phiên bản mới" / "không có mạng").
5. “Cập nhật ngay” kích hoạt worker mới và tải lại trang; “Để sau” giữ phiên bản đang chạy, thông báo sẽ hiện lại ở lần kiểm tra sau.

## Lưu ý vận hành
- Không xóa hoặc đổi tên các tệp đang được liệt kê trong `APP_SHELL` nếu chưa sửa danh sách trong `sw.js`.
- Để tránh trình duyệt giữ `sw.js` cũ, cấu hình hosting trả `Cache-Control: no-cache` cho `sw.js` (hoặc tắt cache cho riêng tệp này).
- Nếu ứng dụng đặt trong thư mục con, các đường dẫn tương đối hiện tại vẫn dùng được khi toàn bộ thư mục được triển khai cùng nhau.
- Kiểm thử offline: mở ứng dụng online ít nhất một lần để Service Worker cài cache hoàn tất, sau đó bật chế độ máy bay và mở lại ứng dụng.
- Bản gốc có các công thức tra cứu lịch/tuổi theo phương pháp được cài sẵn; PWA chỉ đóng gói và bổ sung khả năng offline/cập nhật, không xác nhận tính khoa học hay độ chính xác y khoa của dự đoán giới tính.
