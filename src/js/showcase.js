// Tương tác hành trình cuộn (hiệp sĩ cưỡi ngựa bước đi qua 57 khung hình cổ điển)
// kết hợp Tủ sách 3D tương tác cho Nhóm Kỵ Sĩ Mùa Xuân.
// Chạy được cả trên GitHub Pages lẫn khi mở trực tiếp file HTML (file://).

(() => {
  const BOOKS = {
    "uit-sql": {
      kicker: "Quyển I · Đồ án nhỏ (IS207.R11)",
      title: "UIT-SQL",
      pages: "18 trang",
      year: "2026",
      source: "IS207.R11 · UIT",
      href: "projects/uit-sql.html",
      description:
        "Hệ thống học tập và kiểm tra ngôn ngữ truy vấn cơ sở dữ liệu dành cho sinh viên và giảng viên UIT. Tạo không gian tập trung để nhận bài, thực thi T-SQL trong môi trường cách ly, chấm điểm tự động và nhận gợi ý từ trợ giảng AI.",
      stepsLabel: "Nội dung trong 18 trang sách",
      steps: [
        {
          title: "Vì sao nhóm làm & Trải nghiệm sinh viên",
          body: "Động lực xây dựng không gian luyện SQL tập trung như Wecode, từ đăng nhập, viết & chạy thử có trợ giảng AI đến nộp bài và xem lịch sử."
        },
        {
          title: "Phía giảng viên & Quản trị hệ thống",
          body: "Xây kho bài tập kèm schema, mở cuộc thi có đồng hồ đếm ngược, chấm lại bằng tay có đối chiếu điểm tự động và duyệt tài khoản khoa."
        },
        {
          title: "Quy trình chấm tự động 5 bước",
          body: "Kiểm tra an toàn chỉ cho phép SELECT/CTE, chạy trên bảng tạm timeout 5 giây, đối chiếu kết quả từng test case và phân loại Accepted / Partial."
        },
        {
          title: "Hồ sơ dự án, Công nghệ & Đóng góp thành viên",
          body: "Bản điều lệ, thỏa thuận làm việc, cột mốc 6 tuần, kiến trúc ReactJS · FastAPI · SQL Server · Gemini API và bảng đánh giá 8 thành viên."
        }
      ],
      highlightLabel: "Luồng chấm bài tự động",
      highlight:
        "SELECT / CTE only  →  Schema tạm (timeout 5s)\n→  So sánh cột & test case  →  Accepted / Partial / WA / TLE\n→  Giảng viên ghi nhận xét hoặc ghi đè điểm",
      noteLabel: "Ghi chú biên tập",
      note:
        "Cuốn sách đính kèm đầy đủ 6 bản thiết kế giao diện (bảng điều khiển sinh viên, đăng nhập, không gian viết SQL, tạo cuộc thi, chấm bài thủ công và tổng quan quản trị) cùng toàn bộ hồ sơ dự án.",
      actions: [
        { label: "Mở sách đọc", href: "projects/uit-sql.html", primary: true },
        { label: "Bản Demo", href: "https://sql-uit-frontend.vercel.app/", external: true },
        { label: "GitHub", href: "https://github.com/GiaKhangCode/SQL-UIT", external: true }
      ]
    },
    isql: {
      kicker: "Quyển II · Dự án chính (IS207.R11)",
      title: "iSQL",
      pages: "18 trang",
      year: "2026",
      source: "IS207R11-ISQL",
      href: "projects/isql.html",
      description:
        "Nền tảng tổ chức thực hành, thi và chấm điểm SQL toàn diện cho giảng viên, giáo vụ và sinh viên UIT. Tập trung trọn vẹn vào quy trình giảng dạy đại học: mở ca thi, chia mã đề, tự lưu bài nháp, giám sát phòng thi và phúc khảo chéo.",
      stepsLabel: "Nội dung trong 18 trang sách",
      steps: [
        {
          title: "Khảo sát giảng viên & Định vị sản phẩm",
          body: "Tổng hợp phỏng vấn Thầy Phương, Thầy Long, Cô Phụng về bài toán cài đặt DBMS, chia ca thi và lưu lượng truy cập lớn khi nhiều lớp thi cùng lúc."
        },
        {
          title: "Một ca thi của sinh viên",
          body: "Mở khóa phòng thi bằng tài khoản cấp riêng theo ca, chạy ngay trên trình duyệt, tự động lưu nháp khi mất mạng và tự nộp khi hết giờ."
        },
        {
          title: "Giảng viên, Giáo vụ & Coi thi trực tuyến",
          body: "Ngân hàng câu hỏi có test công khai & ẩn, giám sát rời trang theo thời gian thực, phân công giảng viên độc lập chấm phúc khảo và thống kê lớp."
        },
        {
          title: "Điều lệ, Cam kết tải & Kiến trúc công nghệ",
          body: "Chịu tải tối thiểu 200 sinh viên đồng thời, phản hồi chấm dưới 3 giây; sử dụng ReactJS, Laravel 11, MySQL 8, SQL Server 2022 và Redis."
        }
      ],
      highlightLabel: "Cam kết vận hành & Công nghệ",
      highlight:
        "Quy trình: Giảng viên tổ chức → Sinh viên làm bài → Chấm DDL/DML/Trigger (<3s)\nTải đồng thời: ≥ 200 sinh viên (5 lớp) · 100% cô lập schema\nStack: ReactJS (TS) · Laravel 11 · SQL Server 2022 · MySQL 8 · Redis",
      noteLabel: "Phạm vi & Thời gian",
      note:
        "Dự án triển khai trong 12 tuần (11/09/2026 – 06/12/2026), phục vụ 5 vai trò với Project Charter 0.1 và Statement of Work đầy đủ trong cuốn sách.",
      actions: [
        { label: "Mở sách đọc", href: "projects/isql.html", primary: true },
        { label: "Bản điều lệ", href: "projects/isql.html#dieu-le" },
        { label: "Công nghệ", href: "projects/isql.html#cong-nghe" }
      ]
    },
    "hoi-ky-si": {
      kicker: "Quyển III · Biên niên nhóm",
      title: "Hội kỵ sĩ",
      pages: "12 trang",
      year: "2026",
      source: "8 Thành Viên · UIT",
      href: "projects/hoi-ky-si.html",
      description:
        "Tám thành viên của nhóm Kỵ Sĩ Mùa Xuân — mỗi người một trang chân dung ghi lại vai trò chuyên môn và dấu ấn đóng góp xuyên suốt cả hai dự án UIT-SQL và iSQL trong môn Phát triển ứng dụng web.",
      stepsLabel: "Đội hình 8 thành viên",
      steps: [
        {
          title: "Quản lý dự án & DevOps",
          body: "Trần Huỳnh Gia Khang — Thiết kế hệ thống, lập trình Back-end, tích hợp, tiến độ và triển khai."
        },
        {
          title: "Đội ngũ Backend Developer",
          body: "Bành Xuân Phúc, Lâm Nguyên Phát và Lê Quốc Kiệt — Tài khoản, thực thi & chấm SQL cách ly, câu hỏi và kỳ thi."
        },
        {
          title: "Frontend Developer & UI/UX",
          body: "Lai Mộc Huy — Thiết kế trải nghiệm UI/UX và lập trình toàn bộ giao diện cho UIT-SQL và iSQL."
        },
        {
          title: "Business Analyst & Tester",
          body: "Sơn Nguyễn Kỳ Duyên, Nguyễn Thành Đức (phân tích nghiệp vụ, yêu cầu) và Huỳnh Đức Dũng (kiểm thử & chất lượng)."
        }
      ],
      highlightLabel: "Danh sách thành viên",
      highlight:
        "PM/DevOps : Trần Huỳnh Gia Khang\nBackend   : Bành Xuân Phúc · Lâm Nguyên Phát · Lê Quốc Kiệt\nFrontend  : Lai Mộc Huy\nBA & QA   : Sơn Nguyễn Kỳ Duyên · Nguyễn Thành Đức · Huỳnh Đức Dũng",
      noteLabel: "Khởi nguồn",
      note:
        "“Chuyến phiêu lưu bắt đầu từ một câu SELECT.” Mở cuốn sách để lật từng trang hồ sơ chi tiết của cả 8 thành viên.",
      actions: [
        { label: "Mở sách đọc", href: "projects/hoi-ky-si.html", primary: true },
        { label: "Thành viên", href: "projects/hoi-ky-si.html#trang-2" },
        { label: "Mã nguồn", href: "https://github.com/GiaKhangCode/SQL-UIT", external: true }
      ]
    }
  };

  const body = document.body;
  const heroSection = document.querySelector("#section-home");
  const heroStage = heroSection?.querySelector(".cover-hero__stage");
  const heroCanvas = document.querySelector("#hero-canvas");
  const stage = document.querySelector("#section-projects");
  const cards = [...document.querySelectorAll(".book-card")];
  const detailPanel = document.querySelector("#detailPanel");
  const bottomDock = document.querySelector("#bottomDock");
  const detailKicker = document.querySelector("#detailKicker");
  const detailTitle = document.querySelector("#detailTitle");
  const detailScroll = document.querySelector("#detailScroll");
  const detailDescription = document.querySelector("#detailDescription");
  const detailStepsLabel = document.querySelector("#detailStepsLabel");
  const detailSteps = document.querySelector("#detailSteps");
  const detailHighlightLabel = document.querySelector("#detailHighlightLabel");
  const detailHighlight = document.querySelector("#detailHighlight");
  const detailNoteLabel = document.querySelector("#detailNoteLabel");
  const detailNote = document.querySelector("#detailNote");
  const detailSource = document.querySelector("#detailSource");
  const detailYear = document.querySelector("#detailYear");
  const actionRail = document.querySelector("#actionRail");
  const closeButton = document.querySelector("#closeButton");
  const menuButton = document.querySelector("#menuButton");
  const menuLayer = document.querySelector("#menuLayer");
  const brandLink = document.querySelector("#brandLink");
  const collectionButton = document.querySelector("#collectionButton");
  const toast = document.querySelector("#toast");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ========================================================================
     ACT 1 — Kỵ sĩ cưỡi ngựa cổ điển tự chạy mượt (vòng lặp đồng pha bước chân)
     Chu kỳ 1 vòng bước chân chuẩn: 36 khung (frame-053 → frame-088), hòa mượt
     8 khung nối tiếp (frame-089 → frame-096) trùng pha 4 chân ngựa với 053..060.
     ======================================================================== */
  (() => {
    if (!heroSection || !heroStage || !heroCanvas) return;
    const ctx = heroCanvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const FIRST_FRAME = 53;
    const PERIOD = 36; // Chu kỳ bước chân chuẩn (frame-053 trùng pha frame-089)
    const OVERLAP = 8; // 8 khung hòa mượt cuối vòng lặp (89..96 → 53..60)
    const FRAME_COUNT = PERIOD + OVERLAP; // 44 khung: frame-053 → frame-096
    const BASE_FPS = 16; // Nhịp bước nhẹ nhàng, tự nhiên
    const MAX_DPR = 1.5;

    const frames = new Array(FRAME_COUNT).fill(null);
    let loadedCount = 0;
    let readyToPlay = false;
    let playhead = OVERLAP; // Bắt đầu từ frame-061 (trùng ảnh nền tĩnh, không bị giật lúc mới tải)
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;
    let lastTime = 0;
    let rafId = null;
    let heroVisible = true;

    const frameSrc = (i) =>
      `../public/assets/frames/frame-${String(FIRST_FRAME + i).padStart(3, "0")}.webp`;

    const smoothstep = (x) => {
      const t = Math.max(0, Math.min(1, x));
      return t * t * (3 - 2 * t);
    };

    const drawImageCover = (img, cw, ch, focusX, alpha = 1) => {
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      if (!iw || !ih) return;
      const imgRatio = iw / ih;
      const canvasRatio = cw / ch;
      let drawW = cw;
      let drawH = ch;
      if (canvasRatio > imgRatio) {
        drawH = cw / imgRatio;
      } else {
        drawW = ch * imgRatio;
      }
      const offsetX = (cw - drawW) * focusX;
      const offsetY = (ch - drawH) * 0.5;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
      ctx.restore();
    };

    const getFrame = (idx) => {
      const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, idx));
      if (frames[clamped]) return frames[clamped];
      for (let i = clamped; i >= 0; i--) {
        if (frames[i]) return frames[i];
      }
      return frames[OVERLAP] || frames[0];
    };

    // Nội suy sub-frame giữa khung k và k+1 giúp chuyển động mượt theo tần số quét 60/120Hz
    const drawInterpolated = (pos, cw, ch, focusX, layerAlpha) => {
      const i0 = Math.floor(pos);
      const frac = pos - i0;
      const img0 = getFrame(i0);
      const img1 = getFrame(i0 + 1);
      if (!img0) return;

      if (layerAlpha >= 0.999) {
        drawImageCover(img0, cw, ch, focusX, 1);
        if (img1 && img1 !== img0 && frac > 0.01) {
          drawImageCover(img1, cw, ch, focusX, frac);
        }
      } else {
        drawImageCover(img0, cw, ch, focusX, layerAlpha * (1 - frac));
        if (img1 && img1 !== img0 && frac > 0.01) {
          drawImageCover(img1, cw, ch, focusX, layerAlpha * frac);
        }
      }
    };

    const render = () => {
      const cw = heroCanvas.width;
      const ch = heroCanvas.height;
      if (!cw || !ch) return;
      const focusX = cw < ch * 1.15 ? 0.38 : 0.34;

      if (!readyToPlay) {
        const poster = frames[OVERLAP] || frames[0];
        if (poster) drawImageCover(poster, cw, ch, focusX, 1);
        return;
      }

      // Vòng lặp cinemagraph liền mạch ở cả 2 biên:
      // - playhead = 35.99 → 0.00: frame-088 → frame-089 (2 khung liên tiếp, 0% giật)
      // - playhead ∈ [0, 8): hòa mượt frame-089..096 sang frame-053..060 (trùng pha 4 chân ngựa)
      // - playhead = 7.99 → 8.00: frame-060 → frame-061 (2 khung liên tiếp, 0% giật)
      if (playhead < OVERLAP) {
        const blend = smoothstep(playhead / OVERLAP);
        drawInterpolated(PERIOD + playhead, cw, ch, focusX, 1);
        if (blend > 0.005) {
          drawInterpolated(playhead, cw, ch, focusX, blend);
        }
      } else {
        drawInterpolated(playhead, cw, ch, focusX, 1);
      }
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      heroCanvas.width = Math.round(heroCanvas.clientWidth * dpr);
      heroCanvas.height = Math.round(heroCanvas.clientHeight * dpr);
      render();
    };

    const tick = (now) => {
      if (!heroVisible || document.hidden || reducedMotion.matches) {
        rafId = null;
        lastTime = 0;
        return;
      }
      if (!lastTime) lastTime = now;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (readyToPlay) {
        const effectiveFps = BASE_FPS + scrollBoost;
        playhead = (playhead + dt * effectiveFps) % PERIOD;
        scrollBoost *= 0.9;
        if (scrollBoost < 0.05) scrollBoost = 0;
      }

      render();
      rafId = window.requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      const shouldRun =
        heroVisible &&
        !document.hidden &&
        !reducedMotion.matches &&
        body.dataset.mode === "gallery";
      if (shouldRun && rafId === null) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      } else if (!shouldRun && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    // Tải & giải mã đủ 44 khung trước khi chạy vòng lặp để không khựng khung đầu
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        const finish = () => {
          frames[i] = img;
          loadedCount++;
          if (i === OVERLAP) render();
          if (loadedCount === FRAME_COUNT) {
            readyToPlay = true;
            playhead = OVERLAP;
            render();
            syncLoop();
          }
        };
        if (typeof img.decode === "function") {
          img.decode().then(finish, finish);
        } else {
          finish();
        }
      };
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          readyToPlay = true;
          syncLoop();
        }
      };
      img.src = frameSrc(i);
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        heroVisible = entry.isIntersecting;
        syncLoop();
      }).observe(heroSection);
    }

    resizeCanvas();
    body.dataset.scrolled = String(window.scrollY > 40);
    syncLoop();

    window.addEventListener(
      "scroll",
      () => {
        if (body.dataset.mode === "detail") return;
        const y = window.scrollY;
        body.dataset.scrolled = String(y > 40);
        const delta = Math.abs(y - lastScrollY);
        lastScrollY = y;
        scrollBoost = Math.min(18, scrollBoost + delta * 0.1);
      },
      { passive: true }
    );

    window.addEventListener("resize", resizeCanvas);
    document.addEventListener("visibilitychange", syncLoop);
    if (reducedMotion.addEventListener) {
      reducedMotion.addEventListener("change", syncLoop);
    }
  })();

  /* ========================================================================
     ACT 3 — Tủ sách 3D tương tác (Parallax, Mở bìa, Quạt trang, Lưu sách)
     ======================================================================== */
  const STORAGE_KEY = "spring-knight-saved-books";
  const loadSaved = () => {
    try {
      return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
    } catch {
      return new Set();
    }
  };
  const savedBooks = loadSaved();
  const persistSaved = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...savedBooks]));
    } catch {
      // Ignore storage quota errors
    }
  };

  let selectedCard = null;
  let savedScrollY = 0;
  let toastTimer = 0;
  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;
  let pointerClientX = -10000;
  let pointerClientY = -10000;

  function showToast(message) {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.dataset.show = "true";
    toastTimer = window.setTimeout(() => {
      toast.dataset.show = "false";
    }, 2000);
  }

  function updateParallax() {
    frame = 0;
    if (reducedMotion.matches) return;

    if (body.dataset.mode === "detail" && selectedCard) {
      const bounds = selectedCard.getBoundingClientRect();
      const bookCenterX = bounds.left + bounds.width / 2;
      const bookCenterY = bounds.top + bounds.height / 2;
      const isPointerInViewport =
        pointerClientX >= 0 &&
        pointerClientX <= window.innerWidth &&
        pointerClientY >= 0 &&
        pointerClientY <= window.innerHeight;
      const horizontalReach =
        pointerClientX < bookCenterX
          ? Math.max(bookCenterX, 1)
          : Math.max(window.innerWidth - bookCenterX, 1);
      const verticalReach =
        pointerClientY < bookCenterY
          ? Math.max(bookCenterY, 1)
          : Math.max(window.innerHeight - bookCenterY, 1);
      const viewportX = isPointerInViewport
        ? Math.max(-1, Math.min(1, (pointerClientX - bookCenterX) / horizontalReach))
        : -5 / 16;
      const viewportY = isPointerInViewport
        ? Math.max(-1, Math.min(1, (pointerClientY - bookCenterY) / verticalReach))
        : 0;
      selectedCard.style.setProperty("--detail-yaw", `${viewportX * 16}deg`);
      selectedCard.style.setProperty("--detail-pitch", `${viewportY * -10}deg`);
      selectedCard.dataset.orbiting = String(isPointerInViewport);
      return;
    }

    if (body.dataset.mode !== "gallery") return;

    document.documentElement.style.setProperty("--mx", `${pointerX * 11}px`);
    document.documentElement.style.setProperty("--my", `${pointerY * 8}px`);

    cards.forEach((card, index) => {
      const depth = index === 1 ? 1 : 0.58;
      card.style.setProperty("--local-x", `${pointerX * 15 * depth}px`);
      card.style.setProperty("--local-y", `${pointerY * 9 * depth}px`);
    });
  }

  function buildActions(bookId, data) {
    const nodes = data.actions.map((action) => {
      const link = document.createElement("a");
      link.className = action.primary ? "pill primary-read" : "pill";
      link.href = action.href;
      if (action.external) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      if (action.primary) {
        link.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22.5V5.5Z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2.5V5.5Z"/></svg><span></span>`;
        link.querySelector("span").textContent = action.label;
      } else {
        link.textContent = action.label;
      }
      return link;
    });

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "pill icon-only";
    saveBtn.id = "saveButton";
    const isSaved = savedBooks.has(bookId);
    saveBtn.setAttribute("aria-label", isSaved ? "Bỏ đánh dấu sách" : "Đánh dấu sách");
    saveBtn.setAttribute("aria-pressed", String(isSaved));
    saveBtn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.8 4.2h10.4v15.6L12 16.6l-5.2 3.2V4.2Z"/></svg>`;
    saveBtn.addEventListener("click", () => {
      const next = !savedBooks.has(bookId);
      if (next) savedBooks.add(bookId);
      else savedBooks.delete(bookId);
      persistSaved();
      saveBtn.setAttribute("aria-pressed", String(next));
      saveBtn.setAttribute("aria-label", next ? "Bỏ đánh dấu sách" : "Đánh dấu sách");
      showToast(next ? `Đã đánh dấu “${data.title}”.` : `Đã bỏ đánh dấu “${data.title}”.`);
    });

    nodes.push(saveBtn);
    actionRail.replaceChildren(...nodes);
  }

  function selectBook(card) {
    const bookId = card.dataset.book;
    const data = BOOKS[bookId];
    if (!data) return;

    if (body.dataset.mode === "detail" && card === selectedCard) {
      window.location.href = data.href;
      return;
    }

    if (body.dataset.mode === "detail") return;

    savedScrollY = window.scrollY;
    selectedCard = card;
    selectedCard.style.setProperty("--detail-yaw", "-5deg");
    selectedCard.style.setProperty("--detail-pitch", "0deg");
    selectedCard.dataset.orbiting = "false";

    detailKicker.textContent = data.kicker;
    detailTitle.textContent = data.title;
    detailDescription.textContent = data.description;
    detailStepsLabel.textContent = data.stepsLabel;
    detailSteps.replaceChildren(
      ...data.steps.map((step) => {
        const item = document.createElement("li");
        const copy = document.createElement("span");
        const title = document.createElement("strong");
        const bodyCopy = document.createElement("span");
        copy.className = "doc-step-copy";
        title.textContent = step.title;
        bodyCopy.textContent = step.body;
        copy.append(title, bodyCopy);
        item.append(copy);
        return item;
      })
    );
    detailHighlightLabel.textContent = data.highlightLabel;
    detailHighlight.textContent = data.highlight;
    detailNoteLabel.textContent = data.noteLabel;
    detailNote.textContent = data.note;
    detailSource.textContent = data.source;
    detailYear.textContent = `${data.pages} · ${data.year}`;
    detailScroll.scrollTop = 0;

    buildActions(bookId, data);

    cards.forEach((item) => item.classList.toggle("selected", item === card));
    cards.forEach((item) => {
      item.tabIndex = item === card ? 0 : -1;
    });
    card.setAttribute("aria-label", `Mở trọn bộ sách ${data.title}`);

    body.dataset.mode = "detail";
    stage.scrollTop = 0;
    detailPanel.setAttribute("aria-hidden", "false");
    detailPanel.inert = false;
    bottomDock.setAttribute("aria-hidden", "false");
    bottomDock.inert = false;
    closeButton.tabIndex = 0;

    window.setTimeout(() => {
      closeButton.focus({ preventScroll: true });
    }, reducedMotion.matches ? 0 : 650);
  }

  function closeDetail() {
    if (body.dataset.mode !== "detail") return;
    body.dataset.mode = "gallery";
    detailPanel.setAttribute("aria-hidden", "true");
    detailPanel.inert = true;
    bottomDock.setAttribute("aria-hidden", "true");
    bottomDock.inert = true;
    closeButton.tabIndex = -1;

    const lastCard = selectedCard;
    if (lastCard) {
      const data = BOOKS[lastCard.dataset.book];
      lastCard.style.setProperty("--detail-yaw", "-5deg");
      lastCard.style.setProperty("--detail-pitch", "0deg");
      lastCard.dataset.orbiting = "false";
      if (data) lastCard.setAttribute("aria-label", `Xem chi tiết sách ${data.title}`);
    }

    window.setTimeout(() => {
      cards.forEach((card) => {
        card.classList.remove("selected");
        card.tabIndex = 0;
      });
      selectedCard = null;
      if (savedScrollY) {
        window.scrollTo({ top: savedScrollY, behavior: "instant" });
      }
      lastCard?.focus({ preventScroll: true });
    }, reducedMotion.matches ? 0 : 650);
  }

  function toggleMenu(force) {
    const willOpen =
      typeof force === "boolean" ? force : body.dataset.menu !== "open";
    body.dataset.menu = willOpen ? "open" : "closed";
    menuLayer.inert = !willOpen;
    menuButton.setAttribute("aria-expanded", String(willOpen));
    menuButton.setAttribute("aria-label", willOpen ? "Đóng mục lục" : "Mở mục lục");
  }

  cards.forEach((card) => {
    card.addEventListener("click", () => selectBook(card));
    card.addEventListener("pointerenter", () => {
      card.dataset.hovered = "true";
    });
    card.addEventListener("pointerleave", () => {
      card.dataset.hovered = "false";
    });
  });

  window.addEventListener(
    "pointermove",
    (event) => {
      pointerX = event.clientX / window.innerWidth - 0.5;
      pointerY = event.clientY / window.innerHeight - 0.5;
      pointerClientX = event.clientX;
      pointerClientY = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(updateParallax);
    },
    { passive: true }
  );

  window.addEventListener("pointerleave", () => {
    pointerX = 0;
    pointerY = 0;
    pointerClientX = -10000;
    pointerClientY = -10000;
    if (!frame) frame = window.requestAnimationFrame(updateParallax);
  });

  closeButton.addEventListener("click", closeDetail);
  menuButton.addEventListener("click", () => toggleMenu());

  collectionButton.addEventListener("click", (event) => {
    if (body.dataset.mode === "detail") {
      event.preventDefault();
      closeDetail();
      return;
    }
    if (body.dataset.menu === "open") {
      toggleMenu(false);
    }
  });

  brandLink.addEventListener("click", () => {
    if (body.dataset.menu === "open") toggleMenu(false);
    if (body.dataset.mode === "detail") closeDetail();
  });

  document.addEventListener("click", (event) => {
    const jumpTrigger = event.target.closest("[data-jump-book]");
    if (jumpTrigger) {
      const targetId = jumpTrigger.dataset.jumpBook;
      const targetCard = cards.find((c) => c.dataset.book === targetId);
      stage.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
      if (targetCard) {
        window.setTimeout(() => selectBook(targetCard), reducedMotion.matches ? 0 : 480);
      }
      return;
    }

    if (event.target.closest("[data-menu-close]")) {
      toggleMenu(false);
      if (body.dataset.mode === "detail") closeDetail();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (body.dataset.menu === "open") {
        toggleMenu(false);
      } else {
        closeDetail();
      }
    }
  });

  const initialBook = new URLSearchParams(window.location.search).get("book");
  if (initialBook && BOOKS[initialBook]) {
    const initialCard = cards.find((c) => c.dataset.book === initialBook);
    if (initialCard) {
      window.requestAnimationFrame(() => selectBook(initialCard));
    }
  }
})();
