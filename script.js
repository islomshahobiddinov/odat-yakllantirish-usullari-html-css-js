const methods = [
  {
    icon: "⏱️",
    title: "2 daqiqa qoidasi",
    short: "Odatni juda kichik qadamdan boshlang — faqat 2 daqiqa.",
    detail:
      "James Clear usuli: yangi odatni 2 daqiqadan oshirmang. Sport — kiyinish; kitob — bir bet. Maqsad — odatni boshlash oson bo'lsin, keyin vaqt tabiiy oshadi.",
    tip: "Masalan: «Har kuni 2 daqiqa yugurish» deb yozing.",
  },
  {
    icon: "🔗",
    title: "Odat bog'lash (Habit Stacking)",
    short: "Yangi odatni mavjud odatdan keyin qo'shing.",
    detail:
      "«Men [mavjud odat] qilgach, [yangi odat] qilaman» formulasi. Masalan: «Tish yuvgach, 5 ta push-up qilaman».",
    tip: "Aniq vaqt va joy belgilang.",
  },
  {
    icon: "🎯",
    title: "Aniq reja (Implementation Intention)",
    short: "«Qachon, qayerda, nima» — uchta savolga javob bering.",
    detail:
      "«Men har kuni soat 7:00 da oshxonada 10 daqiqa ingliz tilini o'rganaman» kabi aniq reja muvaffaqiyatni 2–3 barobar oshiradi.",
    tip: "Rejani qog'ozga yozib, ko'rinadigan joyga osing.",
  },
  {
    icon: "🏠",
    title: "Muhitni sozlash",
    short: "Yaxshi odatni oson, yomon odatni qiyin qiling.",
    detail:
      "Sport kiyimini yotoq yoniga qo'ying. Telefonni boshqa xonada qoldiring. Vizual ishoralar miyani avtomatik yo'naltiradi.",
    tip: "Bir kechada bitta narsani o'zgartiring.",
  },
  {
    icon: "📊",
    title: "Odat jurnali",
    short: "Har kuni belgilang — ko'rinish muhim.",
    detail:
      "Kalendar yoki ilova orqali ketma-ket kunlarni kuzating. «Hech qachon ikki marta ketma-ket o'tkazib yubormang» qoidasi kuchli motivatsiya beradi.",
    tip: "Kechqurun 30 soniyada belgilang.",
  },
  {
    icon: "👥",
    title: "Hisobdorlik hamdoshi",
    short: "Do'st yoki oila a'zosi bilan odatni baham ko'ring.",
    detail:
      "Haftalik hisobot yuborish yoki birga mashq qilish muvaffaqiyat ehtimolini oshiradi. Ijtimoiy bosim — kuchli vosita.",
    tip: "Telegram guruhida kunlik «bajarildi» yuboring.",
  },
];

const weekPlan = [
  { day: "1-kun", title: "Maqsadni aniqlash", text: "Bitta aniq odat tanlang. Kichik va o'lchab bo'ladigan bo'lsin." },
  { day: "2-kun", title: "2 daqiqa versiyasi", text: "Odatni 2 daqiqaga qisqartiring. Boshlash — eng qiyin qism." },
  { day: "3-kun", title: "Ishora qo'yish", text: "Eslatma, qog'oz yoki narsani ko'rinadigan joyga qo'ying." },
  { day: "4-kun", title: "Muhitni o'zgartirish", text: "Bitta to'siqni olib tashlang yoki bitta qulaylik qo'shing." },
  { day: "5-kun", title: "Odat bog'lash", text: "Mavjud kundalik odatdan keyin yangisini rejalashtiring." },
  { day: "6-kun", title: "Kuzatuvchi boshlash", text: "Kalendar yoki ushbu saytdagi kuzatuvchidan foydalaning." },
  { day: "7-kun", title: "Baholash", text: "Nima ishladi? Keyingi hafta uchun bitta yaxshilash rejalashtiring." },
];

const tips = [
  { cat: "boshlash", text: "Kechasi kiyim tayyorlang — ertalab sport osonroq bo'ladi." },
  { cat: "boshlash", text: "Birinchi hafta mukammallik emas, davomiylik muhim." },
  { cat: "boshlash", text: "«Men sportchi emasman» o'rniga «Men har kuni harakat qilaman» deb ayting." },
  { cat: "davom", text: "Ketma-ketlik uzilsa — ertasi kuni qayta boshlang, o'zingizni ayblamang." },
  { cat: "davom", text: "Haftalik mukofot rejalashtiring — kichik, lekin yoqimli." },
  { cat: "davom", text: "Odatni 21 emas, 66 kun atrofida mustahkamlashga tayyor turing." },
  { cat: "muhit", text: "Yotoqdan uzoqda telefon zaryad qiling." },
  { cat: "muhit", text: "Sog'lom ovqatni ko'z oldingizga qo'ying." },
  { cat: "muhit", text: "Ish stolini tartibga keltirish — diqqat odatini qo'llab-quvvatlaydi." },
];

const quizQuestions = [
  {
    q: "Sizga eng qiyin nima?",
    options: [
      { text: "Boshlash", scores: { twoMin: 2, stack: 1 } },
      { text: "Davom ettirish", scores: { journal: 2, partner: 1 } },
      { text: "Vaqt topish", scores: { intention: 2, env: 1 } },
    ],
  },
  {
    q: "Qaysi yondashuv sizga yaqinroq?",
    options: [
      { text: "Kichik qadamlar", scores: { twoMin: 2 } },
      { text: "Aniq reja va jadval", scores: { intention: 2, journal: 1 } },
      { text: "Atrof-muhitni o'zgartirish", scores: { env: 2 } },
    ],
  },
  {
    q: "Kim bilan ishlashni xohlaysiz?",
    options: [
      { text: "Yolg'iz, shaxsiy kuzatuv", scores: { journal: 2, twoMin: 1 } },
      { text: "Do'st yoki oila bilan", scores: { partner: 2, stack: 1 } },
      { text: "Mavjud odatlarimga bog'lash", scores: { stack: 2, intention: 1 } },
    ],
  },
];

const quizResults = {
  twoMin: {
    title: "2 daqiqa qoidasi",
    text: "Sizga kichik qadamlar eng mos. Odatni 2 daqiqadan boshlang va asta-sekin vaqtni oshiring.",
  },
  stack: {
    title: "Odat bog'lash",
    text: "Yangi odatni allaqachon qilayotgan kundalik harakatdan keyin qo'shing — bu siz uchun eng tabiiy yo'l.",
  },
  intention: {
    title: "Aniq reja",
    text: "«Qachon, qayerda, nima» rejasi yozing va eslatma qo'ying — aniq reja sizning kuchli tomoningiz.",
  },
  env: {
    title: "Muhitni sozlash",
    text: "Uy yoki ish joyingizda bir narsani o'zgartiring — vizual ishoralar sizga katta yordam beradi.",
  },
  journal: {
    title: "Odat jurnali",
    text: "Kunlik belgilash va ketma-ketlikni kuzatish — sizning motivatsiya manbangiz bo'ladi.",
  },
  partner: {
    title: "Hisobdorlik hamdoshi",
    text: "Do'st yoki oila a'zosi bilan haftalik hisobot — siz ijtimoiy qo'llab-quvvatlashdan foydalanasiz.",
  },
};

const STORAGE_KEY = "odatlab_habits";

function getHabits() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveHabits(habits) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function calcStreak(completedDates) {
  const set = new Set(completedDates);
  if (!set.size) return 0;

  let streak = 0;
  const check = new Date();
  check.setHours(0, 0, 0, 0);

  if (!set.has(todayKey())) {
    check.setDate(check.getDate() - 1);
  }

  while (set.has(check.toISOString().slice(0, 10))) {
    streak++;
    check.setDate(check.getDate() - 1);
  }
  return streak;
}

function renderMethods() {
  const grid = document.getElementById("methodsGrid");
  grid.innerHTML = methods
    .map(
      (m, i) => `
    <article class="method-card" data-index="${i}">
      <div class="method-icon">${m.icon}</div>
      <h3>${m.title}</h3>
      <p class="method-short">${m.short}</p>
      <div class="method-detail">${m.detail}<p class="method-tip">💡 ${m.tip}</p></div>
    </article>
  `
    )
    .join("");

  grid.querySelectorAll(".method-card").forEach((card) => {
    card.addEventListener("click", () => {
      const wasExpanded = card.classList.contains("expanded");
      grid.querySelectorAll(".method-card").forEach((c) => c.classList.remove("expanded"));
      if (!wasExpanded) card.classList.add("expanded");
    });
  });
}

function renderTimeline() {
  const timeline = document.getElementById("timeline");
  timeline.innerHTML = weekPlan
    .map(
      (item) => `
    <li class="timeline-item">
      <span class="timeline-day">${item.day}</span>
      <h4>${item.title}</h4>
      <p>${item.text}</p>
    </li>
  `
    )
    .join("");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      });
    },
    { threshold: 0.2 }
  );
  timeline.querySelectorAll(".timeline-item").forEach((el) => observer.observe(el));
}

function renderTips(filter = "all") {
  const grid = document.getElementById("tipsGrid");
  grid.innerHTML = tips
    .map(
      (t) => `
    <article class="tip-card ${filter !== "all" && t.cat !== filter ? "hidden" : ""}" data-cat="${t.cat}">
      <span class="tip-cat">${t.cat === "boshlash" ? "Boshlash" : t.cat === "davom" ? "Davom" : "Muhit"}</span>
      <p>${t.text}</p>
    </article>
  `
    )
    .join("");
}

function updateProgress(streak) {
  const circle = document.getElementById("progressCircle");
  const countEl = document.getElementById("streakCount");
  const max = 66;
  const pct = Math.min(streak / max, 1);
  const circumference = 2 * Math.PI * 52;
  circle.style.strokeDasharray = circumference;
  circle.style.strokeDashoffset = circumference * (1 - pct);
  countEl.textContent = streak;
}

function renderWeekGrid(completedDates) {
  const grid = document.getElementById("weekGrid");
  const days = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"];
  const today = new Date();
  const dayOfWeek = today.getDay();
  const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;

  grid.innerHTML = days
    .map((label, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() + mondayOffset + i);
      const key = d.toISOString().slice(0, 10);
      const done = completedDates.includes(key);
      return `
      <div class="week-day ${done ? "done" : ""}">
        <span class="day-label">${label}</span>
        ${done ? "✓" : "·"}
      </div>
    `;
    })
    .join("");
}

function renderHabits() {
  const habits = getHabits();
  const list = document.getElementById("habitList");
  const hint = document.getElementById("trackerHint");
  const active = habits.find((h) => h.active) || habits[0];

  list.innerHTML = habits
    .map(
      (h) => `
    <li class="habit-item ${h.active ? "active" : ""}" data-id="${h.id}">
      <span>${h.name}</span>
      <div>
        <button type="button" class="btn-done" data-id="${h.id}" ${h.completedDates?.includes(todayKey()) ? "disabled" : ""}>
          ${h.completedDates?.includes(todayKey()) ? "Bajarildi ✓" : "Bugun"}
        </button>
        <button type="button" class="btn-delete" data-delete="${h.id}">×</button>
      </div>
    </li>
  `
    )
    .join("");

  if (active) {
    const streak = calcStreak(active.completedDates || []);
    updateProgress(streak);
    renderWeekGrid(active.completedDates || []);
    const doneToday = active.completedDates?.includes(todayKey());
    hint.textContent = doneToday
      ? "Ajoyib! Bugungi odat bajarildi. Ertaga davom eting!"
      : "Bugun odatni bajardingizmi? «Bugun» tugmasini bosing.";
  } else {
    updateProgress(0);
    renderWeekGrid([]);
    hint.textContent = "Yuqorida odat qo'shing va kuzatishni boshlang.";
  }

  list.querySelectorAll(".habit-item").forEach((item) => {
    item.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      const id = item.dataset.id;
      const updated = habits.map((h) => ({ ...h, active: h.id === id }));
      saveHabits(updated);
      renderHabits();
    });
  });

  list.querySelectorAll(".btn-done").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.dataset.id;
      const updated = habits.map((h) => {
        if (h.id !== id) return h;
        const dates = h.completedDates || [];
        if (dates.includes(todayKey())) return h;
        return { ...h, completedDates: [...dates, todayKey()] };
      });
      saveHabits(updated);
      renderHabits();
    });
  });

  list.querySelectorAll(".btn-delete").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.dataset.delete;
      saveHabits(habits.filter((h) => h.id !== id));
      renderHabits();
    });
  });
}

function initTracker() {
  document.getElementById("habitForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("habitInput");
    const name = input.value.trim();
    if (!name) return;

    const habits = getHabits();
    habits.forEach((h) => (h.active = false));
    habits.push({
      id: Date.now().toString(),
      name,
      active: true,
      completedDates: [],
    });
    saveHabits(habits);
    input.value = "";
    renderHabits();
  });
}

function initFilters() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderTips(btn.dataset.filter);
    });
  });
}

let quizStep = 0;
const quizScores = {};

function renderQuiz() {
  const body = document.getElementById("quizBody");
  const result = document.getElementById("quizResult");

  if (quizStep >= quizQuestions.length) {
    body.classList.add("hidden");
    result.classList.remove("hidden");
    const winner = Object.entries(quizScores).sort((a, b) => b[1] - a[1])[0]?.[0] || "twoMin";
    const r = quizResults[winner];
    document.getElementById("quizResultTitle").textContent = r.title;
    document.getElementById("quizResultText").textContent = r.text;
    return;
  }

  body.classList.remove("hidden");
  result.classList.add("hidden");
  const q = quizQuestions[quizStep];
  body.innerHTML = `
    <p class="quiz-progress">Savol ${quizStep + 1} / ${quizQuestions.length}</p>
    <h3>${q.q}</h3>
    <div class="quiz-options">
      ${q.options
        .map(
          (opt, i) => `
        <button type="button" class="quiz-option" data-opt="${i}">${opt.text}</button>
      `
        )
        .join("")}
    </div>
  `;

  body.querySelectorAll(".quiz-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      const opt = q.options[Number(btn.dataset.opt)];
      Object.entries(opt.scores).forEach(([k, v]) => {
        quizScores[k] = (quizScores[k] || 0) + v;
      });
      quizStep++;
      renderQuiz();
    });
  });
}

function initQuiz() {
  document.getElementById("quizRetry").addEventListener("click", () => {
    quizStep = 0;
    Object.keys(quizScores).forEach((k) => delete quizScores[k]);
    renderQuiz();
  });
  renderQuiz();
}

function initNav() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");
    links.classList.toggle("open");
    const isOpen = links.classList.contains("open");
    toggle.setAttribute("aria-label", isOpen ? "Menyuni yopish" : "Menyuni ochish");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  links.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      toggle.classList.remove("active");
      links.classList.remove("open");
    });
  });
}

function initScrollTop() {
  const btn = document.getElementById("scrollTop");
  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 400);
  });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

document.addEventListener("DOMContentLoaded", () => {
  renderMethods();
  renderTimeline();
  renderTips();
  initTracker();
  renderHabits();
  initFilters();
  initQuiz();
  initNav();
  initScrollTop();
});
