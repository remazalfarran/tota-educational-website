/* ===== بيانات الدروس ===== */

// العربية
let arabicCompleted = 8;
let arabicTotal = 12;

// الإنجليزية
let englishCompleted = 6;
let englishTotal = 10;

/* ===== حساب النسب ===== */
let arabicPercent = Math.round((arabicCompleted / arabicTotal) * 100);
let englishPercent = Math.round((englishCompleted / englishTotal) * 100);

// التقدم الكلي (متوسط المادتين)
let totalPercent = Math.round((arabicPercent + englishPercent) / 2);

/* ===== عرض النتائج ===== */

// العربية
document.getElementById("arabicProgress").style.width = arabicPercent + "%";
document.getElementById("arabicText").innerText = arabicPercent + "%";
document.getElementById("arabicLessons").innerText =
  arabicCompleted + " / " + arabicTotal;

// الإنجليزية
document.getElementById("englishProgress").style.width = englishPercent + "%";
document.getElementById("englishText").innerText = englishPercent + "%";
document.getElementById("englishLessons").innerText =
  englishCompleted + " / " + englishTotal;

// الكلي
document.getElementById("totalProgress").style.width = totalPercent + "%";
document.getElementById("totalText").innerText = totalPercent + "%";
