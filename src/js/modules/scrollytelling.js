export const drawImageCover = (ctx, img, canvasWidth, canvasHeight, focusX = 0.5) => {
    const imgRatio = img.width / img.height;
    const canvasRatio = canvasWidth / canvasHeight;
    let renderWidth, renderHeight;

    if (canvasRatio > imgRatio) {
        renderWidth = canvasWidth;
        renderHeight = canvasWidth / imgRatio;
    } else {
        renderHeight = canvasHeight;
        renderWidth = canvasHeight * imgRatio;
    }

    // Cắt theo điểm lấy nét ngang. Frame phủ kín canvas nên không cần clearRect.
    const x = (canvasWidth - renderWidth) * focusX;
    const y = (canvasHeight - renderHeight) / 2;
    ctx.drawImage(img, x, y, renderWidth, renderHeight);
};

export const lerp = (start, end, factor) => start + (end - start) * factor;
