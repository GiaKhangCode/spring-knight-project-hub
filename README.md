# Project Hub – Nhóm Kỵ Sĩ Mùa Xuân

Trang tổng hợp dự án của nhóm. HTML/CSS/ES modules thuần, không cần build.

## Chạy thử
```
npm run dev      # hoặc: python -m http.server 8000
```
Mở http://localhost:8000. Không mở bằng `file://` vì ES modules sẽ bị chặn.

## Cấu trúc
- `src/index.html` – trang chủ (scrollytelling), `src/projects/` – trang từng dự án
  - `src/projects/uit-sql.html` – UIT-SQL (mini project), `src/projects/isql.html` – iSQL (dự án chính)
- `src/assets/uit-sql/` – ảnh mockup giao diện dùng trong trang UIT-SQL
- `src/js/config.js` – số frame và đường dẫn frame (sửa ở đây duy nhất)
- `public/assets/frames/` – frame `frame-NNN.webp`
- `tools/img-processing/frames_to_webp.py` – tạo WebP từ PNG gốc (`npm run frames`)
  - PNG gốc (`ezgif-frame-NNN.png`, khoảng 114MB) chỉ giữ ở máy, không đưa lên git (xem `.gitignore`); repo chỉ chứa bản `.webp`.
