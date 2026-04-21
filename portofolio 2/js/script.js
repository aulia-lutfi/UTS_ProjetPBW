// ================= TYPING EFFECT =================
const textList = ["UI UX Designer", "Frontend Developer", "Web Designer"];
let textIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const typing = document.getElementById("typing");
  if (!typing) return;
  const currentText = textList[textIndex];
  if (!deleting) {
    typing.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentText.length) {
      deleting = true;
      setTimeout(typeEffect, 1500);
      return;
    }
  } else {
    typing.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      textIndex = (textIndex + 1) % textList.length;
    }
  }
  setTimeout(typeEffect, deleting ? 60 : 120);
}

// ================= NAVBAR =================
function initNavbar() {
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section");
  const navbar = document.querySelector(".navbar");

  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navLinks.forEach((nav) => nav.classList.remove("active"));
      this.classList.add("active");
    });
  });

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    // Navbar background
    if (scrollY > 20) {
      navbar.classList.add("scrolling");
    } else {
      navbar.classList.remove("scrolling");
    }
    const opacity = Math.min(scrollY / 300, 0.9);
    navbar.style.background = `rgba(0, 0, 0, ${opacity})`;

    // Active nav link
    let current = scrollY < 100 ? "hero" : "";
    sections.forEach((section) => {
      if (scrollY >= section.offsetTop - 100) {
        current = section.getAttribute("id");
      }
    });
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  });
}

// ================= SKILL CARDS ANIMATION =================
function initSkillCards() {
  const cards = document.querySelectorAll(".skill-card");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("show");
      });
    },
    { threshold: 0.2 },
  );
  cards.forEach((card) => observer.observe(card));
}

// ================= KOMENTAR SYSTEM =================
const BASE_URL = "https://ol-portofolio.xo.je/portofolio";

// --- Kirim form contact utama ---
function initContactForm() {
  const form = document.getElementById("formKomentar");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const btn = this.querySelector("button[type='submit']");
    btn.disabled = true;
    btn.textContent = "SENDING...";

    fetch(BASE_URL + "/simpan_komentar.php", {
      method: "POST",
      body: new FormData(this),
    })
      .then((res) => res.json())
      .then((data) => {
        const responseDiv = document.getElementById("response");
        if (data.status === "success") {
          responseDiv.innerHTML = `<p style="color:#00d4aa; margin-top:10px;">✅ ${data.pesan}</p>`;
          this.reset();
        } else {
          responseDiv.innerHTML = `<p style="color:#ff4d4d; margin-top:10px;">❌ ${data.pesan}</p>`;
        }
      })
      .catch(() => {
        document.getElementById("response").innerHTML =
          `<p style="color:#ff4d4d; margin-top:10px;">❌ Gagal terhubung ke server.</p>`;
      })
      .finally(() => {
        btn.disabled = false;
        btn.textContent = "START CONVERSATION ↗";
      });
  });
}

// --- Helper avatar warna ---
const _avPalette = [
  ["rgba(0,229,160,0.18)", "#00e5a0"],
  ["rgba(99,102,241,0.2)", "#a5b4fc"],
  ["rgba(251,146,60,0.18)", "#fb923c"],
  ["rgba(236,72,153,0.18)", "#f9a8d4"],
  ["rgba(56,189,248,0.18)", "#7dd3fc"],
  ["rgba(250,204,21,0.15)", "#fde047"],
];
function _avColor(name) {
  let h = 0;
  for (let c of name) h = (h * 31 + c.charCodeAt(0)) % _avPalette.length;
  return _avPalette[h];
}
function _initials(n) {
  return n
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function formatTime(waktu) {
  const d = new Date(waktu);
  return d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
}

// --- Load live comments ---
function loadLiveComment() {
  fetch(BASE_URL + "/ambil_live.php")
    .then((res) => res.json())
    .then((data) => {
      const container = document.getElementById("listKomentar");
      if (!container) return;

      document.getElementById("commentCount").textContent = data.length;

      if (data.length === 0) {
        container.innerHTML = `<p style="text-align:center; color:#555; padding:20px; font-size:13px;">Belum ada komentar. Jadilah yang pertama! 👋</p>`;
        return;
      }

      container.innerHTML = "";
      data.forEach((item) => {
        const [bg, fg] = _avColor(item.nama);
        const div = document.createElement("div");
        div.className = "chat-item";
        div.innerHTML = `
          <div class="chat-avatar" style="background:${bg}; color:${fg}; border:1px solid ${fg}33;">
            ${_initials(item.nama)}
          </div>
          <div class="chat-body">
            <div class="chat-top">
              <span class="chat-name">${item.nama}</span>
              <span class="chat-time">${formatTime(item.waktu)}</span>
            </div>
            <div class="chat-text">${item.pesan}</div>
          </div>
        `;
        container.appendChild(div);
      });
      container.scrollTop = container.scrollHeight;
    })
    .catch((err) => console.error("Gagal load live comment:", err));
}

// --- Kirim live comment ---
function initLiveComment() {
  const sendBtn = document.getElementById("liveSendBtn");
  const pesanEl = document.getElementById("livePesan");
  if (!sendBtn || !pesanEl) return;

  function kirimLive() {
    const nama = document.getElementById("liveNama").value.trim();
    const pesan = pesanEl.value.trim();

    if (!nama) {
      alert("Masukkan nama kamu dulu!");
      document.getElementById("liveNama").focus();
      return;
    }
    if (!pesan) {
      alert("Pesannya kosong nih!");
      pesanEl.focus();
      return;
    }

    sendBtn.disabled = true;
    sendBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Mengirim...`;

    const formData = new FormData();
    formData.append("nama", nama);
    formData.append("pesan", pesan);

    const photoFile = document.getElementById("livePhoto")?.files[0];
    if (photoFile) formData.append("foto", photoFile);

    fetch(BASE_URL + "/simpan_live.php", {
      method: "POST",
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          pesanEl.value = "";
          document.getElementById("liveNama").value = "";

          // tampilkan pesan sukses
          const successEl = document.getElementById("lc-success");
          if (successEl) {
            successEl.style.display = "flex";
            setTimeout(() => (successEl.style.display = "none"), 3000);
          }

          loadLiveComment();
        } else {
          alert("Gagal kirim: " + data.pesan);
        }
      })
      .catch(() => alert("Gagal terhubung ke server."))
      .finally(() => {
        sendBtn.disabled = false;
        sendBtn.innerHTML = `<i class="fa-solid fa-paper-plane"></i> Post Comment`;
      });
  }

  sendBtn.addEventListener("click", kirimLive);

  // Enter untuk kirim (Shift+Enter = newline)
  pesanEl.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      kirimLive();
    }
  });
}

// ================= INIT =================
document.addEventListener("DOMContentLoaded", function () {
  typeEffect();
  initNavbar();
  initSkillCards();
  initContactForm();
  initLiveComment();

  // Load live comments saat halaman terbuka
  loadLiveComment();

  // Auto-refresh live comments setiap 5 detik
  setInterval(loadLiveComment, 5000);
});
