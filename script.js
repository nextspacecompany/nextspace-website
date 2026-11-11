/* Next Space Innovation — interactions */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------------- Language ---------------- */
  let lang = "th";
  try { lang = localStorage.getItem("ns-lang") || (navigator.language || "th").slice(0, 2); } catch (e) {}
  if (lang !== "en") lang = "th";
  const setLang = (l) => {
    lang = l;
    root.dataset.lang = l;
    root.lang = l;
    try { localStorage.setItem("ns-lang", l); } catch (e) {}
    document.dispatchEvent(new CustomEvent("langchange"));
  };
  setLang(lang);
  $("#langToggle").addEventListener("click", () => setLang(lang === "th" ? "en" : "th"));

  /* ---------------- Work data ---------------- */
  const WORKS = [
    { id: "hrm", cat: "biz", size: "lg", img: "assets/work/hrm.jpg",
      tag: "HRM & Employee Management",
      title: { th: "HRM & EMP — ระบบบริหารงานบุคคล", en: "HRM & EMP — People Management" },
      short: { th: "พนักงาน เวลา เงินเดือน และเอกสาร ในระบบเดียว", en: "Staff, time, payroll and documents in one place" },
      desc: { th: "จัดการพนักงาน งานเวลา เงินเดือน และเอกสารทุกอย่างในระบบเดียว ครบ ใช้ง่าย ปลอดภัย รองรับทั้งเว็บและมือถือ", en: "Employees, attendance, payroll and documents in one secure, easy system — on web and mobile." },
      feat: { th: ["จัดการข้อมูลพนักงาน โครงสร้างองค์กร", "ลงเวลาเข้า-ออกงาน ตารางเวลา", "ระบบลางาน และอนุมัติออนไลน์", "เงินเดือน (Payroll) คำนวณอัตโนมัติ", "ประเมินผลงาน (KPI) และ JD", "เอกสารอิเล็กทรอนิกส์"], en: ["Employee records & org structure", "Time attendance & shift schedules", "Online leave requests & approvals", "Automatic payroll", "KPI evaluation & job descriptions", "Electronic documents"] } },
    { id: "pos", cat: "biz", size: "lg", img: "assets/work/pos.jpg",
      tag: "Rental · POS · Accounting · Logistics",
      title: { th: "ระบบบริหารธุรกิจครบวงจร", en: "All-in-one Business Suite" },
      short: { th: "เช่าอุปกรณ์ หน้าร้าน บัญชี ขนส่ง และเคลมสินค้า", en: "Rentals, POS, accounting, delivery and claims" },
      desc: { th: "ตั้งแต่เช่าอุปกรณ์ หน้าร้าน บัญชี ขนส่ง และเคลมสินค้า เชื่อมทุกกระบวนการไว้ในระบบเดียว", en: "From equipment rental and point of sale to accounting, delivery and warranty claims — every process connected." },
      feat: { th: ["ระบบเช่าอุปกรณ์", "POS หน้าร้าน", "บัญชีรับ-จ่าย / เครดิต-เดบิต", "งบการเงิน และกำไรขาดทุน", "ขนส่ง และติดตามงาน", "ระบบเคลมสินค้า"], en: ["Equipment rental", "Point of sale", "Receivables / payables, credit & debit", "Financial statements & P&L", "Delivery & job tracking", "Warranty claims"] } },
    { id: "car", cat: "svc", img: "assets/work/car.jpg",
      tag: "Car Rental & Fleet",
      title: { th: "Car Rental Management", en: "Car Rental Management" },
      short: { th: "เช่าง่าย คุมต้นทุนได้ ดูแลทุกการเดินทาง", en: "Easy rentals, controlled costs, tracked trips" },
      desc: { th: "ระบบบริหารจัดการเช่ารถครบวงจร เช่าง่าย ควบคุมต้นทุนได้ ดูแลทุกการเดินทาง", en: "End-to-end car rental and fleet management: simple bookings, cost control and trip tracking." },
      feat: { th: ["จองรถ รายวัน / รายเดือน", "จัดการรถและคนขับ", "คำนวณค่าใช้จ่ายอัตโนมัติ", "จุดรับ-ส่ง และติดตามเส้นทาง GPS", "แจ้งเหตุฉุกเฉิน และจัดการสัญญา", "รายงาน และเชื่อมต่อบัญชี / POS"], en: ["Daily / monthly bookings", "Vehicle & driver management", "Automatic cost calculation", "Pick-up points & GPS route tracking", "Incident alerts & contracts", "Reports, linked to accounting & POS"] } },
    { id: "factory", cat: "ops", img: "assets/work/factory.jpg",
      tag: "Manufacturing",
      title: { th: "Factory Production Management", en: "Factory Production Management" },
      short: { th: "ควบคุมทุกขั้นตอนการผลิต ตั้งแต่ออเดอร์ถึงคลัง", en: "Every production step, from order to warehouse" },
      desc: { th: "ควบคุมทุกขั้นตอนการผลิต ตั้งแต่รับออเดอร์ วางแผน ผลิต ติดตามสถานะ จัดการสต็อก และวิเคราะห์ผลการผลิต", en: "Control production end-to-end: orders, planning, tracking, stock and output analytics." },
      feat: { th: ["จัดการออเดอร์ผลิต", "วางแผนการผลิต (FIFO)", "จัดการวัตถุดิบ / สต็อก", "ติดตามการผลิตแบบเรียลไทม์", "ตรวจสอบของเสีย (QC)", "คลังสินค้า WIP / FG และรายงาน"], en: ["Production orders", "Production planning (FIFO)", "Raw materials & stock", "Real-time production tracking", "Defect inspection (QC)", "WIP / FG warehouse & reports"] } },
    { id: "construction", cat: "ops", img: "assets/work/construction.jpg",
      tag: "Construction",
      title: { th: "Construction Project Management", en: "Construction Project Management" },
      short: { th: "ต้นทุน รายได้ เอกสาร ตั้งแต่ BOQ จนส่งมอบ", en: "Costs, revenue and documents from BOQ to handover" },
      desc: { th: "ระบบบริหารจัดการโครงการก่อสร้างครบวงจร ควบคุมต้นทุน รายได้ เอกสาร และผลกำไรของแต่ละโครงการ ตั้งแต่ใบเสนอราคา (BOQ) จนถึงการส่งมอบงาน", en: "Control cost, revenue, documents and profit for every project — from BOQ quotation to handover." },
      feat: { th: ["ออกใบเสนอราคา / BOQ", "สัญญาและอนุมัติโครงการ", "ควบคุมต้นทุนค่าใช้จ่าย", "จัดการผู้รับเหมาช่วง", "เอกสารภาษี และแจ้งเตือนเก็บเงิน", "สรุปกำไร-ขาดทุนรายโครงการ"], en: ["Quotations / BOQ", "Contracts & project approval", "Cost control", "Subcontractor management", "Tax documents & payment reminders", "Profit & loss per project"] } },
    { id: "hotel", cat: "svc", size: "lg", img: "assets/work/hotel.jpg",
      tag: "Hotel & Pet Hotel",
      title: { th: "Hotel & Service Reservation", en: "Hotel & Service Reservation" },
      short: { th: "จองห้องพัก โรงแรมสัตว์เลี้ยง และบริการเสริม", en: "Rooms, pet hotel and add-on services" },
      desc: { th: "ระบบจองห้องพักและบริการโรงแรมครบวงจร รองรับทั้งโรงแรมสำหรับคนและสัตว์เลี้ยง พร้อมบริการเสริม การชำระเงิน และรายงาน", en: "Reservations for hotels and pet hotels, with add-on services, payments and reports." },
      feat: { th: ["ปฏิทินการจองห้องพัก", "จัดการประเภทห้อง Standard / Deluxe / Suite", "โรงแรมสำหรับสัตว์เลี้ยง", "บริการเสริม", "ค่าใช้จ่ายและการชำระเงิน", "รายงานและสรุปยอด"], en: ["Booking calendar", "Room types: Standard / Deluxe / Suite", "Pet hotel", "Add-on services", "Charges & payments", "Reports & summaries"] } },
    { id: "edu", cat: "svc", size: "lg", img: "assets/work/education.jpg",
      tag: "Education",
      title: { th: "Education Exam System", en: "Education Exam System" },
      short: { th: "คลังข้อสอบ ทำแบบทดสอบออนไลน์ และวิเคราะห์ผล", en: "Question bank, online tests and analytics" },
      desc: { th: "ระบบทำแบบทดสอบสำหรับสถานศึกษา สร้าง จัดการ และทำแบบทดสอบออนไลน์ พร้อมวิเคราะห์ผลและติดตามพัฒนาการของนักเรียน", en: "Create, manage and take tests online, with results analysis and student progress tracking." },
      feat: { th: ["คลังข้อสอบ แยกหมวดหมู่", "สุ่มข้อสอบ ทำแบบทดสอบบนมือถือ", "ตรวจคำตอบพร้อมเฉลย", "กระดานสนทนา", "แดชบอร์ดผู้ดูแล และรายงานวิเคราะห์", "นำเข้าข้อสอบจากไฟล์ Excel"], en: ["Categorised question bank", "Random quizzes on mobile", "Instant grading with explanations", "Discussion board", "Admin dashboard & analytics", "Import questions from Excel"] } }
  ];

  const arrow = '<svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg>';
  const grid = $("#workGrid");
  grid.innerHTML = WORKS.map((w, i) => `
    <article class="work spot reveal ${w.size === "lg" ? "lg" : ""}" data-cat="${w.cat}" data-i="${i}" tabindex="0" role="button" aria-label="${w.title.en}">
      <div class="work-media"><img src="${w.img}" alt="${w.title.en}" loading="lazy" /></div>
      <span class="work-open">${arrow}</span>
      <div class="work-body">
        <span class="eyebrow">${w.tag}</span>
        <h3><span class="th">${w.title.th}</span><span class="en">${w.title.en}</span></h3>
        <p><span class="th">${w.short.th}</span><span class="en">${w.short.en}</span></p>
      </div>
    </article>`).join("");

  /* filters */
  $$("#filters button").forEach((b) => b.addEventListener("click", () => {
    $$("#filters button").forEach((x) => x.classList.toggle("active", x === b));
    const f = b.dataset.f;
    $$(".work").forEach((card, i) => {
      const show = f === "all" || card.dataset.cat === f;
      card.classList.toggle("hide", !show);
      if (show && !reduce) card.animate(
        [{ opacity: 0, transform: "translateY(24px) scale(.97)" }, { opacity: 1, transform: "none" }],
        { duration: 600, delay: i * 50, easing: "cubic-bezier(.2,.7,.1,1)", fill: "backwards" });
    });
  }));

  /* modal */
  const modal = $("#modal");
  let current = null;
  const fillModal = () => {
    if (!current) return;
    $("#modalImg").src = current.img;
    $("#modalImg").alt = current.title.en;
    $("#modalTag").textContent = current.tag;
    $("#modalTitle").textContent = current.title[lang];
    $("#modalDesc").textContent = current.desc[lang];
    $("#modalFeat").innerHTML = current.feat[lang].map((f) => `<li>${f}</li>`).join("");
  };
  const openModal = (i) => {
    current = WORKS[i]; fillModal();
    modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("lock");
    $(".modal-close", modal).focus({ preventScroll: true });
  };
  const closeModal = () => {
    modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lock");
  };
  grid.addEventListener("click", (e) => { const c = e.target.closest(".work"); if (c) openModal(+c.dataset.i); });
  grid.addEventListener("keydown", (e) => { const c = e.target.closest(".work"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openModal(+c.dataset.i); } });
  $$("[data-close]", modal).forEach((el) => el.addEventListener("click", closeModal));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
  document.addEventListener("langchange", fillModal);

  /* ---------------- Loader ---------------- */
  const hideLoader = () => $("#loader").classList.add("done");
  window.addEventListener("load", () => setTimeout(hideLoader, 350));
  setTimeout(hideLoader, 2500);

  /* ---------------- Nav ---------------- */
  const nav = $("#nav");
  $("#burger").addEventListener("click", () => nav.classList.toggle("open"));
  $$("#navLinks a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));

  const progress = $("#scrollProgress");
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle("scrolled", y > 30);
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* active section link */
  const links = $$("#navLinks a");
  const secIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("section[id]").forEach((s) => secIO.observe(s));

  /* ---------------- Reveal + counters ---------------- */
  const countUp = (el) => {
    const to = +el.dataset.to;
    if (reduce) { el.textContent = to; return; }
    const dur = 1600, t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const sibs = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
      el.style.transitionDelay = Math.min(sibs.indexOf(el), 6) * 90 + "ms";
      el.classList.add("in");
      $$(".count", el).forEach(countUp);
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---------------- Typer ---------------- */
  const words = {
    th: ["Mobile Application", "Web Application", "ระบบ ERP องค์กร", "ระบบ POS & บัญชี", "ระบบ HR & Payroll", "Platform ของคุณเอง"],
    en: ["Mobile Applications", "Web Applications", "Enterprise ERP", "POS & Accounting", "HR & Payroll", "your own Platform"]
  };
  const typer = $("#typer");
  let wi = 0, ci = 0, deleting = false, tTimer;
  const tick = () => {
    const list = words[lang], w = list[wi % list.length];
    ci += deleting ? -1 : 1;
    typer.textContent = w.slice(0, ci);
    let delay = deleting ? 35 : 70;
    if (!deleting && ci === w.length) { deleting = true; delay = 1800; }
    else if (deleting && ci === 0) { deleting = false; wi++; delay = 300; }
    tTimer = setTimeout(tick, delay);
  };
  if (reduce) typer.textContent = words[lang][0]; else tick();
  document.addEventListener("langchange", () => {
    if (reduce) { typer.textContent = words[lang][0]; return; }
    clearTimeout(tTimer); ci = 0; deleting = false; tick();
  });

  /* ---------------- Pointer effects ---------------- */
  if (finePointer && !reduce) {
    const glow = $("#cursorGlow");
    let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy;
    addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() {
      gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12;
      glow.style.transform = `translate(${gx}px,${gy}px)`;
      requestAnimationFrame(loop);
    })();

    // spotlight on cards
    document.addEventListener("pointermove", (e) => {
      const c = e.target.closest && e.target.closest(".spot");
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", e.clientX - r.left + "px");
      c.style.setProperty("--my", e.clientY - r.top + "px");
    }, { passive: true });

    // tilt
    const tilt = (el, max) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(1000px) rotateY(${x * max}deg) rotateX(${-y * max}deg) translateY(-4px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    };
    const hv = $("#heroVisual"), dev = $(".device", hv);
    hv.addEventListener("pointermove", (e) => {
      const r = hv.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      dev.style.transform = `perspective(1100px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
    });
    hv.addEventListener("pointerleave", () => { dev.style.transform = ""; });
    $$(".work").forEach((w) => tilt(w, 6));

    // magnetic buttons
    $$(".magnetic").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      b.addEventListener("pointerleave", () => { b.style.transform = ""; });
    });
  } else {
    $("#cursorGlow").style.display = "none";
  }

  /* ---------------- Starfield / network canvas ---------------- */
  const cv = $("#starfield"), ctx = cv.getContext("2d");
  let W, H, DPR, stars = [], nodes = [], mouse = { x: -999, y: -999 }, running = true;
  const resize = () => {
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * DPR; cv.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const area = W * H;
    stars = Array.from({ length: Math.round(area / 3500) }, () => ({
      x: Math.random() * W, y: Math.random() * H, z: Math.random() * 0.8 + 0.2, tw: Math.random() * Math.PI * 2
    }));
    const n = Math.min(70, Math.round(area / 22000));
    nodes = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      c: Math.random() < 0.5 ? "34,211,238" : "167,139,250"
    }));
  };
  resize();
  addEventListener("resize", resize);
  cv.parentElement.addEventListener("pointermove", (e) => {
    const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  cv.parentElement.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });
  let looping = false;
  const start = () => { if (running && !looping) { looping = true; requestAnimationFrame(draw); } };
  new IntersectionObserver(([en]) => { running = en.isIntersecting; start(); }).observe(cv);

  let t = 0;
  function draw() {
    if (!running) { looping = false; return; }
    t += 0.016;
    ctx.clearRect(0, 0, W, H);
    const px = mouse.x > 0 ? (mouse.x / W - 0.5) : 0, py = mouse.y > 0 ? (mouse.y / H - 0.5) : 0;
    for (const s of stars) {
      const a = 0.35 + Math.sin(t * 2 + s.tw) * 0.3;
      ctx.fillStyle = `rgba(220,228,255,${a * s.z})`;
      const x = s.x - px * 30 * s.z, y = (s.y + (reduce ? 0 : t * 6 * s.z)) % H - py * 30 * s.z;
      ctx.fillRect(x, y, s.z * 1.6, s.z * 1.6);
    }
    for (const n of nodes) {
      if (!reduce) { n.x += n.vx; n.y += n.vy; }
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
      const dx = n.x - mouse.x, dy = n.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 140 && d > 0) { n.x += dx / d * 1.2; n.y += dy / d * 1.2; }
    }
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 150) {
          ctx.strokeStyle = `rgba(${a.c},${(1 - d / 150) * 0.28})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (md < 200) {
        ctx.strokeStyle = `rgba(34,211,238,${(1 - md / 200) * 0.5})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
      ctx.fillStyle = `rgba(${a.c},.9)`;
      ctx.beginPath(); ctx.arc(a.x, a.y, 1.8, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduce) requestAnimationFrame(draw); else looping = false;
  }
  start();

  /* ---------------- misc ---------------- */
  $("#year").textContent = new Date().getFullYear();
})();
