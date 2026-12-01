// Dựng trang chi tiết dự án thành cuốn sách lật trang (thư viện StPageFlip).
// Nội dung gốc trong <main> được giữ nguyên: nếu thiếu JavaScript hoặc không tải
// được thư viện, trang vẫn đọc được bằng cách cuộn như thường.

const main = document.querySelector('.project-page main');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Kích thước chuẩn của một trang sách, dùng để chia nội dung.
const PAGE_WIDTH = 500;
const PAGE_HEIGHT = 700;

const el = (tag, className, html = '') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.innerHTML = html;
    return node;
};

const createSheet = () => el('div', 'sheet', '<div class="sheet__inner"><div class="sheet__body"></div></div>');
const bodyOf = (sheet) => sheet.querySelector('.sheet__body');
const isHeading = (node) => /^H[1-4]$/.test(node.tagName);

/* ---------- Chia nội dung thành các trang ---------- */
const paginate = () => {
    const sheets = [];
    const ruler = el('div', 'ruler');
    ruler.style.cssText = `position:absolute;left:-9999px;top:0;width:${PAGE_WIDTH}px;height:${PAGE_HEIGHT}px`;
    document.body.append(ruler);

    let page;
    const newPage = () => {
        const sheet = createSheet();
        sheet.style.height = '100%'; // cần chiều cao cố định để phát hiện tràn trang
        sheets.push(sheet);
        ruler.replaceChildren(sheet);
        page = bodyOf(sheet);
    };
    const overflows = () => page.scrollHeight > page.clientHeight + 1;
    const hasContent = () => [...page.children].some((child) => !isHeading(child));

    // Sang trang mới, mang theo tiêu đề đang nằm cuối trang để nó không bị mồ côi.
    const breakPage = () => {
        const carried = [];
        while (page.lastElementChild && isHeading(page.lastElementChild)) {
            carried.unshift(page.lastElementChild);
            page.lastElementChild.remove();
        }
        newPage();
        page.append(...carried);
    };

    const addBlock = (node) => {
        page.append(node);
        if (!overflows()) return;
        if (hasContent() && [...page.children].some((c) => c !== node && !isHeading(c))) {
            node.remove();
            breakPage();
            page.append(node);
        }
        // Vẫn tràn dù trang chỉ có tiêu đề: thu nhỏ ảnh cho vừa.
        if (overflows()) node.classList.add('is-tight');
    };

    // Danh sách và bảng được phép ngắt giữa các mục sang trang sau.
    const addSplittable = (node) => {
        const isTable = node.tagName === 'TABLE';
        const items = isTable
            ? [...node.querySelectorAll(':scope > tbody > tr')]
            : [...node.children];
        let count = 0;
        let shell;
        let holder;

        const openShell = () => {
            shell = node.cloneNode(false);
            holder = shell;
            if (isTable) {
                const head = node.querySelector(':scope > thead');
                if (head) shell.append(head.cloneNode(true));
                holder = shell.appendChild(document.createElement('tbody'));
            }
            if (node.tagName === 'OL') shell.start = count + 1;
            page.append(shell);
        };

        openShell();
        items.forEach((item) => {
            holder.append(item);
            const canBreak = holder.children.length > 1 || [...page.children].some((c) => c !== shell && !isHeading(c));
            if (overflows() && canBreak) {
                item.remove();
                if (!holder.children.length) shell.remove();
                breakPage();
                openShell();
                holder.append(item);
            }
            count++;
        });
    };

    const add = (source) => {
        const node = source.cloneNode(true);
        node.querySelectorAll('img').forEach((img) => img.removeAttribute('loading'));
        if (['UL', 'OL', 'TABLE'].includes(node.tagName)) addSplittable(node);
        else addBlock(node);
    };

    // Trang đầu: tên dự án và ảnh bìa
    newPage();
    [...main.querySelector('.intro').children].forEach(add);
    add(main.querySelector('.cover .shot'));

    // Mỗi chương và mỗi mục hồ sơ bắt đầu ở một trang mới
    main.querySelectorAll('.chapter, .dossier > section').forEach((part) => {
        newPage();
        [...part.children].forEach(add);
    });

    // Trang kết; chèn thêm trang trắng để sách luôn có số trang chẵn
    if (sheets.length % 2 === 0) newPage();
    newPage();
    page.append(
        el('p', 'sheet__end', 'Hết.'),
        el('p', 'sheet__end', '<a href="../index.html#section-projects">Về kệ sách</a>')
    );

    ruler.remove();
    sheets.forEach((sheet, i) => {
        sheet.classList.add(i % 2 === 0 ? 'sheet--even' : 'sheet--odd');
        sheet.querySelector('.sheet__inner').append(el('div', 'sheet__number', String(i + 1)));
    });
    return sheets;
};

/* ---------- Giao diện sách ---------- */
const start = async () => {
    // Chờ font để đo chiều cao chữ cho đúng.
    await Promise.all([
        document.fonts.load('400 16px Alegreya', 'Tiếng Việt'),
        document.fonts.load('800 16px Alegreya', 'Tiếng Việt'),
    ]).catch(() => {});

    const sheets = paginate();
    const stage = el(
        'div',
        'stage',
        `<button type="button" class="stage__side stage__side--prev" data-go="prev" aria-label="Trang trước">&#8249;</button>
         <div class="stage__holder"><div class="book"></div></div>
         <button type="button" class="stage__side stage__side--next" data-go="next" aria-label="Trang sau">&#8250;</button>
         <div class="stage__bar">
             <button type="button" data-go="first">Trang đầu</button>
             <button type="button" data-go="prev">Trước</button>
             <span aria-live="polite"></span>
             <button type="button" data-go="next">Sau</button>
             <button type="button" data-go="last">Trang cuối</button>
         </div>`
    );
    main.after(stage);
    document.body.classList.add('is-book');

    const root = stage.querySelector('.book');
    root.append(...sheets);

    const total = sheets.length;
    const pageFromHash = () => {
        const match = location.hash.match(/^#trang-(\d+)$/);
        return match ? Math.max(0, Math.min(total - 1, Number(match[1]) - 1)) : 0;
    };

    const flipBook = new window.St.PageFlip(root, {
        width: PAGE_WIDTH,
        height: PAGE_HEIGHT,
        size: 'stretch',
        minWidth: 280,
        maxWidth: 800,
        minHeight: 392,
        maxHeight: 1120,
        startPage: pageFromHash(),
        usePortrait: true,
        showCover: false,
        flippingTime: 900,
        maxShadowOpacity: 0.5,
        mobileScrollSupport: false,
    });
    flipBook.loadFromHTML(sheets);

    const counter = stage.querySelector('.stage__bar span');
    const update = () => {
        const index = flipBook.getCurrentPageIndex();
        const spread = flipBook.getOrientation() === 'landscape' && index + 1 < total;
        const lastShown = spread ? index + 1 : index;
        counter.textContent = spread
            ? `Trang ${index + 1}–${index + 2} / ${total}`
            : `Trang ${index + 1} / ${total}`;
        stage.querySelectorAll('[data-go]').forEach((button) => {
            const back = button.dataset.go === 'prev' || button.dataset.go === 'first';
            button.disabled = back ? index === 0 : lastShown >= total - 1;
        });
        history.replaceState(null, '', `#trang-${index + 1}`);
    };

    const go = (where) => {
        const still = reduceMotion.matches;
        if (where === 'next') still ? flipBook.turnToNextPage() : flipBook.flipNext();
        if (where === 'prev') still ? flipBook.turnToPrevPage() : flipBook.flipPrev();
        if (where === 'first') still ? flipBook.turnToPage(0) : flipBook.flip(0);
        if (where === 'last') still ? flipBook.turnToPage(total - 1) : flipBook.flip(total - 1);
        if (still) update();
    };

    flipBook.on('flip', update);
    flipBook.on('changeOrientation', update);
    update();

    stage.addEventListener('click', (event) => {
        const button = event.target.closest('[data-go]');
        if (button) go(button.dataset.go);
    });
    document.addEventListener('keydown', (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const where = { ArrowRight: 'next', ArrowLeft: 'prev', Home: 'first', End: 'last' }[event.key];
        if (!where) return;
        event.preventDefault();
        go(where);
    });
    window.addEventListener('hashchange', () => {
        flipBook.turnToPage(pageFromHash());
        update();
    });
};

if (window.St?.PageFlip) start();
