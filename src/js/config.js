// Nguồn cấu hình duy nhất cho phần scrollytelling.
// URL được tính từ vị trí file này nên không phụ thuộc trang đang mở hay subpath khi deploy.
// Bỏ các frame trước FIRST_FRAME vì hiệp sĩ bị trang giấy bên phải che mất.
// Đổi số này thì đổi cả ảnh tĩnh trong index.html (preload) và css/layout.css.
const FIRST_FRAME = 41;
const LAST_FRAME = 97;
export const FRAME_COUNT = LAST_FRAME - FIRST_FRAME + 1;
export const EAGER_FRAMES = 12; // Số frame tải trước khi hiện trang
export const MAX_DPR = 1.5; // Giới hạn mật độ điểm ảnh của canvas để tiết kiệm GPU

// index chạy từ 1 đến FRAME_COUNT
export const frameUrl = (index) =>
    new URL(`../../public/assets/frames/frame-${String(FIRST_FRAME + index - 1).padStart(3, '0')}.webp`, import.meta.url).href;
