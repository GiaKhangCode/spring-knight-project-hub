import { frameUrl } from '../config.js';

const loadImage = (src) =>
    new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null); // Frame lỗi không được chặn cả trang
        img.src = src;
    });

/**
 * Tải `eager` frame đầu (báo tiến độ), trả về mảng `frames` được lấp dần ở nền.
 * Frame chưa tải xong là `null`; renderer nên dùng frame gần nhất đã có.
 */
export const preloadFrames = async (frameCount, eager, onProgress) => {
    const frames = new Array(frameCount).fill(null);
    let done = 0;

    const load = async (i) => {
        frames[i] = await loadImage(frameUrl(i + 1));
        return frames[i];
    };

    await Promise.all(
        Array.from({ length: Math.min(eager, frameCount) }, (_, i) =>
            load(i).then(() => onProgress?.(Math.round((++done / eager) * 100)))
        )
    );

    // Phần còn lại tải nền, nhóm nhỏ để không tranh băng thông với nội dung.
    const rest = async () => {
        for (let i = eager; i < frameCount; i += 4) {
            await Promise.all(
                Array.from({ length: Math.min(4, frameCount - i) }, (_, k) => load(i + k))
            );
        }
    };
    rest();

    return frames;
};
