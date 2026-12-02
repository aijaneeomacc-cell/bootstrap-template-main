document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('navStudentName');
  const menu = btn?.parentElement?.querySelector('.dropdown-menu');
  if (!btn || !menu) return;

  btn.removeAttribute('data-bs-toggle');
  let isMenuOpen = false;

  function setMenuState(open) {
    isMenuOpen = open;
    menu.classList.toggle('show', open);
    btn.setAttribute('aria-expanded', String(open));

    if (open) {
      menu.style.setProperty('display', 'block', 'important');
      menu.style.setProperty('right', '0', 'important');
      menu.style.setProperty('left', 'auto', 'important');
      menu.style.setProperty('top', '100%', 'important');
      menu.style.setProperty('transform', 'none', 'important');
      menu.style.setProperty('padding', '0.5rem 0', 'important');
      menu.style.setProperty('margin-top', '0.5rem', 'important');
      menu.style.setProperty('min-height', 'auto', 'important');
    } else {
      menu.style.setProperty('display', 'none', 'important');
    }
  }

  btn.addEventListener('click', function (e) {
    e.preventDefault();
    e.stopImmediatePropagation();
    setMenuState(!isMenuOpen);
  }, true);

  document.addEventListener('click', function (e) {
    if (isMenuOpen && !btn.contains(e.target) && !menu.contains(e.target)) {
      setMenuState(false);
    }
  }, true);
});

function setRole(role) {
  const studentBtn = document.getElementById('studentBtn');
  const instructorBtn = document.getElementById('instructorBtn');
  const portalBadge = document.getElementById('portalBadge');
  const emailInput = document.getElementById('emailInput');
  const studentFields = document.getElementById('studentFields');
  const instructorFields = document.getElementById('instructorFields');

  if (!studentBtn || !instructorBtn || !emailInput || !studentFields || !instructorFields) return;

  if (role === 'student') {
    studentBtn.classList.add('text-white', 'active');
    studentBtn.style.backgroundColor = '#101838';
    studentBtn.classList.remove('text-muted');

    instructorBtn.classList.remove('text-white', 'active');
    instructorBtn.style.backgroundColor = 'transparent';
    instructorBtn.classList.add('text-muted');

    emailInput.placeholder = 'student@ustp.edu.ph';
    studentFields.style.display = 'block';
    instructorFields.style.display = 'none';
  } else {
    instructorBtn.classList.add('text-white', 'active');
    instructorBtn.style.backgroundColor = '#101838';
    instructorBtn.classList.remove('text-muted');

    studentBtn.classList.remove('text-white', 'active');
    studentBtn.style.backgroundColor = 'transparent';
    studentBtn.classList.add('text-muted');

    emailInput.placeholder = 'instructor@ustp.edu.ph';
    studentFields.style.display = 'none';
    instructorFields.style.display = 'block';
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const btnStudent = document.getElementById('btnRoleStudent');
  const btnInstructor = document.getElementById('btnRoleInstructor');
  const idLabel = document.getElementById('idLabel');
  const idInput = document.getElementById('idInput');
  const emailInput = document.getElementById('emailInput');
  const deptCol = document.getElementById('deptCol');
  const deptLabel = document.getElementById('deptLabel');
  const deptSelect = document.getElementById('deptSelect');
  const yearCol = document.getElementById('yearCol');
  const yearSelect = document.getElementById('yearSelect');

  if (btnStudent && btnInstructor) {
    btnStudent.addEventListener('click', () => {
      btnStudent.style.backgroundColor = '#101838';
      btnStudent.style.color = '#ffffff';
      btnInstructor.style.backgroundColor = 'transparent';
      btnInstructor.style.color = '#495057';

      if (idLabel) idLabel.textContent = 'Student ID Number';
      if (idInput) idInput.placeholder = '2026030326';
      if (emailInput) emailInput.placeholder = 'student@ustp.edu.ph';
      if (deptLabel) deptLabel.textContent = 'Degree Program / Course';
      if (deptSelect && deptSelect.options[0]) {
        deptSelect.options[0].text = 'Select USTP Course';
      }
      if (deptCol) deptCol.className = 'col-md-8';
      if (yearCol) yearCol.style.display = 'block';
      if (yearSelect) yearSelect.setAttribute('required', 'required');
    });

    btnInstructor.addEventListener('click', () => {
      btnInstructor.style.backgroundColor = '#101838';
      btnInstructor.style.color = '#ffffff';
      btnStudent.style.backgroundColor = 'transparent';
      btnStudent.style.color = '#495057';

      if (idLabel) idLabel.textContent = 'Faculty / Employee ID';
      if (idInput) idInput.placeholder = 'e.g., FAC-2026-001';
      if (emailInput) emailInput.placeholder = 'instructor@ustp.edu.ph';
      if (deptLabel) deptLabel.textContent = 'College / Department';
      if (deptSelect && deptSelect.options[0]) {
        deptSelect.options[0].text = 'Select USTP College';
      }
      if (deptCol) deptCol.className = 'col-12';
      if (yearCol) yearCol.style.display = 'none';
      if (yearSelect) yearSelect.removeAttribute('required');
    });
  }
});

 (function () {
      const PROFILE_STORAGE_KEY = "edupulse_student_profile_v2";
      const COURSES_STORAGE_KEY = "edupulse_14courses_modules_v8";
      const GRADES_STORAGE_KEY = "edupulse_grades_standing_v1";
      const SCHEDULE_STORAGE_KEY = "edupulse_schedule_tasks_v1";

      function syncNavbarProfile() {
        try {
          const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
          if (!raw) return;
          const profile = JSON.parse(raw);
          const fullName = (profile?.fullName || "Aijane Omac").trim();
          const photoDataUrl = profile?.photoDataUrl || "";
          const labelEl = document.getElementById("navStudentLabel");
          const navImg = document.getElementById("navStudentAvatar");
          const navIcon = document.getElementById("navStudentIcon");
          if (labelEl) labelEl.textContent = fullName;
          if (navImg && navIcon && typeof photoDataUrl === "string" && photoDataUrl.startsWith("data:image/")) {
            navImg.src = photoDataUrl;
            navImg.classList.remove("d-none");
            navIcon.classList.add("d-none");
          }
        } catch (e) {}
      }

      function buildCourseSpecificQuiz5(courseCode, subjectName, moduleNum, topicTitle, difficulty) {
        return [
          {
            q: "1. [" + courseCode + " • " + moduleNum + "] Which focus best matches \"" + topicTitle + "\" in " + subjectName + "?",
            options: [
              "Applying " + difficulty.toLowerCase() + " principles of " + topicTitle + " accurately",
              "Ignoring course context and guessing randomly",
              "Treating unrelated topics as identical"
            ],
            correct: 0
          },
          {
            q: "2. [" + courseCode + " • " + moduleNum + "] In " + subjectName + ", why is understanding \"" + topicTitle + "\" important?",
            options: [
              "It builds domain competence and prepares for higher-level tasks",
              "It has no connection to " + courseCode + " coursework",
              "It replaces all problem-solving practice"
            ],
            correct: 0
          },
          {
            q: "3. [" + courseCode + " • " + moduleNum + "] What is a smart practice habit for " + topicTitle + "?",
            options: [
              "Working through structured examples and checking each step",
              "Skipping step verification to finish faster",
              "Avoiding review after getting an answer wrong"
            ],
            correct: 0
          },
          {
            q: "4. [" + courseCode + " • " + moduleNum + "] When studying " + subjectName + " (" + topicTitle + "), what should you watch out for?",
            options: [
              "Common edge cases, constraints, or overlooked assumptions",
              "Ignoring input limits or boundary conditions",
              "Skipping verification before finishing"
            ],
            correct: 0
          },
          {
            q: "5. [" + courseCode + " • " + moduleNum + "] How does your score on \"" + topicTitle + "\" update your EduPulse AI record?",
            options: [
              "Updates mastery and Grades, and schedules remedial review if below 80%",
              "Resets all other courses to zero",
              "Logs you out of the portal"
            ],
            correct: 0
          }
        ];
      }

      function createCourseLesson(courseCode, courseTitle, subjectName, moduleNum, difficulty, topicTitle) {
        return {
          overview:
            courseCode + " (" + courseTitle + ") — " + moduleNum + " covers \"" + topicTitle +
            "\" under " + subjectName + " (" + difficulty + " level). Focus on how this topic is applied within your program.",
          keyPoints: [
            courseCode + " Core Focus: Master the rules, structure, and terminology of " + topicTitle + " in " + subjectName + ".",
            "Practical Application: See how " + topicTitle + " supports real tasks and lab/problem exercises for " + courseCode + ".",
            "Quality Check: Verify accuracy and constraints before moving on to the next module."
          ],
          exampleNote:
            courseCode + " Walkthrough (" + topicTitle + "): Break down a clear example step by step, verify why each step is valid in " +
            subjectName + ", and test how changing an input affects the outcome.",
          aiTip:
            "Target 80% or higher on the 5-item " + moduleNum + " quiz for " + courseCode + ". Scores under 80% automatically add an AI remedial reminder to your Schedule."
        };
      }

      function buildModulesForCourse(prefix, courseCode, courseTitle, subjectName, m1, m2, m3) {
        return [
          {
            id: prefix + "_m1",
            title: "Module 1: " + m1.topic,
            subject: subjectName,
            difficulty: "Foundational",
            mastery: m1.mastery,
            lesson: createCourseLesson(courseCode, courseTitle, subjectName, "Module 1", "Foundational", m1.topic),
            quiz: buildCourseSpecificQuiz5(courseCode, subjectName, "Module 1", m1.topic, "Foundational")
          },
          {
            id: prefix + "_m2",
            title: "Module 2: " + m2.topic,
            subject: subjectName,
            difficulty: "Intermediate",
            mastery: m2.mastery,
            lesson: createCourseLesson(courseCode, courseTitle, subjectName, "Module 2", "Intermediate", m2.topic),
            quiz: buildCourseSpecificQuiz5(courseCode, subjectName, "Module 2", m2.topic, "Intermediate")
          },
          {
            id: prefix + "_m3",
            title: "Module 3: " + m3.topic,
            subject: subjectName,
            difficulty: "Advanced",
            mastery: m3.mastery,
            lesson: createCourseLesson(courseCode, courseTitle, subjectName, "Module 3", "Advanced", m3.topic),
            quiz: buildCourseSpecificQuiz5(courseCode, subjectName, "Module 3", m3.topic, "Advanced")
          }
        ];
      }

      const defaultCourses = [
        { code: "BSIT", title: "BS Information Technology", subject: "Data Structures & Algorithms", modules: buildModulesForCourse("bsit", "BSIT", "BS Information Technology", "Data Structures & Algorithms", { topic: "Arrays, Linked Lists & Big-O Complexity", mastery: 65 }, { topic: "Stacks, Queues & Recursive Problem Solving", mastery: 45 }, { topic: "Binary Search Trees, Heaps & Graph Traversal", mastery: 20 }) },
        { code: "BSCS", title: "BS Computer Science", subject: "Information Management", modules: buildModulesForCourse("bscs", "BSCS", "BS Computer Science", "Information Management", { topic: "Entity-Relationship Modeling & Normalization", mastery: 100 }, { topic: "Relational Algebra & Complex SQL Joins", mastery: 82 }, { topic: "Transaction Concurrency, ACID & Indexing", mastery: 40 }) },
        { code: "BSDS", title: "BS Data Science", subject: "Web Systems & Technologies", modules: buildModulesForCourse("bsds", "BSDS", "BS Data Science", "Web Systems & Technologies", { topic: "Structured Data & Web API Foundations", mastery: 90 }, { topic: "Statistical Modeling & Validation", mastery: 74 }, { topic: "Interactive Dashboards & Analytics", mastery: 55 }) },
        { code: "BSCE", title: "BS Civil Engineering", subject: "Engineering Mechanics", modules: buildModulesForCourse("bsce", "BSCE", "BS Civil Engineering", "Engineering Mechanics", { topic: "Force Systems & Static Equilibrium", mastery: 85 }, { topic: "Stress, Strain & Axial Deformation", mastery: 70 }, { topic: "Beams, Frames & Structural Load Paths", mastery: 48 }) },
        { code: "BSEE", title: "BS Electrical Engineering", subject: "Circuit & Power Systems", modules: buildModulesForCourse("bsee", "BSEE", "BS Electrical Engineering", "Circuit & Power Systems", { topic: "DC/AC Circuits & Nodal Analysis", mastery: 88 }, { topic: "Transformers & Three-Phase Systems", mastery: 72 }, { topic: "Protection Relays & Grid Stability", mastery: 50 }) },
        { code: "BSME", title: "BS Mechanical Engineering", subject: "Thermo-Fluids & Machine Design", modules: buildModulesForCourse("bsme", "BSME", "BS Mechanical Engineering", "Thermo-Fluids & Machine Design", { topic: "Thermodynamics & Heat Transfer", mastery: 86 }, { topic: "Fluid Mechanics & Pipe Networks", mastery: 75 }, { topic: "Kinematics & Mechanical Elements", mastery: 42 }) },
        { code: "BSECE", title: "BS Electronics Engineering", subject: "Electronics & Communications", modules: buildModulesForCourse("bsece", "BSECE", "BS Electronics Engineering", "Electronics & Communications", { topic: "Semiconductor Devices & Op-Amps", mastery: 92 }, { topic: "Digital Logic & Microcontrollers", mastery: 78 }, { topic: "Signal Modulation & Wireless Links", mastery: 60 }) },
        { code: "BS Arch", title: "BS Architecture", subject: "Architectural Design & Theory", modules: buildModulesForCourse("bsarch", "BS Arch", "BS Architecture", "Architectural Design & Theory", { topic: "Spatial Composition & Drafting", mastery: 94 }, { topic: "Tropical Design & Building Systems", mastery: 80 }, { topic: "Urban Planning & Heritage Context", mastery: 52 }) },
        { code: "BSAM", title: "BS Applied Mathematics", subject: "Linear Algebra & Differential Equations", modules: buildModulesForCourse("bsam", "BSAM", "BS Applied Mathematics", "Linear Algebra & Differential Equations", { topic: "Matrices, Vectors & Eigenvalues", mastery: 87 }, { topic: "Ordinary Differential Equations", mastery: 73 }, { topic: "Numerical Methods & Optimization", mastery: 46 }) },
        { code: "BS Phys", title: "BS Applied Physics", subject: "Mechanics, Waves & Optics", modules: buildModulesForCourse("bsphys", "BS Phys", "BS Applied Physics", "Mechanics, Waves & Optics", { topic: "Newtonian Mechanics & Waves", mastery: 89 }, { topic: "Electromagnetism & Physical Optics", mastery: 76 }, { topic: "Quantum & Solid State Foundations", mastery: 44 }) },
        { code: "BS Chem", title: "BS Applied Chemistry", subject: "Analytical & Organic Chemistry", modules: buildModulesForCourse("bschem", "BS Chem", "BS Applied Chemistry", "Analytical & Organic Chemistry", { topic: "Chemical Equilibrium & Stoichiometry", mastery: 88 }, { topic: "Organic Synthesis & Mechanisms", mastery: 74 }, { topic: "Instrumental & Analytical Methods", mastery: 50 }) },
        { code: "BSFT", title: "BS Food Technology", subject: "Food Safety & Processing", modules: buildModulesForCourse("bsft", "BSFT", "BS Food Technology", "Food Safety & Processing", { topic: "Food Microbiology & Sanitation", mastery: 91 }, { topic: "Thermal Processing & Preservation", mastery: 77 }, { topic: "Quality Assurance & Product Dev", mastery: 58 }) },
        { code: "BTLed", title: "Bachelor of Technology and Livelihood Education", subject: "TVL Pedagogy & Industrial Arts", modules: buildModulesForCourse("btled", "BTLed", "Bachelor of Technology and Livelihood Education", "TVL Pedagogy & Industrial Arts", { topic: "Competency-Based Instructional Design", mastery: 93 }, { topic: "Technical Lab & Workshop Systems", mastery: 81 }, { topic: "Performance Assessment & Rubrics", mastery: 62 }) },
        { code: "BSEd", title: "Bachelor of Secondary Education", subject: "Curriculum & Educational Technology", modules: buildModulesForCourse("bsed", "BSEd", "Bachelor of Secondary Education", "Curriculum & Educational Technology", { topic: "Learner Development & Pedagogy", mastery: 95 }, { topic: "Adaptive Learning & Assessment", mastery: 79 }, { topic: "Teaching Internship & Reflection", mastery: 64 }) }
      ];

      function getDifficultyButtonClass(difficulty) {
        if (difficulty === "Foundational") return "btn btn-brand fw-semibold w-100 py-2 mb-2";
        if (difficulty === "Intermediate") return "btn btn-warning fw-semibold w-100 py-2 mb-2";
        return "btn btn-success text-white fw-semibold w-100 py-2 mb-2";
      }

      function loadCourses() {
        try {
          const raw = localStorage.getItem(COURSES_STORAGE_KEY);
          if (!raw) {
            localStorage.setItem(COURSES_STORAGE_KEY, JSON.stringify(defaultCourses));
            return JSON.parse(JSON.stringify(defaultCourses));
          }
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length === 14) return parsed;
        } catch (e) {}
        localStorage.setItem(COURSES_STORAGE_KEY, JSON.stringify(defaultCourses));
        return JSON.parse(JSON.stringify(defaultCourses));
      }

      function saveCourses(list) {
        localStorage.setItem(COURSES_STORAGE_KEY, JSON.stringify(list));
      }

      function syncToGradesAndSchedule(subjectName, pct) {
        try {
          const rawG = localStorage.getItem(GRADES_STORAGE_KEY);
          let grades = rawG ? JSON.parse(rawG) : [];
          if (!Array.isArray(grades)) grades = [];
          const match = grades.find(function (g) {
            return String(g.subject).toLowerCase() === String(subjectName).toLowerCase();
          });
          if (match) {
            match.quizAverage = pct;
          } else {
            grades.push({ id: "sub_" + Date.now(), subject: subjectName, quizAverage: pct, units: 3 });
          }
          localStorage.setItem(GRADES_STORAGE_KEY, JSON.stringify(grades));
        } catch (e) {}

        if (pct < 80) {
          try {
            const rawS = localStorage.getItem(SCHEDULE_STORAGE_KEY);
            const tasks = rawS ? JSON.parse(rawS) : [];
            const now = new Date();
            const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
            const dateLabel = tomorrow.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) + " • 3:00 PM";
            const activityText = "AI Remedial Review (" + pct + "% Quiz Avg)";
            const exists = Array.isArray(tasks) && tasks.some(function (t) {
              return t.subject === subjectName && t.activity === activityText && t.status === "Upcoming";
            });
            if (!exists && Array.isArray(tasks)) {
              tasks.unshift({ id: "crs_rem_" + Date.now(), dateTime: dateLabel, subject: subjectName, activity: activityText, priority: "High", status: "Upcoming" });
              localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(tasks));
            }
          } catch (e) {}
        }
      }

      let courses = loadCourses();
      let selectedCourseCode = "ALL";

      function closeModulePopup() {
        document.getElementById("modulePopupModal")?.classList.add("d-none");
        document.getElementById("modulePopupBackdrop")?.classList.add("d-none");
      }

      function showPopupShell() {
        const backdrop = document.getElementById("modulePopupBackdrop");
        const modal = document.getElementById("modulePopupModal");
        const scrollBody = document.getElementById("modulePopupScrollBody");
        if (scrollBody) scrollBody.scrollTop = 0;
        if (backdrop) backdrop.classList.remove("d-none");
        if (modal) modal.classList.remove("d-none");
      }

      function openModuleStudyPopup(courseObj, modObj) {
        const badgeEl = document.getElementById("modulePopupBadge");
        const titleEl = document.getElementById("modulePopupTitle");
        const metaEl = document.getElementById("modulePopupMeta");
        const contentArea = document.getElementById("modulePopupContentArea");
        if (!titleEl || !metaEl || !contentArea) return;

        const lesson = modObj.lesson || createCourseLesson(courseObj.code, courseObj.title, courseObj.subject, "Module", modObj.difficulty, modObj.title);
        if (badgeEl) badgeEl.textContent = courseObj.code + " • MODULE STUDY CONTENT";
        titleEl.textContent = modObj.title;
        metaEl.textContent = courseObj.code + " • " + courseObj.subject + " • " + modObj.difficulty + " • Mastery: " + modObj.mastery + "%";

        contentArea.innerHTML = "";

        const overviewBox = document.createElement("div");
        overviewBox.className = "mb-3";
        const ovTitle = document.createElement("h3");
        ovTitle.className = "h6 fw-bold text-brand mb-1";
        ovTitle.textContent = "Lesson Overview";
        const ovText = document.createElement("p");
        ovText.className = "small mb-0";
        ovText.textContent = lesson.overview;
        overviewBox.appendChild(ovTitle);
        overviewBox.appendChild(ovText);
        contentArea.appendChild(overviewBox);

        const pointsBox = document.createElement("div");
        pointsBox.className = "mb-3";
        const ptTitle = document.createElement("h3");
        ptTitle.className = "h6 fw-bold text-brand mb-2";
        ptTitle.textContent = "Key Study Points";
        pointsBox.appendChild(ptTitle);

        const list = document.createElement("ul");
        list.className = "list-group list-group-flush";
        lesson.keyPoints.forEach(function (pt) {
          const li = document.createElement("li");
          li.className = "list-group-item px-0 py-2 small";
          li.textContent = pt;
          list.appendChild(li);
        });
        pointsBox.appendChild(list);
        contentArea.appendChild(pointsBox);

        const exBox = document.createElement("div");
        exBox.className = "alert alert-light border small mb-3";
        const exStrong = document.createElement("strong");
        exStrong.className = "text-brand d-block mb-1";
        exStrong.textContent = "Guided Walkthrough";
        exBox.appendChild(exStrong);
        exBox.appendChild(document.createTextNode(lesson.exampleNote));
        contentArea.appendChild(exBox);

        const tipBox = document.createElement("div");
        tipBox.className = "alert alert-warning small mb-4";
        const tipStrong = document.createElement("strong");
        tipStrong.textContent = "AI Mastery Note: ";
        tipBox.appendChild(tipStrong);
        tipBox.appendChild(document.createTextNode(lesson.aiTip));
        contentArea.appendChild(tipBox);

        const btnRow = document.createElement("div");
        btnRow.className = "d-flex flex-wrap justify-content-end gap-2";

        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "btn btn-sm btn-outline-secondary";
        closeBtn.textContent = "Close";
        closeBtn.addEventListener("click", closeModulePopup);

        const toQuizBtn = document.createElement("button");
        toQuizBtn.type = "button";
        toQuizBtn.className = "btn btn-sm btn-brand fw-semibold px-3";
        toQuizBtn.textContent = "Proceed to Quiz (5 Items)";
        toQuizBtn.addEventListener("click", function () {
          openModuleQuizPopup(courseObj, modObj);
        });

        btnRow.appendChild(closeBtn);
        btnRow.appendChild(toQuizBtn);
        contentArea.appendChild(btnRow);

        showPopupShell();
      }

      function openModuleQuizPopup(courseObj, modObj) {
        const badgeEl = document.getElementById("modulePopupBadge");
        const titleEl = document.getElementById("modulePopupTitle");
        const metaEl = document.getElementById("modulePopupMeta");
        const contentArea = document.getElementById("modulePopupContentArea");
        const scrollBody = document.getElementById("modulePopupScrollBody");
        if (!titleEl || !metaEl || !contentArea) return;

        const qList = Array.isArray(modObj.quiz) && modObj.quiz.length === 5
          ? modObj.quiz
          : buildCourseSpecificQuiz5(courseObj.code, courseObj.subject, "Module", modObj.title, modObj.difficulty);

        if (badgeEl) badgeEl.textContent = courseObj.code + " • MODULE QUIZ (5 ITEMS)";
        titleEl.textContent = modObj.title + " — Quiz";
        metaEl.textContent = courseObj.code + " • " + courseObj.subject + " • " + modObj.difficulty + " • Mastery: " + modObj.mastery + "%";

        contentArea.innerHTML = "";

        const form = document.createElement("form");
        qList.forEach(function (item, qIndex) {
          const group = document.createElement("div");
          group.className = "mb-3 pb-2 border-bottom";

          const qHead = document.createElement("div");
          qHead.className = "fw-semibold small mb-2";
          qHead.textContent = item.q;
          group.appendChild(qHead);

          item.options.forEach(function (optLabel, oIndex) {
            const wrap = document.createElement("div");
            wrap.className = "form-check mb-1";

            const input = document.createElement("input");
            input.type = "radio";
            input.className = "form-check-input";
            input.name = modObj.id + "_q_" + qIndex;
            input.id = modObj.id + "_q_" + qIndex + "_opt_" + oIndex;
            input.value = String(oIndex);
            input.required = true;

            const label = document.createElement("label");
            label.className = "form-check-label small";
            label.setAttribute("for", input.id);
            label.textContent = optLabel;

            wrap.appendChild(input);
            wrap.appendChild(label);
            group.appendChild(wrap);
          });

          form.appendChild(group);
        });

        const footerActions = document.createElement("div");
        footerActions.className = "d-flex flex-wrap justify-content-end gap-2 pt-1";

        const backStudyBtn = document.createElement("button");
        backStudyBtn.type = "button";
        backStudyBtn.className = "btn btn-sm btn-outline-secondary";
        backStudyBtn.textContent = "Back to Module Content";
        backStudyBtn.addEventListener("click", function () {
          openModuleStudyPopup(courseObj, modObj);
        });

        const submitBtn = document.createElement("button");
        submitBtn.type = "submit";
        submitBtn.className = "btn btn-brand btn-sm fw-semibold px-4";
        submitBtn.textContent = "Submit Quiz";

        footerActions.appendChild(backStudyBtn);
        footerActions.appendChild(submitBtn);
        form.appendChild(footerActions);

        form.addEventListener("submit", function (e) {
          e.preventDefault();
          let scoreCount = 0;
          qList.forEach(function (item, qIndex) {
            const chosen = form.querySelector('input[name="' + modObj.id + "_q_" + qIndex + '"]:checked');
            if (chosen && Number(chosen.value) === item.correct) scoreCount++;
          });

          const nextPct = Math.round((scoreCount / qList.length) * 100);
          modObj.mastery = nextPct;
          saveCourses(courses);
          syncToGradesAndSchedule(courseObj.subject, nextPct);
          renderModulesDisplay();

          metaEl.textContent =
            "Score: " + scoreCount + "/" + qList.length + " (" + nextPct + "% mastery) for " +
            courseObj.code + " (" + courseObj.subject + "). Synced to Grades" +
            (nextPct < 80 ? " and added a remedial reminder to Schedule." : ".");
          if (scrollBody) scrollBody.scrollTop = 0;
        });

        contentArea.appendChild(form);
        showPopupShell();
      }

      function renderModulesDisplay() {
        const container = document.getElementById("modulesGridContainer");
        if (!container) return;

        const searchQuery = (document.getElementById("moduleSearchInput")?.value || "").trim().toLowerCase();

        const filteredCourses = courses
          .filter(function (c) {
            return selectedCourseCode === "ALL" || c.code === selectedCourseCode;
          })
          .map(function (c) {
            const matchedMods = c.modules.filter(function (m) {
              if (!searchQuery) return true;
              return (
                c.code.toLowerCase().includes(searchQuery) ||
                c.title.toLowerCase().includes(searchQuery) ||
                c.subject.toLowerCase().includes(searchQuery) ||
                m.title.toLowerCase().includes(searchQuery) ||
                m.difficulty.toLowerCase().includes(searchQuery)
              );
            });
            return Object.assign({}, c, { modules: matchedMods });
          })
          .filter(function (c) {
            return c.modules.length > 0;
          });

        container.innerHTML = "";

        if (filteredCourses.length === 0) {
          const emptyCard = document.createElement("div");
          emptyCard.className = "card border-0 shadow-sm rounded-3 p-4 text-center text-muted";
          emptyCard.textContent = "No matching modules found.";
          container.appendChild(emptyCard);
          return;
        }

        filteredCourses.forEach(function (courseObj) {
          const row = document.createElement("div");
          row.className = "row g-4 mb-4";

          courseObj.modules.forEach(function (modObj) {
            const pct = Number(modObj.mastery) || 0;

            const col = document.createElement("div");
            col.className = "col-md-6 col-lg-4";

            const card = document.createElement("div");
            card.className = "card border-0 shadow-sm rounded-3 h-100";

            const body = document.createElement("div");
            body.className = "card-body p-4 d-flex flex-column";

            const mTitle = document.createElement("h2");
            mTitle.className = "h5 fw-bold text-brand mb-3";
            mTitle.textContent = modObj.title;

            const pillWrap = document.createElement("div");
            pillWrap.className = "mb-3";
            const pill = document.createElement("span");
            pill.className = "badge bg-light text-dark border fw-normal px-2 py-1";
            const icon = document.createElement("i");
            icon.className = "bi bi-book me-1";
            pill.appendChild(icon);
            pill.appendChild(document.createTextNode(courseObj.subject));
            pillWrap.appendChild(pill);

            const diffLine = document.createElement("div");
            diffLine.className = "small mb-3";
            diffLine.appendChild(document.createTextNode("Adaptive Difficulty: "));
            const diffStrong = document.createElement("strong");
            if (modObj.difficulty === "Foundational") {
              diffStrong.className = "text-primary";
            } else if (modObj.difficulty === "Intermediate") {
              diffStrong.className = "text-warning";
            } else {
              diffStrong.className = "text-success";
            }
            diffStrong.textContent = modObj.difficulty;
            diffLine.appendChild(diffStrong);

            const progTop = document.createElement("div");
            progTop.className = "d-flex justify-content-between small text-muted mb-1 mt-auto";
            progTop.appendChild(document.createTextNode("Mastery Progress"));
            const pctLabel = document.createElement("span");
            pctLabel.textContent = pct + "%";
            progTop.appendChild(pctLabel);

            const progWrap = document.createElement("div");
            progWrap.className = "progress progress-bar-compact mb-3";
            const progBar = document.createElement("div");
            progBar.className = pct >= 80
              ? "progress-bar bg-primary"
              : (pct >= 45 ? "progress-bar bg-warning" : "progress-bar bg-success");
            progBar.style.width = pct + "%";
            progWrap.appendChild(progBar);

            const openBtn = document.createElement("button");
            openBtn.type = "button";
            openBtn.className = getDifficultyButtonClass(modObj.difficulty);
            openBtn.textContent = "Open Module";
            openBtn.addEventListener("click", function () {
              openModuleStudyPopup(courseObj, modObj);
            });

            const quizBtn = document.createElement("button");
            quizBtn.type = "button";
            quizBtn.className = "btn btn-outline-secondary fw-semibold w-100 py-2";
            quizBtn.textContent = "Take Quiz (5 Items)";
            quizBtn.addEventListener("click", function () {
              openModuleQuizPopup(courseObj, modObj);
            });

            body.appendChild(mTitle);
            body.appendChild(pillWrap);
            body.appendChild(diffLine);
            body.appendChild(progTop);
            body.appendChild(progWrap);
            body.appendChild(openBtn);
            body.appendChild(quizBtn);

            card.appendChild(body);
            col.appendChild(card);
            row.appendChild(col);
          });

          container.appendChild(row);
        });
      }

      document.addEventListener("DOMContentLoaded", function () {
        syncNavbarProfile();

        const params = new URLSearchParams(window.location.search);
        const focusSubject = (params.get("focus") || "").trim();
        const searchInput = document.getElementById("moduleSearchInput");
        const filterBtns = document.querySelectorAll("#courseFilterBar [data-course]");
        const closeBtn = document.getElementById("closeModulePopupBtn");
        const backdrop = document.getElementById("modulePopupBackdrop");

        if (focusSubject) {
          const slot = document.getElementById("focusBannerSlot");
          if (slot) {
            const alertDiv = document.createElement("div");
            alertDiv.className = "alert alert-warning d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4";

            const msg = document.createElement("div");
            const strong = document.createElement("strong");
            strong.textContent = "Schedule Study Focus: ";
            msg.appendChild(strong);
            msg.appendChild(document.createTextNode(focusSubject));

            const backLink = document.createElement("a");
            backLink.href = "schedule.html";
            backLink.className = "btn btn-sm btn-dark";
            backLink.textContent = "Back to Schedule";

            alertDiv.appendChild(msg);
            alertDiv.appendChild(backLink);
            slot.appendChild(alertDiv);
          }

          if (searchInput) searchInput.value = focusSubject;
        }

        filterBtns.forEach(function (btn) {
          btn.addEventListener("click", function () {
            selectedCourseCode = btn.getAttribute("data-course") || "ALL";
            filterBtns.forEach(function (b) {
              b.className = b === btn
                ? "btn btn-sm btn-brand rounded-pill px-2"
                : "btn btn-sm btn-outline-secondary rounded-pill px-2";
            });
            renderModulesDisplay();
          });
        });

        if (searchInput) {
          searchInput.addEventListener("input", renderModulesDisplay);
        }

        if (closeBtn) closeBtn.addEventListener("click", closeModulePopup);
        if (backdrop) backdrop.addEventListener("click", closeModulePopup);

        document.addEventListener("keydown", function (e) {
          if (e.key === "Escape") closeModulePopup();
        });

        renderModulesDisplay();
      });
    })();

    (function () {
      const SCHEDULE_STORAGE_KEY = "edupulse_schedule_tasks_v1";
      const PRIORITY_ORDER = ["High", "Medium", "Low"];

      const defaultTasks = [
        {
          id: "task_1",
          dateTime: "Nov 24, 2026 • 2:00 PM",
          subject: "Data Structures & Algorithms",
          activity: "AI Recommended Remedial Review",
          priority: "High",
          status: "Upcoming"
        },
        {
          id: "task_2",
          dateTime: "Nov 26, 2026 • 10:00 AM",
          subject: "Web Systems & Technologies",
          activity: "Adaptive Quiz #3: Advanced CSS",
          priority: "Medium",
          status: "Upcoming"
        }
      ];

      function loadTasks() {
        try {
          const raw = localStorage.getItem(SCHEDULE_STORAGE_KEY);
          if (!raw) {
            localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(defaultTasks));
            return defaultTasks.slice();
          }
          const parsed = JSON.parse(raw);
          if (!Array.isArray(parsed)) return defaultTasks.slice();
          return parsed.map(function (t) {
            return Object.assign({ priority: "Medium", status: "Upcoming" }, t);
          });
        } catch (e) {
          return defaultTasks.slice();
        }
      }

      function saveTasks(tasks) {
        localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(tasks));
      }

      let tasks = loadTasks();

      function renderReminderContent(container, titleText, messageText) {
        const bodyEl = container.querySelector(".card-body") || container;
        bodyEl.innerHTML = "";
        const outer = document.createElement("div");

        const reminderTag = document.createElement("div");
        reminderTag.className = "text-muted small fw-semibold mb-1";
        reminderTag.textContent = "STUDY REMINDER";

        const msgRow = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = titleText + " ";
        msgRow.appendChild(strong);
        msgRow.appendChild(document.createTextNode(messageText));

        outer.appendChild(reminderTag);
        outer.appendChild(msgRow);
        bodyEl.appendChild(outer);
      }

      function syncFromCourseQuizzes() {
        let addedCount = 0;
        const now = new Date();
        const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
        const dateLabel = tomorrow.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric"
        }) + " • 4:00 PM";

        try {
          for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (!key || key === SCHEDULE_STORAGE_KEY) continue;
            const rawVal = localStorage.getItem(key);
            if (!rawVal || (rawVal[0] !== "{" && rawVal[0] !== "[")) continue;

            const data = JSON.parse(rawVal);
            const entries = Array.isArray(data) ? data : Object.values(data);

            entries.forEach(function (item) {
              if (!item || typeof item !== "object") return;
              const score = typeof item.score === "number" ? item.score : (typeof item.bestScore === "number" ? item.bestScore : null);
              const total = typeof item.total === "number" ? item.total : (typeof item.totalQuestions === "number" ? item.totalQuestions : null);
              const title = item.title || item.moduleTitle || item.topic || item.programCode;

              if (title && score !== null && total && total > 0) {
                const pct = Math.round((score / total) * 100);
                if (pct < 80) {
                  const activityText = "AI Remedial Review (" + pct + "% Quiz Score)";
                  const alreadyExists = tasks.some(function (t) {
                    return t.subject === title && t.activity === activityText && t.status === "Upcoming";
                  });
                  if (!alreadyExists) {
                    tasks.unshift({
                      id: "ai_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
                      dateTime: dateLabel,
                      subject: String(title),
                      activity: activityText,
                      priority: "High",
                      status: "Upcoming"
                    });
                    addedCount++;
                  }
                }
              }
            });
          }
        } catch (e) {
          // Ignore unrelated localStorage keys
        }

        if (addedCount === 0) {
          const fallbackActivity = "AI Adaptive Mastery Drill & Concept Check";
          const hasFallback = tasks.some(function (t) {
            return t.activity === fallbackActivity && t.status === "Upcoming";
          });
          if (!hasFallback) {
            tasks.unshift({
              id: "ai_" + Date.now(),
              dateTime: dateLabel,
              subject: "Information Technology Core",
              activity: fallbackActivity,
              priority: "High",
              status: "Upcoming"
            });
            addedCount = 1;
          }
        }

        saveTasks(tasks);
        renderScheduleSections();
        return addedCount;
      }

      function updateStatsAndAI() {
        const upcoming = tasks.filter(function (t) { return t.status === "Upcoming"; });
        const completed = tasks.filter(function (t) { return t.status === "Completed"; });
        const total = tasks.length;
        const pct = total > 0 ? Math.round((completed.length / total) * 100) : 0;

        const upEl = document.getElementById("upcomingCount");
        const compEl = document.getElementById("completedCount");
        const upBadge = document.getElementById("upcomingSectionBadge");
        const compBadge = document.getElementById("completedSectionBadge");
        const focusEl = document.getElementById("aiFocusSubject");
        const bannerEl = document.getElementById("aiStudyBanner");
        const progBar = document.getElementById("weeklyProgressBar");
        const progLabel = document.getElementById("weeklyProgressLabel");

        if (upEl) upEl.textContent = String(upcoming.length);
        if (compEl) compEl.textContent = String(completed.length);
        if (upBadge) upBadge.textContent = String(upcoming.length);
        if (compBadge) compBadge.textContent = String(completed.length);
        if (progLabel) progLabel.textContent = pct + "%";
        if (progBar) {
          progBar.style.width = pct + "%";
          progBar.setAttribute("aria-valuenow", String(pct));
        }

        if (upcoming.length > 0) {
          const highPriority = upcoming.find(function (t) { return t.priority === "High"; }) || upcoming[0];
          if (focusEl) focusEl.textContent = highPriority.subject;
          if (bannerEl) {
            renderReminderContent(
              bannerEl,
              "AI Study Tip:",
              "Prioritize \"" + highPriority.activity + "\" in " + highPriority.subject + " (" + highPriority.dateTime + ")."
            );
          }
        } else {
          if (focusEl) focusEl.textContent = "All Caught Up";
          if (bannerEl) {
            renderReminderContent(
              bannerEl,
              "AI Study Tip:",
              "All scheduled tasks are completed! Click 'Generate AI Remedial Plan' or take a quiz in Courses."
            );
          }
        }
      }

      function applyPriorityPillStyle(btnEl, priority) {
        btnEl.innerHTML = "";
        const icon = document.createElement("i");

        if (priority === "High") {
          btnEl.className = "priority-pill priority-high";
          icon.className = "bi bi-exclamation-circle-fill";
        } else if (priority === "Low") {
          btnEl.className = "priority-pill priority-low";
          icon.className = "bi bi-arrow-down-short";
        } else {
          btnEl.className = "priority-pill priority-medium";
          icon.className = "bi bi-dash-circle-fill";
        }

        btnEl.appendChild(icon);
        btnEl.appendChild(document.createTextNode(priority));
      }

      function renderScheduleSections() {
        const upcomingBody = document.getElementById("upcomingTableBody");
        const completedList = document.getElementById("completedTasksList");
        if (!upcomingBody || !completedList) return;

        const searchVal = (document.getElementById("scheduleSearchInput")?.value || "").trim().toLowerCase();
        const priorityVal = document.getElementById("schedulePriorityFilter")?.value || "All";

        function matchesFilters(task) {
          const matchesPriority = priorityVal === "All" || task.priority === priorityVal;
          const matchesSearch =
            !searchVal ||
            task.subject.toLowerCase().includes(searchVal) ||
            task.activity.toLowerCase().includes(searchVal) ||
            task.dateTime.toLowerCase().includes(searchVal);
          return matchesPriority && matchesSearch;
        }

        const upcomingTasks = tasks.filter(function (t) { return t.status === "Upcoming" && matchesFilters(t); });
        const completedTasks = tasks.filter(function (t) { return t.status === "Completed" && matchesFilters(t); });

        upcomingBody.innerHTML = "";
        if (upcomingTasks.length === 0) {
          const tr = document.createElement("tr");
          const td = document.createElement("td");
          td.colSpan = 5;
          td.className = "text-center text-muted py-4";
          td.textContent = "No active study tasks left. Great job!";
          tr.appendChild(td);
          upcomingBody.appendChild(tr);
        } else {
          upcomingTasks.forEach(function (task) {
            const tr = document.createElement("tr");
            if (task.priority === "High") {
              tr.className = "task-row-high";
            }

            const tdDate = document.createElement("td");
            tdDate.textContent = task.dateTime;

            const tdSubject = document.createElement("td");
            const strongSub = document.createElement("strong");
            strongSub.textContent = task.subject;
            tdSubject.appendChild(strongSub);

            const tdActivity = document.createElement("td");
            tdActivity.textContent = task.activity;

            const tdPriority = document.createElement("td");
            const prioBtn = document.createElement("button");
            prioBtn.type = "button";
            prioBtn.title = "Click to change priority";
            applyPriorityPillStyle(prioBtn, task.priority);
            prioBtn.addEventListener("click", function () {
              const currentIdx = PRIORITY_ORDER.indexOf(task.priority);
              const nextPriority = PRIORITY_ORDER[(currentIdx + 1) % PRIORITY_ORDER.length];
              task.priority = nextPriority;
              saveTasks(tasks);
              renderScheduleSections();
            });
            tdPriority.appendChild(prioBtn);

            const tdActions = document.createElement("td");
            tdActions.className = "text-nowrap";

            const studyLink = document.createElement("a");
            studyLink.href = "courses.html";
            studyLink.className = "btn btn-sm btn-outline-primary me-1";
            studyLink.textContent = "Study";

            const doneBtn = document.createElement("button");
            doneBtn.type = "button";
            doneBtn.className = "btn btn-sm btn-success me-1";
            doneBtn.textContent = "Mark Done";
            doneBtn.addEventListener("click", function () {
              task.status = "Completed";
              saveTasks(tasks);
              renderScheduleSections();
            });

            const delBtn = document.createElement("button");
            delBtn.type = "button";
            delBtn.className = "btn btn-sm btn-outline-danger";
            delBtn.textContent = "Delete";
            delBtn.addEventListener("click", function () {
              tasks = tasks.filter(function (t) { return t.id !== task.id; });
              saveTasks(tasks);
              renderScheduleSections();
            });

            tdActions.appendChild(studyLink);
            tdActions.appendChild(doneBtn);
            tdActions.appendChild(delBtn);

            tr.appendChild(tdDate);
            tr.appendChild(tdSubject);
            tr.appendChild(tdActivity);
            tr.appendChild(tdPriority);
            tr.appendChild(tdActions);

            upcomingBody.appendChild(tr);
          });
        }

        completedList.innerHTML = "";
        if (completedTasks.length === 0) {
          const emptyMsg = document.createElement("div");
          emptyMsg.className = "text-center text-muted small py-4";
          emptyMsg.textContent = "Completed tasks will appear here once you click Mark Done.";
          completedList.appendChild(emptyMsg);
        } else {
          completedTasks.forEach(function (task) {
            const item = document.createElement("div");
            item.className = "list-group-item px-0 py-2 border-bottom";

            const topRow = document.createElement("div");
            topRow.className = "d-flex justify-content-between align-items-start gap-2";

            const infoDiv = document.createElement("div");
            const titleEl = document.createElement("div");
            titleEl.className = "fw-semibold text-decoration-line-through text-muted small";
            titleEl.textContent = task.subject + " — " + task.activity;

            const metaEl = document.createElement("div");
            metaEl.className = "text-muted small";
            metaEl.textContent = task.dateTime;

            infoDiv.appendChild(titleEl);
            infoDiv.appendChild(metaEl);

            const btnGroup = document.createElement("div");
            btnGroup.className = "btn-group btn-group-sm";

            const undoBtn = document.createElement("button");
            undoBtn.type = "button";
            undoBtn.className = "btn btn-outline-secondary";
            undoBtn.textContent = "Undo";
            undoBtn.addEventListener("click", function () {
              task.status = "Upcoming";
              saveTasks(tasks);
              renderScheduleSections();
            });

            const delBtn = document.createElement("button");
            delBtn.type = "button";
            delBtn.className = "btn btn-outline-danger";
            delBtn.textContent = "Delete";
            delBtn.addEventListener("click", function () {
              tasks = tasks.filter(function (t) { return t.id !== task.id; });
              saveTasks(tasks);
              renderScheduleSections();
            });

            btnGroup.appendChild(undoBtn);
            btnGroup.appendChild(delBtn);

            topRow.appendChild(infoDiv);
            topRow.appendChild(btnGroup);
            item.appendChild(topRow);
            completedList.appendChild(item);
          });
        }

        updateStatsAndAI();
      }

      let isBreakMode = false;
      let secondsLeft = 25 * 60;
      let timerInterval = null;

      function playPomodoroChime() {
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return;
          const ctx = new AudioCtx();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(880, ctx.currentTime);
          gain.gain.setValueAtTime(0.15, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.6);
        } catch (e) {
          // Audio blocked or unsupported
        }
      }

      function formatTime(sec) {
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
      }

      function updateTimerUI() {
        const display = document.getElementById("pomodoroDisplay");
        const modeLabel = document.getElementById("pomodoroModeLabel");
        const modeBtn = document.getElementById("pomoModeBtn");
        if (display) display.textContent = formatTime(secondsLeft);
        if (modeLabel) modeLabel.textContent = isBreakMode ? "Break Session (5m)" : "Focus Session (25m)";
        if (modeBtn) modeBtn.textContent = isBreakMode ? "25m Focus" : "5m Break";
      }

      function stopTimer() {
        if (timerInterval) {
          clearInterval(timerInterval);
          timerInterval = null;
        }
      }

      document.addEventListener("DOMContentLoaded", function () {
        const toggleBtn = document.getElementById("toggleScheduleFormBtn");
        const syncBtn = document.getElementById("syncAiPlanBtn");
        const resetDefaultBtn = document.getElementById("resetDefaultBtn");
        const clearCompletedBtn = document.getElementById("clearCompletedBtn");
        const form = document.getElementById("addScheduleForm");
        const searchInput = document.getElementById("scheduleSearchInput");
        const priorityFilter = document.getElementById("schedulePriorityFilter");

        if (toggleBtn && form) {
          toggleBtn.addEventListener("click", function () {
            form.classList.toggle("show");
          });
        }

        if (syncBtn) {
          syncBtn.addEventListener("click", function () {
            const added = syncFromCourseQuizzes();
            const bannerEl = document.getElementById("aiStudyBanner");
            if (bannerEl) {
              renderReminderContent(
                bannerEl,
                "AI Sync Complete:",
                added > 0
                  ? "Added " + added + " AI remedial task(s) based on your module quiz performance."
                  : "Your study planner is already synced with your latest quiz results!"
              );
            }
          });
        }

        if (resetDefaultBtn) {
          resetDefaultBtn.addEventListener("click", function () {
            tasks = defaultTasks.slice();
            saveTasks(tasks);
            renderScheduleSections();
          });
        }

        if (clearCompletedBtn) {
          clearCompletedBtn.addEventListener("click", function () {
            tasks = tasks.filter(function (t) { return t.status !== "Completed"; });
            saveTasks(tasks);
            renderScheduleSections();
          });
        }

        if (form) {
          form.addEventListener("submit", function (e) {
            e.preventDefault();
            const dateTime = document.getElementById("schedDateTime").value.trim();
            const subject = document.getElementById("schedSubject").value.trim();
            const activity = document.getElementById("schedActivity").value.trim();
            const priority = document.getElementById("schedPriority").value;
            const status = document.getElementById("schedStatus").value;

            if (!dateTime || !subject || !activity) return;

            tasks.unshift({
              id: "task_" + Date.now(),
              dateTime: dateTime,
              subject: subject,
              activity: activity,
              priority: priority,
              status: status
            });

            saveTasks(tasks);
            form.reset();
            form.classList.remove("show");
            renderScheduleSections();
          });
        }

        if (searchInput) searchInput.addEventListener("input", renderScheduleSections);
        if (priorityFilter) priorityFilter.addEventListener("change", renderScheduleSections);

        const startBtn = document.getElementById("pomoStartBtn");
        const pauseBtn = document.getElementById("pomoPauseBtn");
        const resetBtn = document.getElementById("pomoResetBtn");
        const modeBtn = document.getElementById("pomoModeBtn");

        if (startBtn) {
          startBtn.addEventListener("click", function () {
            if (timerInterval) return;
            timerInterval = setInterval(function () {
              if (secondsLeft > 0) {
                secondsLeft--;
                updateTimerUI();
              } else {
                stopTimer();
                playPomodoroChime();
                const bannerEl = document.getElementById("aiStudyBanner");
                if (bannerEl) {
                  renderReminderContent(
                    bannerEl,
                    "Timer Complete:",
                    isBreakMode
                      ? "Break is over! Ready for another 25-minute focus session?"
                      : "Great 25-minute focus session! Time to take a 5-minute break."
                  );
                }
              }
            }, 1000);
          });
        }

        if (pauseBtn) pauseBtn.addEventListener("click", stopTimer);

        if (resetBtn) {
          resetBtn.addEventListener("click", function () {
            stopTimer();
            secondsLeft = isBreakMode ? 5 * 60 : 25 * 60;
            updateTimerUI();
          });
        }

        if (modeBtn) {
          modeBtn.addEventListener("click", function () {
            stopTimer();
            isBreakMode = !isBreakMode;
            secondsLeft = isBreakMode ? 5 * 60 : 25 * 60;
            updateTimerUI();
          });
        }

        updateTimerUI();
        renderScheduleSections();
      });
    })();

    (function () {
      const GRADES_STORAGE_KEY = "edupulse_grades_standing_v1";
      const SCHEDULE_STORAGE_KEY = "edupulse_schedule_tasks_v1";

      const defaultGrades = [
        {
          id: "sub_web",
          subject: "Web Systems & Technologies",
          quizAverage: 92,
          units: 3
        },
        {
          id: "sub_dsa",
          subject: "Data Structures & Algorithms",
          quizAverage: 72,
          units: 3
        },
        {
          id: "sub_im",
          subject: "Information Management",
          quizAverage: 85,
          units: 3
        }
      ];

      function computeGradePoint(avg) {
        if (avg >= 95) return 1.00;
        if (avg >= 90) return 1.25;
        if (avg >= 87) return 1.50;
        if (avg >= 84) return 1.75;
        if (avg >= 80) return 2.00;
        if (avg >= 75) return 2.25;
        if (avg >= 70) return 2.50;
        if (avg >= 65) return 2.75;
        if (avg >= 60) return 3.00;
        return 5.00;
      }

      function computeRiskStatus(avg) {
        if (avg >= 90) return "Excelling";
        if (avg >= 78) return "On Track";
        return "Needs Review";
      }

      function autoDetectQuizScoresFromStorage(baseList) {
        const mergedMap = new Map();
        baseList.forEach(function (item) {
          mergedMap.set(String(item.subject).toLowerCase(), Object.assign({}, item));
        });

        let detectedCount = 0;

        try {
          for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (!key || key === GRADES_STORAGE_KEY || key === SCHEDULE_STORAGE_KEY) continue;
            const rawVal = localStorage.getItem(key);
            if (!rawVal || (rawVal[0] !== "{" && rawVal[0] !== "[")) continue;

            const parsed = JSON.parse(rawVal);
            const entries = Array.isArray(parsed)
              ? parsed
              : (parsed && typeof parsed === "object" ? Object.values(parsed) : []);

            entries.forEach(function (entry) {
              if (!entry || typeof entry !== "object") return;
              const title = entry.title || entry.moduleTitle || entry.subject || entry.topic || entry.programCode;
              const score = typeof entry.score === "number" ? entry.score : (typeof entry.bestScore === "number" ? entry.bestScore : null);
              const total = typeof entry.total === "number" ? entry.total : (typeof entry.totalQuestions === "number" ? entry.totalQuestions : null);
              const directPct = typeof entry.quizAverage === "number" ? entry.quizAverage : (typeof entry.percentage === "number" ? entry.percentage : null);

              let pct = null;
              if (directPct !== null && !Number.isNaN(directPct)) {
                pct = Math.max(0, Math.min(100, Math.round(directPct)));
              } else if (score !== null && total && total > 0) {
                pct = Math.max(0, Math.min(100, Math.round((score / total) * 100)));
              }

              if (title && pct !== null) {
                const normKey = String(title).trim().toLowerCase();
                const existing = mergedMap.get(normKey);
                if (existing) {
                  existing.quizAverage = pct;
                } else {
                  mergedMap.set(normKey, {
                    id: "auto_" + normKey.replace(/[^a-z0-9]+/g, "_"),
                    subject: String(title).trim(),
                    quizAverage: pct,
                    units: Number(entry.units) || 3
                  });
                }
                detectedCount++;
              }
            });
          }
        } catch (e) {
          // Ignore unrelated localStorage items
        }

        return {
          items: Array.from(mergedMap.values()),
          detectedCount: detectedCount
        };
      }

      function loadGrades() {
        let base = defaultGrades.slice();
        try {
          const raw = localStorage.getItem(GRADES_STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) {
              base = parsed;
            }
          }
        } catch (e) {
          base = defaultGrades.slice();
        }

        const autoResult = autoDetectQuizScoresFromStorage(base);
        localStorage.setItem(GRADES_STORAGE_KEY, JSON.stringify(autoResult.items));
        return autoResult;
      }

      function scheduleRemedialReview(subjectName, avgScore) {
        let existing = [];
        try {
          const raw = localStorage.getItem(SCHEDULE_STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) existing = parsed;
          }
        } catch (e) {
          existing = [];
        }

        const now = new Date();
        const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
        const dateLabel = tomorrow.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric"
        }) + " • 3:00 PM";

        const activityText = "AI Remedial Review (" + avgScore + "% Quiz Avg)";
        const duplicate = existing.some(function (t) {
          return t.subject === subjectName && t.activity === activityText && t.status === "Upcoming";
        });

        if (!duplicate) {
          existing.unshift({
            id: "grade_rem_" + Date.now(),
            dateTime: dateLabel,
            subject: subjectName,
            activity: activityText,
            priority: avgScore < 78 ? "High" : "Medium",
            status: "Upcoming"
          });
          localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(existing));
        }

        return {
          dateLabel: dateLabel,
          alreadyScheduled: duplicate
        };
      }

      const initialLoad = loadGrades();
      let grades = initialLoad.items;
      let lastDetectedCount = initialLoad.detectedCount;

      function setInsightMessage(prefixBold, bodyMessage) {
        const insightEl = document.getElementById("aiGradeInsightText");
        if (!insightEl) return;
        insightEl.innerHTML = "";
        const strong = document.createElement("strong");
        strong.textContent = prefixBold + " ";
        insightEl.appendChild(strong);
        insightEl.appendChild(document.createTextNode(bodyMessage));
      }

      function updateSummaryAndGWA(customNotice) {
        const totalUnits = grades.reduce(function (sum, item) {
          return sum + (Number(item.units) || 3);
        }, 0);

        const weightedGrade = grades.reduce(function (sum, item) {
          const gp = computeGradePoint(Number(item.quizAverage) || 0);
          const u = Number(item.units) || 3;
          return sum + gp * u;
        }, 0);

        const gwa = totalUnits > 0 ? (weightedGrade / totalUnits).toFixed(2) : "1.75";
        const avgScore = grades.length > 0
          ? Math.round(grades.reduce(function (s, i) { return s + (Number(i.quizAverage) || 0); }, 0) / grades.length)
          : 0;

        const healthyCount = grades.filter(function (i) {
          const st = computeRiskStatus(Number(i.quizAverage) || 0);
          return st === "Excelling" || st === "On Track";
        }).length;

        const riskItems = grades.filter(function (i) {
          return computeRiskStatus(Number(i.quizAverage) || 0) === "Needs Review";
        });

        const lowestItem = grades.slice().sort(function (a, b) {
          return (Number(a.quizAverage) || 0) - (Number(b.quizAverage) || 0);
        })[0];

        const gwaBadge = document.getElementById("currentGwaBadge");
        const avgEl = document.getElementById("overallQuizAvg");
        const healthyEl = document.getElementById("healthySubjectsCount");
        const riskEl = document.getElementById("atRiskSubjectsCount");
        const lowestEl = document.getElementById("lowestSubjectName");

        if (gwaBadge) gwaBadge.textContent = "Current GWA: " + gwa;
        if (avgEl) avgEl.textContent = avgScore + "%";
        if (healthyEl) healthyEl.textContent = String(healthyCount);
        if (riskEl) riskEl.textContent = String(riskItems.length);
        if (lowestEl) lowestEl.textContent = lowestItem ? lowestItem.subject : "—";

        if (customNotice) {
          setInsightMessage(customNotice.title, customNotice.text);
          return;
        }

        const syncTag = lastDetectedCount > 0
          ? "[Auto-detected " + lastDetectedCount + " quiz record(s) from storage] "
          : "";

        if (lowestItem && Number(lowestItem.quizAverage) < 80) {
          setInsightMessage(
            "Reminder:",
            syncTag + lowestItem.subject + " currently has a " + lowestItem.quizAverage + "% quiz average. Click Schedule Review to automatically schedule a remedial session and set a reminder."
          );
        } else {
          setInsightMessage(
            "Reminder:",
            syncTag + "Current GWA is " + gwa + ". You can still click Schedule Review on any subject to schedule a study session with a reminder."
          );
        }
      }

      function renderGradesTable(customNotice) {
        const tbody = document.getElementById("gradesTableBody");
        if (!tbody) return;

        const searchVal = (document.getElementById("gradeSearchInput")?.value || "").trim().toLowerCase();
        const statusFilter = document.getElementById("gradeStatusFilter")?.value || "All";

        const filtered = grades.filter(function (item) {
          const st = computeRiskStatus(Number(item.quizAverage) || 0);
          const matchesStatus = statusFilter === "All" || st === statusFilter;
          const matchesSearch = !searchVal || String(item.subject).toLowerCase().includes(searchVal);
          return matchesStatus && matchesSearch;
        });

        tbody.innerHTML = "";

        if (filtered.length === 0) {
          const tr = document.createElement("tr");
          const td = document.createElement("td");
          td.colSpan = 5;
          td.className = "text-center text-muted py-4";
          td.textContent = "No matching subjects found.";
          tr.appendChild(td);
          tbody.appendChild(tr);
          updateSummaryAndGWA(customNotice);
          return;
        }

        filtered.forEach(function (item) {
          const avg = Number(item.quizAverage) || 0;
          const gp = computeGradePoint(avg).toFixed(2);
          const status = computeRiskStatus(avg);

          const tr = document.createElement("tr");

          const tdSub = document.createElement("td");
          const strongSub = document.createElement("strong");
          strongSub.textContent = item.subject;
          tdSub.appendChild(strongSub);

          const tdQuiz = document.createElement("td");
          tdQuiz.textContent = avg + "%";

          const tdGrade = document.createElement("td");
          const gradeSpan = document.createElement("span");
          gradeSpan.className = status === "Needs Review" ? "grade-score-risk" : "grade-score-strong";
          gradeSpan.textContent = gp;
          tdGrade.appendChild(gradeSpan);

          const tdStatus = document.createElement("td");
          const badge = document.createElement("span");
          if (status === "Excelling") {
            badge.className = "badge text-bg-success";
          } else if (status === "Needs Review") {
            badge.className = "badge text-bg-warning text-dark";
          } else {
            badge.className = "badge text-bg-primary";
          }
          badge.textContent = status;
          tdStatus.appendChild(badge);

          const tdActions = document.createElement("td");
          tdActions.className = "text-nowrap";

          const schedBtn = document.createElement("button");
          schedBtn.type = "button";
          schedBtn.className = "btn btn-sm btn-outline-primary";
          schedBtn.textContent = "Schedule Review";
          schedBtn.addEventListener("click", function () {
            const result = scheduleRemedialReview(item.subject, avg);
            renderGradesTable({
              title: "Scheduled & Reminder Set:",
              text: result.alreadyScheduled
                ? item.subject + " is already scheduled for " + result.dateLabel + " in your Schedule planner."
                : item.subject + " has been scheduled for " + result.dateLabel + " in your Schedule planner. Don't forget your review session!"
            });
          });

          tdActions.appendChild(schedBtn);

          tr.appendChild(tdSub);
          tr.appendChild(tdQuiz);
          tr.appendChild(tdGrade);
          tr.appendChild(tdStatus);
          tr.appendChild(tdActions);

          tbody.appendChild(tr);
        });

        updateSummaryAndGWA(customNotice);
      }

      document.addEventListener("DOMContentLoaded", function () {
        const searchInput = document.getElementById("gradeSearchInput");
        const statusFilter = document.getElementById("gradeStatusFilter");
        const syncBtn = document.getElementById("syncGradesBtn");

        if (searchInput) searchInput.addEventListener("input", function () { renderGradesTable(); });
        if (statusFilter) statusFilter.addEventListener("change", function () { renderGradesTable(); });

        if (syncBtn) {
          syncBtn.addEventListener("click", function () {
            const autoResult = autoDetectQuizScoresFromStorage(grades);
            grades = autoResult.items;
            lastDetectedCount = autoResult.detectedCount;
            localStorage.setItem(GRADES_STORAGE_KEY, JSON.stringify(grades));
            renderGradesTable({
              title: "Quiz Scores Synced:",
              text: "Scanned localStorage and updated grades (" + lastDetectedCount + " quiz record(s) detected)."
            });
          });
        }

        renderGradesTable();
      });
    })();

    (function () {
      const PROFILE_STORAGE_KEY = "edupulse_student_profile_v2";
      const AUTOMATION_STORAGE_KEY = "edupulse_ai_automation_v2";

      const defaultProfile = {
        fullName: "Aijane Omac",
        course: "BSIT",
        yearLevel: "1st Year",
        section: "IT1R13",
        campus: "USTP Cagayan de Oro",
        targetGwa: "1.75 (Academic Scholar)",
        photoDataUrl: ""
      };

      const defaultAutomation = {
        remedialAuto: true,
        gradesSync: true,
        pomodoroChime: true,
        moduleAiTips: true,
        masteryThreshold: "80",
        focusDuration: "25",
        difficultyMode: "auto"
      };

      function loadProfile() {
        try {
          const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
          if (!raw) return Object.assign({}, defaultProfile);
          return Object.assign({}, defaultProfile, JSON.parse(raw));
        } catch (e) {
          return Object.assign({}, defaultProfile);
        }
      }

      function saveProfile(profileObj) {
        localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profileObj));
      }

      function loadAutomation() {
        try {
          const raw = localStorage.getItem(AUTOMATION_STORAGE_KEY);
          if (!raw) return Object.assign({}, defaultAutomation);
          return Object.assign({}, defaultAutomation, JSON.parse(raw));
        } catch (e) {
          return Object.assign({}, defaultAutomation);
        }
      }

      function saveAutomation(autoObj) {
        localStorage.setItem(AUTOMATION_STORAGE_KEY, JSON.stringify(autoObj));
      }

      function applyAvatarVisuals(photoDataUrl, fullName) {
        const previewImg = document.getElementById("profilePhotoPreview");
        const placeholderIcon = document.getElementById("profilePhotoPlaceholder");
        const navImg = document.getElementById("navStudentAvatar");
        const navIcon = document.getElementById("navStudentIcon");
        const navLabel = document.getElementById("navStudentLabel");

        const hasPhoto = typeof photoDataUrl === "string" && photoDataUrl.startsWith("data:image/");

        if (previewImg && placeholderIcon) {
          if (hasPhoto) {
            previewImg.src = photoDataUrl;
            previewImg.classList.remove("d-none");
            placeholderIcon.classList.add("d-none");
          } else {
            previewImg.src = "";
            previewImg.classList.add("d-none");
            placeholderIcon.classList.remove("d-none");
          }
        }

        if (navImg && navIcon) {
          if (hasPhoto) {
            navImg.src = photoDataUrl;
            navImg.classList.remove("d-none");
            navIcon.classList.add("d-none");
          } else {
            navImg.src = "";
            navImg.classList.add("d-none");
            navIcon.classList.remove("d-none");
          }
        }

        if (navLabel) {
          navLabel.textContent = (fullName || "Aijane Omac").trim();
        }
      }

      document.addEventListener("DOMContentLoaded", function () {
        let profile = loadProfile();
        let automation = loadAutomation();

        const nameInput = document.getElementById("studentFullName");
        const courseSelect = document.getElementById("studentCourse");
        const yearSelect = document.getElementById("studentYearLevel");
        const sectionInput = document.getElementById("studentSection");
        const campusInput = document.getElementById("studentCampus");
        const gwaSelect = document.getElementById("studentTargetGwa");
        const photoInput = document.getElementById("profilePhotoInput");
        const removePhotoBtn = document.getElementById("removePhotoBtn");
        const profileForm = document.getElementById("studentProfileForm");
        const statusText = document.getElementById("portalStatusText");

        const remToggle = document.getElementById("toggleRemedialAuto");
        const gradesToggle = document.getElementById("toggleGradesSync");
        const pomoToggle = document.getElementById("togglePomodoroChime");
        const tipsToggle = document.getElementById("toggleModuleAiTips");
        const thresholdSelect = document.getElementById("aiMasteryThreshold");
        const focusSelect = document.getElementById("aiFocusDuration");
        const diffModeSelect = document.getElementById("aiDifficultyMode");
        const resetBtn = document.getElementById("resetPortalDataBtn");

        if (nameInput) nameInput.value = profile.fullName;
        if (courseSelect) courseSelect.value = profile.course;
        if (yearSelect) yearSelect.value = profile.yearLevel;
        if (sectionInput) sectionInput.value = profile.section;
        if (campusInput) campusInput.value = profile.campus;
        if (gwaSelect) gwaSelect.value = profile.targetGwa;
        applyAvatarVisuals(profile.photoDataUrl, profile.fullName);

        if (remToggle) remToggle.checked = Boolean(automation.remedialAuto);
        if (gradesToggle) gradesToggle.checked = Boolean(automation.gradesSync);
        if (pomoToggle) pomoToggle.checked = Boolean(automation.pomodoroChime);
        if (tipsToggle) tipsToggle.checked = Boolean(automation.moduleAiTips);
        if (thresholdSelect) thresholdSelect.value = String(automation.masteryThreshold || "80");
        if (focusSelect) focusSelect.value = String(automation.focusDuration || "25");
        if (diffModeSelect) diffModeSelect.value = String(automation.difficultyMode || "auto");

        if (photoInput) {
          photoInput.addEventListener("change", function () {
            const file = photoInput.files && photoInput.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = function (evt) {
              const resultUrl = typeof evt.target?.result === "string" ? evt.target.result : "";
              if (!resultUrl) return;
              profile.photoDataUrl = resultUrl;
              applyAvatarVisuals(profile.photoDataUrl, nameInput ? nameInput.value : profile.fullName);
              if (statusText) {
                statusText.textContent = "Picture selected (" + file.name + "). Click \"Save Profile Settings\" to save changes.";
              }
            };
            reader.readAsDataURL(file);
          });
        }

        if (removePhotoBtn) {
          removePhotoBtn.addEventListener("click", function () {
            profile.photoDataUrl = "";
            if (photoInput) photoInput.value = "";
            applyAvatarVisuals("", nameInput ? nameInput.value : profile.fullName);
            if (statusText) {
              statusText.textContent = "Profile picture removed. Click \"Save Profile Settings\" to apply.";
            }
          });
        }

        if (profileForm) {
          profileForm.addEventListener("submit", function (e) {
            e.preventDefault();
            profile = {
              fullName: (nameInput?.value || "Aijane Omac").trim(),
              course: courseSelect?.value || "BSIT",
              yearLevel: yearSelect?.value || "1st Year",
              section: (sectionInput?.value || "IT1R13").trim(),
              campus: (campusInput?.value || "USTP Cagayan de Oro").trim(),
              targetGwa: gwaSelect?.value || "1.75 (Academic Scholar)",
              photoDataUrl: profile.photoDataUrl || ""
            };
            saveProfile(profile);
            applyAvatarVisuals(profile.photoDataUrl, profile.fullName);
            if (statusText) {
              statusText.textContent =
                "Saved: " + profile.fullName + " • " + profile.course + " • " + profile.yearLevel +
                " (" + profile.section + ") at " + profile.campus + ".";
            }
          });
        }

        function handleAutomationChange() {
          automation = {
            remedialAuto: Boolean(remToggle?.checked),
            gradesSync: Boolean(gradesToggle?.checked),
            pomodoroChime: Boolean(pomoToggle?.checked),
            moduleAiTips: Boolean(tipsToggle?.checked),
            masteryThreshold: thresholdSelect?.value || "80",
            focusDuration: focusSelect?.value || "25",
            difficultyMode: diffModeSelect?.value || "auto"
          };
          saveAutomation(automation);
          if (statusText) {
            statusText.textContent =
              "Saved AI Automation: Target " + automation.masteryThreshold + "% mastery • " +
              automation.focusDuration + "-min focus blocks • Mode: " + automation.difficultyMode + ".";
          }
        }

        [remToggle, gradesToggle, pomoToggle, tipsToggle, thresholdSelect, focusSelect, diffModeSelect].forEach(function (el) {
          if (el) el.addEventListener("change", handleAutomationChange);
        });

        if (resetBtn) {
          resetBtn.addEventListener("click", function () {
            localStorage.removeItem(PROFILE_STORAGE_KEY);
            localStorage.removeItem(AUTOMATION_STORAGE_KEY);
            localStorage.removeItem("edupulse_14courses_modules_v8");
            localStorage.removeItem("edupulse_grades_standing_v1");
            localStorage.removeItem("edupulse_schedule_tasks_v1");

            profile = Object.assign({}, defaultProfile);
            automation = Object.assign({}, defaultAutomation);

            if (nameInput) nameInput.value = profile.fullName;
            if (courseSelect) courseSelect.value = profile.course;
            if (yearSelect) yearSelect.value = profile.yearLevel;
            if (sectionInput) sectionInput.value = profile.section;
            if (campusInput) campusInput.value = profile.campus;
            if (gwaSelect) gwaSelect.value = profile.targetGwa;
            if (photoInput) photoInput.value = "";
            applyAvatarVisuals("", profile.fullName);

            if (remToggle) remToggle.checked = automation.remedialAuto;
            if (gradesToggle) gradesToggle.checked = automation.gradesSync;
            if (pomoToggle) pomoToggle.checked = automation.pomodoroChime;
            if (tipsToggle) tipsToggle.checked = automation.moduleAiTips;
            if (thresholdSelect) thresholdSelect.value = automation.masteryThreshold;
            if (focusSelect) focusSelect.value = automation.focusDuration;
            if (diffModeSelect) diffModeSelect.value = automation.difficultyMode;

            if (statusText) {statusText.textContent = "Reset complete: Default profile and portal settings restored.";}
  }); 

 const navLinks = document.querySelectorAll('#navbarNav .nav-link, .sidebar .nav-link');
if (navLinks.length > 0) {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach((link) => {
    const href = link.getAttribute('href') || '';
    const targetPage = href.split('/').pop();
    link.classList.toggle('active', targetPage === currentPath);
  });
}
const profileToggle = document.getElementById('navStudentName');
if (profileToggle) {
  const profileDropdown = profileToggle.closest('.dropdown');
  const profileMenu = profileDropdown ? profileDropdown.querySelector('.dropdown-menu') : null;

  if (profileDropdown && profileMenu) {
    profileToggle.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();

      const isOpen = profileMenu.classList.contains('show');
      document.querySelectorAll('.dropdown-menu.show').forEach((menu) => {
        menu.classList.remove('show');
      });
      document.querySelectorAll('[data-bs-toggle="dropdown"][aria-expanded="true"]').forEach((btn) => {
        btn.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        profileMenu.classList.add('show');
        profileToggle.setAttribute('aria-expanded', 'true');
      }
    });

    document.addEventListener('click', function (e) {
      if (!profileDropdown.contains(e.target)) {
        profileMenu.classList.remove('show');
        profileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
}
}});
})();