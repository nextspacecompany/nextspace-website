// Mobile nav
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // auto close when click link (mobile)
  navLinks.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// Reveal on scroll
const els = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) e.target.classList.add("in");
  });
}, { threshold: 0.12 });

els.forEach(el => io.observe(el));

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Fake submit (demo)
const fakeSubmit = document.getElementById("fakeSubmit");
if (fakeSubmit) {
  fakeSubmit.addEventListener("click", () => {
    alert("ได้รับข้อมูลแล้ว (ตัวอย่างฟอร์ม) — ถ้าต้องการเชื่อมส่งเข้า Email/LINE OA บอกผมได้เลย");
  });
}
