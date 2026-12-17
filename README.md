# BTTRIENKHAIWEB - Backend API Trung tâm Đào tạo Tin học

Ứng dụng Backend xây dựng bằng **Node.js** và **Express** phục vụ bài tập `BTTRIENKHAIWEB.pdf`, sẵn sàng đẩy lên GitHub và triển khai lên Render.

## 1. Danh sách API

| STT | Chức năng | Method & Endpoint | Mô tả |
| :-: | :--- | :--- | :--- |
| - | Trang chủ API | `GET /` | Liệt kê thông tin và các endpoint hiện có |
| 1 | Kiểm tra trạng thái Server | `GET /health` | Trả về trạng thái `OK` và thời gian hiện tại |
| 2 | Lấy thông tin trung tâm | `GET /api/center` | Trả về tên, địa chỉ, số điện thoại, email liên hệ |
| 3 | Danh sách khóa học | `GET /api/courses` | Trả về toàn bộ khóa học; hỗ trợ lọc `?status=true` (đang mở) hoặc `?status=false` (đã đóng) |
| 4 | Chi tiết khóa học | `GET /api/courses/:id` | Tìm theo `id`; trả về `404` nếu không tồn tại, `400` nếu `id` không phải số nguyên dương |
| 5 | Tìm kiếm khóa học | `GET /api/courses/search?name=React` | Tìm theo tên khóa học không phân biệt chữ hoa/thường; trả về `404` nếu không có kết quả |

## 2. Chạy và kiểm thử trên máy (Local)

```bash
npm install
npm start
```

Server chạy mặc định ở địa chỉ `http://localhost:3000`.

### Kiểm thử bằng Postman
1. Mở Postman → **Import** → chọn file `BTTRIENKHAIWEB.postman_collection.json`.
2. Mặc định biến `baseUrl` là `http://localhost:3000` để test ở Local.
3. Sau khi deploy lên Render, vào tab **Variables** của Collection, đổi giá trị `baseUrl` thành URL Render (ví dụ `https://bt-trienkhai-web.onrender.com`, không có dấu `/` ở cuối) rồi chạy lại toàn bộ các request.

## 3. Đưa mã nguồn lên GitHub

Dự án đã được khởi tạo Git sẵn (`main`). Bạn chỉ cần:

1. Đăng nhập GitHub và tạo một Repository mới (chế độ **Public**, **không** tích chọn thêm README/.gitignore vì đã có sẵn).
2. Mở terminal tại thư mục `G:\Data\CNPMM\BTTRIENKHAIWEB` và chạy:

```bash
git remote add origin https://github.com/<tai-khoan-github>/<ten-repo>.git
git push -u origin main
```

## 4. Triển khai Backend lên Render

1. Đăng nhập vào [https://render.com](https://render.com) (có thể chọn đăng nhập bằng GitHub).
2. Chọn **New +** → **Web Service** → kết nối và chọn repository GitHub vừa đẩy lên.
3. Kiểm tra các thông số cấu hình:
   - **Language / Runtime:** `Node`
   - **Branch:** `main`
   - **Root Directory:** *(để trống)*
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free`
4. Nhấn **Deploy Web Service** và chờ trạng thái chuyển sang **Live**.
5. Dùng URL Render được cấp (dạng `https://<ten-service>.onrender.com`) để kiểm tra các API trực tiếp trên trình duyệt hoặc trong Postman.
