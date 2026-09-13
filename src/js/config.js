// Nguồn cấu hình duy nhất cho phần scrollytelling.
// URL được tính từ vị trí file này nên không phụ thuộc trang đang mở hay subpath khi deploy.
export const FRAME_COUNT = 97;
export const EAGER_FRAMES = 12; // Số frame tải trước khi hiện trang
export const MAX_DPR = 1.5; // Giới hạn mật độ điểm ảnh của canvas để tiết kiệm GPU

export const frameUrl = (index) =>
    new URL(`../../public/assets/frames/frame-${String(index).padStart(3, '0')}.webp`, import.meta.url).href;
