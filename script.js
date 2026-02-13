// Timetable Data (Skeleton)
const timetableData = {
  Monday: {
    "M.Tech(CS)": [
      {
        time: "09:00-10:00",
        course: "E6 (NLP)",
        faculty: "IOT-R11",
        room: "R13",
        type: "Lecture",
        link: "https://scis.uohyd.ac.in",
      },
      {
        time: "10:00-11:00",
        course: "E6 (NLP)",
        faculty: "IOT-R11",
        room: "R13",
        type: "Lecture",
      },
      {
        time: "11:00-12:00",
        course: "SEC(S451)",
        faculty: "SAM-R13",
        room: "R13",
        type: "Lecture",
      },
      {
        time: "14:00-15:00",
        course: "ES(CIP-R3)",
        faculty: "DDPC-R9",
        room: "VIR-R13",
        type: "Lab",
      },
    ],
  },

  Tuesday: {
    "M.Tech(CS)": [
      {
        time: "09:00-10:00",
        course: "EI(SS-R3)",
        faculty: "NS-R13",
        room: "R13",
        type: "Lecture",
      },
      {
        time: "11:00-12:00",
        course: "E3(ML-R13)",
        faculty: "BCT-R3",
        room: "R13",
        type: "Lecture",
      },
      {
        time: "14:00-15:00",
        course: "SELAb(CS453)",
        faculty: "SAM-AI Lab",
        room: "AI Lab",
        type: "Lab",
        link: "https://scis.uohyd.ac.in",
      },
    ],
  },
};

// Time Slots
const timeSlots = [
  "09:00-10:00",
  "10:00-11:00",
  "11:00-12:00",
  "12:00-13:00",
  "13:00-14:00",
  "14:00-15:00",
  "15:00-16:00",
  "16:00-17:00",
  "17:00-18:00",
];

// Elements
const daySelect = document.getElementById("daySelect");
const programSelect = document.getElementById("programSelect");
const searchBox = document.getElementById("searchBox");
const timetableGrid = document.getElementById("timetableGrid");
const title = document.getElementById("title");
const clearBtn = document.getElementById("clearBtn");

// Modal elements
const modal = document.getElementById("modal");
const modalCourse = document.getElementById("modalCourse");
const modalTime = document.getElementById("modalTime");
const modalFaculty = document.getElementById("modalFaculty");
const modalRoom = document.getElementById("modalRoom");
const modalType = document.getElementById("modalType");
const modalLink = document.getElementById("modalLink");
const closeModal = document.getElementById("closeModal");

// Get current time slot
function getCurrentSlot() {
  const now = new Date();
  const hour = now.getHours();
  const minute = now.getMinutes();
  const total = hour * 60 + minute;

  if (total >= 540 && total < 600) return "09:00-10:00";
  if (total >= 600 && total < 660) return "10:00-11:00";
  if (total >= 660 && total < 720) return "11:00-12:00";
  if (total >= 720 && total < 780) return "12:00-13:00";
  if (total >= 780 && total < 840) return "13:00-14:00";
  if (total >= 840 && total < 900) return "14:00-15:00";
  if (total >= 900 && total < 960) return "15:00-16:00";
  if (total >= 960 && total < 1020) return "16:00-17:00";
  if (total >= 1020 && total < 1080) return "17:00-18:00";

  return "";
}

// Render timetable
function renderTimetable() {
  const selectedDay = daySelect.value;
  const selectedProgram = programSelect.value;
  const query = searchBox.value.toLowerCase();
  const currentSlot = getCurrentSlot();

  title.innerText = `${selectedProgram} - ${selectedDay}`;

  timetableGrid.innerHTML = "";

  // Get classes for selected day & program
  const classes =
    timetableData[selectedDay]?.[selectedProgram] || [];

  timeSlots.forEach((slot) => {
    const classInfo = classes.find((cls) => cls.time === slot);

    // Empty slot
    if (!classInfo) {
      const div = document.createElement("div");
      div.className =
        "bg-gray-200 p-4 rounded-lg text-center text-gray-500 shadow-sm";
      div.innerHTML = `<b>${slot}</b><br>---`;

      if (slot === currentSlot) {
        div.classList.add("bg-yellow-200");
      }

      timetableGrid.appendChild(div);
      return;
    }

    // Apply search filter
    const searchable =
      classInfo.course.toLowerCase() +
      classInfo.faculty.toLowerCase() +
      classInfo.room.toLowerCase();

    if (!searchable.includes(query)) {
      return;
    }

    // Class slot
    const div = document.createElement("div");

    div.className =
      "p-4 rounded-lg text-center shadow-md cursor-pointer transition transform hover:scale-105";

    if (classInfo.type === "Lab") {
      div.classList.add("bg-blue-400", "text-white");
    } else {
      div.classList.add("bg-green-300", "text-black");
    }

    if (slot === currentSlot) {
      div.classList.add("ring-4", "ring-yellow-400");
    }

    div.innerHTML = `
      <b>${slot}</b>
      <p class="mt-2 font-bold">${classInfo.course}</p>
      <p class="text-sm">${classInfo.room}</p>
    `;

    // Click event (modal)
    div.addEventListener("click", () => {
      modalCourse.innerText = classInfo.course;
      modalTime.innerText = classInfo.time;
      modalFaculty.innerText = classInfo.faculty;
      modalRoom.innerText = classInfo.room;
      modalType.innerText = classInfo.type;

      if (classInfo.link) {
        modalLink.classList.remove("hidden");
        modalLink.href = classInfo.link;
      } else {
        modalLink.classList.add("hidden");
      }

      modal.classList.remove("hidden");
    });

    timetableGrid.appendChild(div);
  });
}

// Close modal
closeModal.addEventListener("click", () => {
  modal.classList.add("hidden");
});

// Click outside modal to close
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});

// Filters change event
daySelect.addEventListener("change", renderTimetable);
programSelect.addEventListener("change", renderTimetable);
searchBox.addEventListener("keyup", renderTimetable);

// Clear button
clearBtn.addEventListener("click", () => {
  searchBox.value = "";
  renderTimetable();
});

// Auto update highlight every second
setInterval(renderTimetable, 1000);

// Initial load
renderTimetable();
