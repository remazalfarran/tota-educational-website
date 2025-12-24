let lessons = JSON.parse(localStorage.getItem("arabicLessons")) || [];
let editIndex = null;

const table = document.getElementById("lessonsTable");

const nameInput = document.getElementById("lessonName");
const levelInput = document.getElementById("lessonLevel");
const linkInput = document.getElementById("lessonLink");
const videoInput = document.getElementById("lessonVideo");

const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");
let addNewLesson=document.querySelector("#addNewLesson");
addNewLesson.onclick=()=>{
  nameInput.style.outline="auto";
}
/* عرض الدروس */
function renderLessons() {
  table.innerHTML = "";

  lessons.forEach((lesson, index) => {
    table.innerHTML += `
      <tr>
        <td>${lesson.name}</td>
        <td>${lesson.level}</td>
        <td>
  ${
    lesson.link
      ? `<a href="${lesson.link}" target="_blank">${lesson.link}</a>`
      : lesson.video
        ? lesson.video
        : "-"
  }
</td>

        <td><button onclick="editLesson(${index})">✏️</button></td>
        <td><button onclick="deleteLesson(${index})">🗑️</button></td>
      </tr>
    `;
  });
}

/* حفظ */
saveBtn.onclick = () => {
  if (!nameInput.value || !levelInput.value) {
    alert("يرجى تعبئة اسم الدرس والمستوى");
    return;
  }

let videoName = "";

if (videoInput.files.length > 0) {
  videoName = videoInput.files[0].name;
}

const lessonData = {
  name: nameInput.value,
  level: levelInput.value,
  link: linkInput.value,
  video: videoName
};


  if (editIndex === null) {
    lessons.push(lessonData);
  } else {
    lessons[editIndex] = lessonData;
    editIndex = null;
  }

  localStorage.setItem("arabicLessons", JSON.stringify(lessons));
  renderLessons();
  clearForm();
};

/* تعديل */
function editLesson(index) {
  const lesson = lessons[index];
  nameInput.value = lesson.name;
  levelInput.value = lesson.level;
  linkInput.value = lesson.link;
  editIndex = index;
}

/* حذف */
function deleteLesson(index) {
  if (confirm("هل تريد حذف الدرس؟")) {
    lessons.splice(index, 1);
    localStorage.setItem("arabicLessons", JSON.stringify(lessons));
    renderLessons();
  }
}

/* تفريغ */
function clearForm() {
  nameInput.value = "";
  levelInput.value = "";
  linkInput.value = "";
  videoInput.value = "";
}

/* إلغاء */
cancelBtn.onclick = () => {
  clearForm();
  editIndex = null;
};

renderLessons();
