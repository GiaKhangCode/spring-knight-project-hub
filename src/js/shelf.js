// Bấm vào sách: cho bìa phóng ra một nhịp rồi mới chuyển trang.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll('.tome').forEach((tome) => {
    tome.addEventListener('click', (event) => {
        // Giữ nguyên hành vi mở tab mới, và bỏ qua nếu người dùng tắt chuyển động.
        const modified = event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
        if (modified || event.button !== 0 || reduceMotion.matches) return;
        event.preventDefault();
        tome.classList.add('is-opening');
        setTimeout(() => { window.location.href = tome.href; }, 500);
    });
});

// Quay lại bằng nút Back: trả sách về trạng thái đóng.
window.addEventListener('pageshow', () => {
    document.querySelectorAll('.tome.is-opening').forEach((tome) => tome.classList.remove('is-opening'));
});
