# 🏡 TẠP CHÍ CẨM NANG NHÀ ĐẸP (WEBSITE DEMO 2026)

> **Chuyên trang tổng hợp kiến thức thiết kế nội thất, cẩm nang kiến trúc sinh thái và tư vấn phong thủy nhà ở khoa học.**

Dự án này là bộ demo giao diện website hoàn chỉnh (Front-End) được xây dựng theo phong cách hiện đại, sinh thái, sang trọng với các tông màu trắng ngà (`Ivory`), xanh lá nhạt và xanh lục bảo (`Emerald Deep/Main`), sử dụng chuẩn typeface sans-serif hỗ trợ đầy đủ tiếng Việt (**Plus Jakarta Sans**).

---

## 🛠️ 1. CÔNG NGHỆ SỬ DỤNG (TECH STACK)

- **HTML5 & Vanilla JavaScript (ES6+)**: Xử lý logic hiển thị, chuyển trang động, lọc dữ liệu và Slider Autoslide.
- **Tailwind CSS (CDN)**: Cấu hình bảng màu tùy biến (Design Tokens) linh hoạt.
- **FontAwesome 6 (CDN)**: Hệ thống Icon phong phú.
- **Plus Jakarta Sans (Google Fonts)**: Typeface sans-serif hiện đại, trẻ trung, hỗ trợ font tiếng Việt hoàn hảo.

---

## 📁 2. CẤU TRÚC THƯ MỤC & DANH SÁCH TRANG WEB

```text
E:/Cẩm nang nhà đẹp/
├── index.html                   # Trang chủ (5 Section tương ứng menu Header, Autoslide carousels)
├── tin-tuc.html                 # Trang Blog kiến thức (Dòng thời gian bài viết, bộ lọc Banner)
├── chuyen-muc.html              # Trang Tổng hợp danh mục chính (Directory cards)
├── chuyen-muc-chi-tiet.html     # Trang Chi tiết chuyên mục (Lưới 3 cột Full-width, bộ lọc chuyên mục con)
├── lookbook.html                # Trang Thư viện Lookbook không gian đẹp (Bộ lọc không gian phòng)
├── lookbook-chi-tiet.html       # Trang Lookbook Chi Tiết (Slider 1 ảnh lớn + dải thumbnail + thông số)
├── hoi-dap.html                 # Trang Tổng hợp Hỏi đáp (Thẻ bài viết Q&A 3 cột Full-width)
├── hoi-dap-chi-tiet.html        # Trang Hỏi Đáp Chi Tiết (Bài viết giải đáp từ KTS + Sidebar câu hỏi)
├── bai-viet.html                # Trang Bài viết chi tiết (Nội dung bài viết + Sidebar liên quan)
├── lien-he.html                 # Trang Liên hệ (Thông tin tòa soạn, Form tư vấn, Google Maps)
├── styles.css                   # Custom CSS, hiệu ứng chuyển trang, font-family
├── data/
│   ├── site-data.js             # Dữ liệu cấu hình chung của website
│   └── blog-data.js             # Dữ liệu bài viết, chuyên mục, bộ sưu tập Lookbook & câu hỏi Q&A
└── README.md                    # Tài liệu hướng dẫn & bàn giao dự án
```

---

## ✨ 3. CÁC TÍNH NĂNG NỔI BẬT

### 1. Menu Điều Hướng Header 2 Cấp (2-Level Dropdown Navigation)
- **Click vào "Chuyên mục"**: Dẫn tới trang tổng hợp tất cả các danh mục (`chuyen-muc.html`).
- **Hover vào "Chuyên mục"**: Thả xuống danh sách Chuyên mục cấp 0 (*Trang trí nội thất*, *Thiết kế & Xây dựng*, *Phong thủy khoa học*, *Không gian sống xanh*...).
- **Hover vào Chuyên mục cấp 0**: Hiện bảng phụ bên cạnh (Flyout sub-menu) liệt kê các Chuyên mục con cấp 1 (*Phòng khách*, *Phòng ngủ*, *Bếp ăn*...). Click vào sẽ mở `chuyen-muc-chi-tiet.html?cat=...&subcat=...` với nút bấm bộ lọc tương ứng **được chọn sẵn**.

### 2. Trang Chủ Động (`index.html`)
- **Autoslide theo nhóm 3-4 bài**: Các section *Bài viết mới nhất*, *Lookbook không gian đẹp*, và *Tư vấn hỏi đáp* tự động chuyển slide theo nhóm 3-4 bài viết/ảnh tiếp theo mỗi 4-6 giây.
- **Nút "Xem tất cả / Xem thêm"**: Nằm cùng hàng tiêu đề căn mép phải (`flex items-end justify-between`) dẫn thẳng tới các trang chức năng tương ứng.

### 3. Bộ Lọc Chuyên Mục Tức Thì Trên Banner Header
- Các trang `tin-tuc.html`, `lookbook.html`, và `chuyen-muc-chi-tiet.html` tích hợp thanh nút bấm bộ lọc ngay bên trong khu vực **Banner tiêu đề**. Người đọc có thể bấm chọn lọc bài viết ngay lập tức bằng JavaScript không nạp lại trang.

### 4. Layout 3 Cột Full-Width Không Sidebar
- Các trang danh sách (`tin-tuc.html`, `chuyen-muc-chi-tiet.html`, `hoi-dap.html`) đều sử dụng giao diện Full-width 3 cột rộng rãi.
- **Duy nhất** các trang chi tiết bài viết (`bai-viet.html`, `hoi-dap-chi-tiet.html`) giữ cột **Sidebar (Thanh bên)** để gợi ý bài viết/câu hỏi liên quan.

### 5. Bộ Xem Ảnh Lookbook Chi Tiết (`lookbook-chi-tiet.html`)
- Khung hiển thị 1 ảnh lớn góc nhìn rộng kèm nút Prev/Next.
- Dải ảnh nhỏ (Thumbnails strip) phía dưới cho phép click chuyển đổi ảnh tức thì.
- Bảng thông số phong cách thiết kế (Japandi, Biophilic...), diện tích, vật liệu và khối gợi ý các bộ Lookbook khác ở chân trang.

---

## 🚀 4. HƯỚNG DẪN CHẠY VÀ THỬ NGHIỆM TẠI LOCALHOST

Không cần cài đặt thư viện Node.js phức tạp, bạn có thể chạy website trực tiếp bằng bất kỳ công cụ Web Server nào:

### Cách 1: Chạy bằng `npx serve` (Khuyên dùng)
Mở cửa sổ Terminal/Command Prompt tại thư mục dự án và chạy:
```bash
npx serve
```
Mở trình duyệt truy cập: `http://localhost:3000`

### Cách 2: Sử dụng Extension "Live Server" trên VS Code
1. Mở thư mục `Cẩm nang nhà đẹp` trong VS Code.
2. Click chuột phải vào tệp `index.html` chọn **Open with Live Server**.

---

## 📝 5. LƯU Ý KHI PHÁT TRIỂN & BẢO TRÌ (DEVELOPMENT NOTES)

1. **Quản lý dữ liệu**:
   - Mọi dữ liệu bài viết, chuyên mục, danh sách Lookbook và câu hỏi Q&A được lưu trữ tập trung tại file JavaScript `data/blog-data.js`. Khi muốn thêm bài viết hoặc chuyên mục mới, chỉ cần khai báo thêm object trong mảng `window.BlogData` hoặc `window.BlogCategories`.
2. **Tùy biến Style & Màu sắc**:
   - Bảng màu chủ đạo bao gồm: `#fcfbf7` (`bg-ivory`), `#022c22` (`emeraldDeep`), `#047857` (`emeraldMain`), `#f0fdf4` (`emeraldLight`). Tất cả đã được cấu hình trong `tailwind.config` của từng file HTML.

---

*Bản quyền thuộc về Ban Biên Tập Cẩm Nang Nhà Đẹp © 2026.*
