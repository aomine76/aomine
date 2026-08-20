// ============ NAVBAR: mobile menu ============
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  const icon = navToggle.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-xmark');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    const icon = navToggle.querySelector('i');
    icon.classList.add('fa-bars');
    icon.classList.remove('fa-xmark');
  });
});

// ============ SCROLL REVEAL (fade-in) ============
const revealTargets = document.querySelectorAll('.card, .steps-list li, .symptom-item, .checklist-box, .checker-box, .quiz-box');
revealTargets.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => observer.observe(el));

// ============ FITUR: CEK LINGKUNGAN RUMAH ============
const checkBtn = document.getElementById('checkBtn');
const resetBtn = document.getElementById('resetBtn');
const checkerForm = document.getElementById('checkerForm');
const checkerResult = document.getElementById('checkerResult');

checkBtn.addEventListener('click', () => {
  const checked = checkerForm.querySelectorAll('input[name="risk"]:checked').length;
  checkerResult.classList.remove('result-good', 'result-mid', 'result-bad');
  checkerResult.classList.add('show');

  if (checked === 0) {
    checkerResult.classList.add('result-good');
    checkerResult.innerHTML = '<i class="fa-solid fa-circle-check"></i> Hebat! Tidak ada kondisi yang kamu tandai. Tetap lakukan pemeriksaan lingkungan secara rutin.';
  } else if (checked <= 2) {
    checkerResult.classList.add('result-mid');
    checkerResult.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Masih ada beberapa hal yang perlu diperhatikan. Yuk, lakukan 3M Plus.';
  } else {
    checkerResult.classList.add('result-bad');
    checkerResult.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Perlu perhatian lebih. Segera lakukan pemeriksaan dan pembersihan lingkungan rumah.';
  }
});

resetBtn.addEventListener('click', () => {
  checkerForm.reset();
  checkerResult.classList.remove('show', 'result-good', 'result-mid', 'result-bad');
  checkerResult.innerHTML = '';
});

// ============ KUIS DBD ============
const quizData = [
  {
    question: "DBD disebabkan oleh...",
    options: ["Bakteri", "Virus dengue", "Jamur", "Cacing"],
    correct: 1
  },
  {
    question: "Salah satu cara utama mencegah perkembangbiakan nyamuk adalah...",
    options: ["Membiarkan tempat air terbuka", "Mengurangi kebersihan rumah", "Melakukan 3M Plus", "Menyimpan barang bekas"],
    correct: 2
  },
  {
    question: "Apa yang harus dilakukan apabila ditemukan tanda bahaya DBD?",
    options: ["Menunggu sampai membaik", "Segera mencari pertolongan medis", "Membiarkan penderita beristirahat tanpa pemantauan", "Mengabaikan gejala"],
    correct: 1
  },
  {
    question: 'Salah satu contoh tindakan "Menutup" adalah...',
    options: ["Membiarkan bak mandi terbuka", "Menutup rapat tempat penampungan air", "Membuang air sembarangan", "Menyimpan barang bekas"],
    correct: 1
  },
  {
    question: "Siapa yang dapat berperan dalam pencegahan DBD?",
    options: ["Hanya tenaga kesehatan", "Hanya pemerintah", "Hanya kader", "Keluarga dan masyarakat"],
    correct: 3
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const quizBox = document.getElementById('quizBox');
const quizResult = document.getElementById('quizResult');
const quizCount = document.getElementById('quizCount');
const quizQuestion = document.getElementById('quizQuestion');
const quizOptions = document.getElementById('quizOptions');
const quizNextBtn = document.getElementById('quizNextBtn');
const quizProgressBar = document.getElementById('quizProgressBar');
const quizScoreText = document.getElementById('quizScoreText');
const quizMessageText = document.getElementById('quizMessageText');
const quizRestartBtn = document.getElementById('quizRestartBtn');

function renderQuestion() {
  answered = false;
  quizNextBtn.disabled = true;
  const q = quizData[currentQuestion];

  quizCount.textContent = `Pertanyaan ${currentQuestion + 1} dari ${quizData.length}`;
  quizProgressBar.style.width = `${((currentQuestion + 1) / quizData.length) * 100}%`;
  quizQuestion.textContent = q.question;
  quizNextBtn.textContent = currentQuestion === quizData.length - 1 ? 'Lihat Hasil' : 'Lanjut';

  quizOptions.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quiz-option';
    btn.textContent = opt;
    btn.addEventListener('click', () => selectAnswer(idx, btn));
    quizOptions.appendChild(btn);
  });
}

function selectAnswer(idx, btnEl) {
  if (answered) return;
  answered = true;
  const q = quizData[currentQuestion];
  const allBtns = quizOptions.querySelectorAll('.quiz-option');

  allBtns.forEach(b => b.setAttribute('disabled', 'true'));

  if (idx === q.correct) {
    score++;
    btnEl.classList.add('correct');
  } else {
    btnEl.classList.add('incorrect');
    allBtns[q.correct].classList.add('correct');
  }

  quizNextBtn.disabled = false;
}

quizNextBtn.addEventListener('click', () => {
  if (currentQuestion < quizData.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showQuizResult();
  }
});

function showQuizResult() {
  quizBox.hidden = true;
  quizResult.hidden = false;

  const percent = Math.round((score / quizData.length) * 100);
  quizScoreText.textContent = `${score} dari ${quizData.length} benar (${percent}%)`;

  if (percent >= 80) {
    quizMessageText.textContent = 'Hebat! Pemahaman kamu tentang pencegahan DBD sudah baik.';
  } else if (percent >= 60) {
    quizMessageText.textContent = 'Bagus! Namun masih perlu mengingat kembali beberapa materi.';
  } else {
    quizMessageText.textContent = 'Yuk, pelajari kembali materi DBD dan 3M Plus.';
  }
}

quizRestartBtn.addEventListener('click', () => {
  currentQuestion = 0;
  score = 0;
  quizResult.hidden = true;
  quizBox.hidden = false;
  renderQuestion();
});

renderQuestion();

// ============ PESAN PENUTUP ============
const closingBtn = document.getElementById('closingBtn');
const closingResponse = document.getElementById('closingResponse');

closingBtn.addEventListener('click', () => {
  closingResponse.hidden = false;
  closingBtn.style.display = 'none';
});
