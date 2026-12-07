// Dựng trang chi tiết dự án thành cuốn sách lật trang (thư viện StPageFlip).
// Nội dung gốc trong <main> được giữ nguyên 100%: nếu thiếu JavaScript hoặc
// không tải được thư viện, trang vẫn đọc được bằng cách cuộn như thường.
// Chạy được cả trên GitHub Pages lẫn khi mở trực tiếp file HTML (không dùng ES module).

(() => {
  const main = document.querySelector('.project-page main');
  if (!main) return;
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

  const createSheet = () =>
    el('div', 'sheet', '<div class="sheet__inner"><div class="sheet__body"></div></div>');
  const bodyOf = (sheet) => sheet.querySelector('.sheet__body');
  const isHeading = (node) => /^H[1-4]$/.test(node.tagName);

  /* ---------- Chia nội dung thành các trang ---------- */
  const paginate = () => {
    const sheets = [];
    const toc = [];
    const anchors = new Map();

    const ruler = el('div', 'ruler');
    ruler.style.cssText = `position:absolute;left:-9999px;top:0;width:${PAGE_WIDTH}px;height:${PAGE_HEIGHT}px`;
    document.body.append(ruler);

    let page;
    const newPage = () => {
      const sheet = createSheet();
      sheet.style.height = '100%';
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
        const canBreak =
          holder.children.length > 1 ||
          [...page.children].some((c) => c !== shell && !isHeading(c));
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
    const introHeading = main.querySelector('.intro h1');
    if (introHeading) {
      toc.push({ title: introHeading.textContent.trim(), page: 0 });
    }
    [...main.querySelector('.intro').children].forEach(add);
    add(main.querySelector('.cover .shot'));

    // Mỗi chương và mỗi mục hồ sơ bắt đầu ở một trang mới
    main.querySelectorAll('.chapter, .dossier > section').forEach((part) => {
      newPage();
      const pageIndex = sheets.length - 1;
      if (part.id) anchors.set(part.id, pageIndex);
      const heading = part.querySelector('h2');
      if (heading) {
        toc.push({ title: heading.textContent.trim(), page: pageIndex });
      }
      [...part.children].forEach(add);
    });

    // Trang kết; chèn thêm trang trắng để sách luôn có số trang chẵn
    if (sheets.length % 2 === 0) newPage();
    newPage();
    page.append(
      el('p', 'sheet__end', '✦  Hết  ✦'),
      el('p', 'sheet__end', '<a href="../index.html#section-projects">Về tủ sách Kỵ Sĩ Mùa Xuân</a>')
    );

    ruler.remove();
    sheets.forEach((sheet, i) => {
      sheet.classList.add(i % 2 === 0 ? 'sheet--even' : 'sheet--odd');
      sheet.querySelector('.sheet__inner').append(el('div', 'sheet__number', String(i + 1)));
    });
    return { sheets, toc, anchors };
  };

  /* ---------- Giao diện sách ---------- */
  const start = async () => {
    await Promise.all([
      document.fonts.load('400 16px Newsreader', 'Tiếng Việt'),
      document.fonts.load('700 16px Newsreader', 'Tiếng Việt'),
    ]).catch(() => {});

    const { sheets, toc, anchors } = paginate();
    const stage = el(
      'div',
      'stage',
      `<button type="button" class="stage__side stage__side--prev" data-go="prev" aria-label="Trang trước">&#8249;</button>
       <div class="stage__holder"><div class="book"></div></div>
       <button type="button" class="stage__side stage__side--next" data-go="next" aria-label="Trang sau">&#8250;</button>
       <div class="stage__bar">
           <button type="button" data-go="first">Trang đầu</button>
           <button type="button" data-go="prev">Trước</button>
           <span class="stage__counter" aria-live="polite"></span>
           <button type="button" data-go="next">Sau</button>
           <button type="button" data-go="last">Trang cuối</button>
           <button type="button" class="stage__toc-toggle" id="tocToggle" aria-expanded="false" aria-controls="tocPopover">Mục lục</button>
       </div>`
    );

    const tocPopover = el(
      'nav',
      'toc-popover',
      `<p class="toc-popover__title">Mục lục cuốn sách</p><ul class="toc-list"></ul>`
    );
    tocPopover.id = 'tocPopover';
    tocPopover.setAttribute('aria-label', 'Mục lục cuốn sách');
    tocPopover.dataset.open = 'false';

    const tocList = tocPopover.querySelector('.toc-list');
    toc.forEach((entry) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.page = String(entry.page);
      btn.innerHTML = `<span></span><span class="toc-list__page">Tr. ${entry.page + 1}</span>`;
      btn.querySelector('span').textContent = entry.title;
      li.append(btn);
      tocList.append(li);
    });

    main.after(stage, tocPopover);
    document.body.classList.add('is-book');

    const root = stage.querySelector('.book');
    root.append(...sheets);

    const total = sheets.length;
    const pageFromHash = () => {
      const hash = location.hash.slice(1);
      if (!hash) return 0;
      const match = hash.match(/^trang-(\d+)$/);
      if (match) return Math.max(0, Math.min(total - 1, Number(match[1]) - 1));
      if (anchors.has(hash)) return anchors.get(hash);
      return 0;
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

    const counter = stage.querySelector('.stage__counter');
    const tocToggle = stage.querySelector('#tocToggle');

    const setTocOpen = (open) => {
      tocPopover.dataset.open = String(open);
      tocToggle.setAttribute('aria-expanded', String(open));
    };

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
      try {
        history.replaceState(null, '', `#trang-${index + 1}`);
      } catch {
        // Ignore on restricted file:// environments
      }
    };

    const go = (where) => {
      const still = reduceMotion.matches;
      if (where === 'next') still ? flipBook.turnToNextPage() : flipBook.flipNext();
      if (where === 'prev') still ? flipBook.turnToPrevPage() : flipBook.flipPrev();
      if (where === 'first') still ? flipBook.turnToPage(0) : flipBook.flip(0);
      if (where === 'last') still ? flipBook.turnToPage(total - 1) : flipBook.flip(total - 1);
      if (still) update();
    };

    const goToPage = (targetIndex) => {
      const clamped = Math.max(0, Math.min(total - 1, targetIndex));
      if (reduceMotion.matches) {
        flipBook.turnToPage(clamped);
        update();
      } else {
        flipBook.flip(clamped);
      }
    };

    flipBook.on('flip', update);
    flipBook.on('changeOrientation', update);
    update();

    stage.addEventListener('click', (event) => {
      const button = event.target.closest('[data-go]');
      if (button) {
        setTocOpen(false);
        go(button.dataset.go);
      }
    });

    // Cho phép nhấn trực tiếp vào liên kết nội bộ (#id hoặc #trang-N) trong trang sách (vd: trang Mục lục)
    ['mousedown', 'pointerdown', 'touchstart'].forEach((evt) => {
      root.addEventListener(
        evt,
        (event) => {
          if (event.target.closest('a[href^="#"]')) {
            event.stopPropagation();
          }
        },
        true
      );
    });

    root.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href').slice(1);
      if (!hash) return;
      let targetIndex = null;
      const match = hash.match(/^trang-(\d+)$/);
      if (match) targetIndex = Number(match[1]) - 1;
      else if (anchors.has(hash)) targetIndex = anchors.get(hash);
      if (targetIndex === null) return;
      event.preventDefault();
      event.stopPropagation();
      setTocOpen(false);
      goToPage(targetIndex);
    });

    tocToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      setTocOpen(tocPopover.dataset.open !== 'true');
    });

    tocPopover.addEventListener('click', (event) => {
      const btn = event.target.closest('button[data-page]');
      if (!btn) return;
      setTocOpen(false);
      goToPage(Number(btn.dataset.page));
    });

    document.addEventListener('click', (event) => {
      if (
        tocPopover.dataset.open === 'true' &&
        !tocPopover.contains(event.target) &&
        event.target !== tocToggle
      ) {
        setTocOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && tocPopover.dataset.open === 'true') {
        setTocOpen(false);
        return;
      }
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const where = {
        ArrowRight: 'next',
        ArrowLeft: 'prev',
        Home: 'first',
        End: 'last',
      }[event.key];
      if (!where) return;
      event.preventDefault();
      setTocOpen(false);
      go(where);
    });

    window.addEventListener('hashchange', () => {
      flipBook.turnToPage(pageFromHash());
      update();
    });
  };

  if (window.St?.PageFlip) start();
  else window.addEventListener('load', () => { if (window.St?.PageFlip) start(); }, { once: true });
})();
