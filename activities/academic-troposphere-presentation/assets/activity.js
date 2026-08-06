
(() => {
  "use strict";

  const STORAGE_KEY = "teacherLoramAcademicTroposphereV1";
  const VIDEO_ID = "ie_QU3On0_E";

  const pageOrder = [
    "structure",
    "signposting",
    "definitions",
    "process",
    "visuals",
    "terminology",
    "precision",
    "delivery",
    "plan",
    "qa"
  ];

  const maximums = {
    structure: 10,
    signposting: 8,
    definitions: 6,
    process: 7,
    visuals: 6,
    terminology: 6,
    precision: 6
  };

  const defaultState = {
    structure: { completed: false, score: 0, answers: {} },
    signposting: { completed: false, score: 0, answers: {} },
    definitions: { completed: false, score: 0, answers: {} },
    process: { completed: false, score: 0, order: [] },
    visuals: { completed: false, score: 0, answers: {} },
    terminology: { completed: false, score: 0, answers: {} },
    precision: { completed: false, score: 0, answers: {} },
    delivery: {
      completed: false,
      lines: [false, false, false, false, false]
    },
    plan: {
      completed: false,
      title: "",
      problem: "",
      importance: "",
      data: "",
      method: "",
      visual: "",
      result: "",
      limitation: "",
      application: ""
    },
    qa: {
      completed: false,
      question1: "",
      answer1: "",
      question2: "",
      answer2: "",
      recorded: false
    }
  };

  function freshState() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved) return freshState();

      return {
        structure: { ...defaultState.structure, ...(saved.structure || {}) },
        signposting: { ...defaultState.signposting, ...(saved.signposting || {}) },
        definitions: { ...defaultState.definitions, ...(saved.definitions || {}) },
        process: { ...defaultState.process, ...(saved.process || {}) },
        visuals: { ...defaultState.visuals, ...(saved.visuals || {}) },
        terminology: { ...defaultState.terminology, ...(saved.terminology || {}) },
        precision: { ...defaultState.precision, ...(saved.precision || {}) },
        delivery: { ...defaultState.delivery, ...(saved.delivery || {}) },
        plan: { ...defaultState.plan, ...(saved.plan || {}) },
        qa: { ...defaultState.qa, ...(saved.qa || {}) }
      };
    } catch {
      return freshState();
    }
  }

  let state = loadState();
  const page = document.body.dataset.page || "structure";
  const pageIndex = Math.max(0, pageOrder.indexOf(page));

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    const status = document.getElementById("saved-status");
    if (status) status.textContent = "Progress saved";
  }

  function requirementsMet(pageName) {
    const index = pageOrder.indexOf(pageName);
    if (index <= 0) return true;

    for (let i = 0; i < index; i += 1) {
      const previous = pageOrder[i];
      if (!state[previous].completed) return false;
    }
    return true;
  }

  function guardPage() {
    if (requirementsMet(page)) return;

    for (const pageName of pageOrder) {
      if (!state[pageName].completed) {
        const files = {
          structure: "index.html",
          signposting: "signposting.html",
          definitions: "definitions.html",
          process: "process.html",
          visuals: "visuals.html",
          terminology: "terminology.html",
          precision: "precision.html",
          delivery: "delivery.html",
          plan: "plan.html",
          qa: "qa.html"
        };
        window.location.replace(files[pageName]);
        return;
      }
    }
  }

  function updateProgress() {
    const counter = document.getElementById("step-counter");
    const bar = document.getElementById("progress-bar");

    if (counter) counter.textContent = `Step ${pageIndex + 1} of 10`;
    if (bar) bar.style.width = `${((pageIndex + 1) / 10) * 100}%`;
  }

  function restoreQuiz(sectionName) {
    const section = state[sectionName];
    if (!section || !section.completed) return;

    document.querySelectorAll(".question").forEach((question) => {
      const name = question.dataset.name;
      const correct = question.dataset.answer;
      const selected = section.answers[name];

      question.querySelectorAll(".option").forEach((option) => {
        const input = option.querySelector("input");
        input.disabled = true;

        if (input.value === selected) input.checked = true;
        if (input.value === correct) option.classList.add("correct");
        if (input.value === selected && selected !== correct) {
          option.classList.add("incorrect");
        }
      });

      question.querySelector(".feedback").classList.add("show");
    });

    const summary = document.getElementById("score-summary");
    summary.textContent =
      `${section.score}/${maximums[sectionName]} correct — your answers are saved.`;
    summary.classList.add("show");

    document.getElementById("check-answers").disabled = true;
    document.getElementById("next-page").classList.remove("disabled");
  }

  function setupQuiz() {
    if (!maximums[page] || page === "structure" || page === "process") return;

    restoreQuiz(page);

    document.getElementById("check-answers").addEventListener("click", () => {
      if (state[page].completed) return;

      const questions = [...document.querySelectorAll(".question")];
      const message = document.getElementById("section-message");

      const incomplete = questions.some(
        (question) => !question.querySelector('input[type="radio"]:checked')
      );

      if (incomplete) {
        message.textContent = "Please answer every question before checking.";
        return;
      }

      let score = 0;
      const answers = {};

      questions.forEach((question) => {
        const name = question.dataset.name;
        const correct = question.dataset.answer;
        const selected = question.querySelector('input[type="radio"]:checked');
        answers[name] = selected.value;

        question.querySelectorAll(".option").forEach((option) => {
          const input = option.querySelector("input");
          input.disabled = true;

          if (input.value === correct) option.classList.add("correct");
          if (input.checked && input.value !== correct) {
            option.classList.add("incorrect");
          }
        });

        if (selected.value === correct) score += 1;
        question.querySelector(".feedback").classList.add("show");
      });

      state[page] = { completed: true, score, answers };
      saveState();

      message.textContent = "";
      const summary = document.getElementById("score-summary");
      summary.textContent =
        `${score}/${questions.length} correct. Read the feedback under each item.`;
      summary.classList.add("show");

      document.getElementById("check-answers").disabled = true;
      document.getElementById("next-page").classList.remove("disabled");
    });
  }

  const structureFunctions = [
    ["", "Choose a presentation function"],
    ["identity", "introduce the speaker and professional role"],
    ["purpose", "state the purpose of the presentation"],
    ["problem", "explain the scientific measurement problem"],
    ["classify", "divide a technical concept into components"],
    ["method", "explain the observation geometry or method"],
    ["conversion", "explain how one product is converted into another"],
    ["access", "explain how to obtain the data products"],
    ["format", "describe the file format and fields"],
    ["visual", "introduce and interpret a time series"],
    ["applications", "present applications and close the talk"]
  ];

  function setupStructureMatching() {
    const rows = [...document.querySelectorAll(".match-row")];
    if (page !== "structure" || !rows.length) return;

    rows.forEach((row, index) => {
      const select = row.querySelector("select");
      const placeholder = structureFunctions[0];
      const items = structureFunctions.slice(1);
      const rotation = index % items.length;
      const rotated = items.slice(rotation).concat(items.slice(0, rotation));

      [placeholder, ...rotated].forEach(([value, label]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        select.appendChild(option);
      });
    });

    function addAnswer(row) {
      if (row.querySelector(".answer-note")) return;
      const correct = structureFunctions.find(
        ([value]) => value === row.dataset.answer
      )[1];
      const note = document.createElement("div");
      note.className = "answer-note";
      note.textContent = `Correct function: ${correct}`;
      row.appendChild(note);
    }

    if (state.structure.completed) {
      rows.forEach((row) => {
        const select = row.querySelector("select");
        const saved = state.structure.answers[row.dataset.name] || "";
        select.value = saved;
        select.disabled = true;

        if (saved === row.dataset.answer) row.classList.add("correct");
        else {
          row.classList.add("incorrect");
          addAnswer(row);
        }
      });

      const summary = document.getElementById("score-summary");
      summary.textContent =
        `${state.structure.score}/10 correct — your answers are saved.`;
      summary.classList.add("show");
      document.getElementById("check-structure").disabled = true;
      document.getElementById("next-page").classList.remove("disabled");
    }

    document.getElementById("check-structure").addEventListener("click", () => {
      const message = document.getElementById("section-message");
      const incomplete = rows.some((row) => !row.querySelector("select").value);

      if (incomplete) {
        message.textContent = "Match all ten extracts before checking.";
        return;
      }

      let score = 0;
      const answers = {};

      rows.forEach((row) => {
        const select = row.querySelector("select");
        answers[row.dataset.name] = select.value;
        select.disabled = true;

        if (select.value === row.dataset.answer) {
          row.classList.add("correct");
          score += 1;
        } else {
          row.classList.add("incorrect");
          addAnswer(row);
        }
      });

      state.structure = { completed: true, score, answers };
      saveState();

      message.textContent = "";
      const summary = document.getElementById("score-summary");
      summary.textContent =
        `${score}/10 correct. Notice how each extract performs one clear presentation function.`;
      summary.classList.add("show");

      document.getElementById("check-structure").disabled = true;
      document.getElementById("next-page").classList.remove("disabled");
    });
  }

  const correctProcess = [
    "signals",
    "measure",
    "total",
    "estimate",
    "subtract",
    "separate",
    "convert"
  ];

  function setupProcessSequence() {
    if (page !== "process") return;

    const answer = document.getElementById("sequence-answer");
    if (!answer) return;

    let selected = [...state.process.order];

    function render() {
      document.querySelectorAll(".sequence-item").forEach((button) => {
        button.classList.toggle("selected", selected.includes(button.dataset.id));
      });

      answer.innerHTML = "";

      if (!selected.length) {
        const empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent =
          "Select the steps on the left. They will appear here in the order you choose.";
        answer.appendChild(empty);
        return;
      }

      selected.forEach((id, index) => {
        const source = document.querySelector(
          `.sequence-item[data-id="${id}"]`
        );

        const line = document.createElement("div");
        line.className = "selected-line";

        if (state.process.completed) {
          line.classList.add(correctProcess[index] === id ? "correct" : "incorrect");
        }

        line.innerHTML =
          `<span class="selected-position">${index + 1}</span>` +
          `<span>${source.textContent.trim()}</span>`;
        answer.appendChild(line);
      });
    }

    document.querySelectorAll(".sequence-item").forEach((button) => {
      button.addEventListener("click", () => {
        if (state.process.completed || selected.includes(button.dataset.id)) return;
        selected.push(button.dataset.id);
        render();
      });
    });

    document.getElementById("undo-sequence").addEventListener("click", () => {
      if (state.process.completed) return;
      selected.pop();
      render();
    });

    document.getElementById("reset-sequence").addEventListener("click", () => {
      if (state.process.completed) return;
      selected = [];
      render();
    });

    if (state.process.completed) {
      render();
      document.getElementById("check-sequence").disabled = true;
      document.getElementById("undo-sequence").disabled = true;
      document.getElementById("reset-sequence").disabled = true;
      document.getElementById("next-page").classList.remove("disabled");

      const summary = document.getElementById("score-summary");
      summary.textContent =
        `${state.process.score}/7 positions correct — your sequence is saved.`;
      summary.classList.add("show");
    } else {
      render();
    }

    document.getElementById("check-sequence").addEventListener("click", () => {
      const message = document.getElementById("section-message");

      if (selected.length !== 7) {
        message.textContent = "Select all seven steps before checking.";
        return;
      }

      let score = 0;
      selected.forEach((id, index) => {
        if (correctProcess[index] === id) score += 1;
      });

      state.process = { completed: true, score, order: selected };
      saveState();
      render();

      const feedback = document.getElementById("sequence-feedback");
      feedback.innerHTML =
        "<strong>Clear method sequence:</strong> signal path → measured travel time → " +
        "total delay → estimate the tropospheric contribution → subtract it for precise " +
        "positioning → separate dry and wet components → convert wet delay when meteorological " +
        "measurements are available.";
      feedback.classList.add("show");

      message.textContent = "";
      const summary = document.getElementById("score-summary");
      summary.textContent = `${score}/7 positions correct.`;
      summary.classList.add("show");

      document.getElementById("check-sequence").disabled = true;
      document.getElementById("undo-sequence").disabled = true;
      document.getElementById("reset-sequence").disabled = true;
      document.getElementById("next-page").classList.remove("disabled");
    });
  }

  let player = null;
  let playerReady = false;
  let clipTimer = null;

  function setupDelivery() {
    if (page !== "delivery") return;

    window.onYouTubeIframeAPIReady = function () {
      player = new YT.Player("video-player", {
        host: "https://www.youtube-nocookie.com",
        videoId: VIDEO_ID,
        playerVars: { playsinline: 1, rel: 0 },
        events: {
          onReady: () => {
            playerReady = true;
          }
        }
      });
    };

    const apiScript = document.createElement("script");
    apiScript.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(apiScript);

    document.querySelectorAll(".clip-button").forEach((button) => {
      button.addEventListener("click", () => {
        if (!playerReady || !player) return;

        if (clipTimer) clearTimeout(clipTimer);

        const start = Number(button.dataset.start);
        const end = Number(button.dataset.end);
        const speed = Number(document.getElementById("playback-speed").value);

        try {
          player.setPlaybackRate(speed);
        } catch {
          // YouTube controls available playback rates.
        }

        player.seekTo(start, true);
        player.playVideo();

        clipTimer = setTimeout(() => {
          if (player && typeof player.pauseVideo === "function") player.pauseVideo();
        }, ((end - start) / speed) * 1000);
      });
    });

    const checks = [...document.querySelectorAll(".shadow-done")];
    checks.forEach((check, index) => {
      check.checked = Boolean(state.delivery.lines[index]);

      check.addEventListener("change", () => {
        state.delivery.lines[index] = check.checked;
        saveState();
        updateDeliveryProgress(checks);
      });
    });

    function updateDeliveryProgress(items) {
      const count = items.filter((item) => item.checked).length;
      document.getElementById("shadow-progress").textContent =
        `${count}/${items.length} extracts practised`;
      document.getElementById("complete-delivery").disabled = count !== items.length;
    }

    document.getElementById("complete-delivery").addEventListener("click", () => {
      state.delivery.completed = true;
      saveState();

      const summary = document.getElementById("score-summary");
      summary.textContent =
        "Delivery practice complete. Keep the pauses and information units when you present your own research.";
      summary.classList.add("show");

      document.getElementById("next-page").classList.remove("disabled");
      document.getElementById("complete-delivery").disabled = true;
    });

    if (state.delivery.completed) {
      document.getElementById("next-page").classList.remove("disabled");
      const summary = document.getElementById("score-summary");
      summary.textContent =
        "Delivery practice complete — your progress is saved.";
      summary.classList.add("show");
    }

    updateDeliveryProgress(checks);
    setupRecorder("delivery");
  }

  function setupRecorder(context) {
    const startButton = document.getElementById("start-recording");
    if (!startButton) return;

    const stopButton = document.getElementById("stop-recording");
    const status = document.getElementById("record-status");
    const playback = document.getElementById("audio-playback");

    let recorder = null;
    let stream = null;
    let chunks = [];
    let recordingUrl = null;

    startButton.addEventListener("click", async () => {
      if (!navigator.mediaDevices || !window.MediaRecorder) {
        status.textContent =
          "Recording is not supported here. Use your phone recorder instead.";
        return;
      }

      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        chunks = [];
        recorder = new MediaRecorder(stream);

        recorder.addEventListener("dataavailable", (event) => {
          if (event.data.size > 0) chunks.push(event.data);
        });

        recorder.addEventListener("stop", () => {
          const blob = new Blob(chunks, { type: recorder.mimeType });

          if (recordingUrl) URL.revokeObjectURL(recordingUrl);
          recordingUrl = URL.createObjectURL(blob);
          playback.src = recordingUrl;
          playback.style.display = "block";

          stream.getTracks().forEach((track) => track.stop());
          status.textContent = "Recording ready — listen and compare.";

          if (context === "qa") {
            state.qa.recorded = true;
            saveState();
            updateQaCompletion();
          }
        });

        recorder.start();
        startButton.disabled = true;
        stopButton.disabled = false;
        status.textContent = "Recording…";
      } catch {
        status.textContent =
          "Microphone permission was not granted. You can use a phone recorder.";
      }
    });

    stopButton.addEventListener("click", () => {
      if (recorder && recorder.state === "recording") {
        recorder.stop();
        startButton.disabled = false;
        stopButton.disabled = true;
      }
    });
  }

  function buildPresentation(plan) {
    const value = (name, fallback) =>
      (plan[name] || "").trim() || fallback;

    return [
      `Good morning. Today, I'll present ${value("title", "my tropospheric GNSS study")}.`,
      "",
      `The research problem is ${value("problem", "the problem investigated in this study")}.`,
      `This is important because ${value("importance", "it affects geodetic or atmospheric analysis")}.`,
      "",
      `The data used in this study come from ${value("data", "the selected GNSS stations or products")}.`,
      `First, we ${value("method", "apply the main processing method")}.`,
      "",
      `This figure shows ${value("visual", "the main result or time series")}.`,
      `The main result is that ${value("result", "a clear pattern is observed")}.`,
      "",
      `One limitation is ${value("limitation", "the limitation identified in the analysis")}.`,
      `One possible application is ${value("application", "the scientific or operational application")}.`,
      "",
      "To summarize, the study connects GNSS observations, tropospheric products and a clear scientific application.",
      "Thank you for your attention. I'd be happy to answer any questions."
    ].join("\n");
  }

  function setupPlanner() {
    if (page !== "plan") return;

    const fields = [
      "title",
      "problem",
      "importance",
      "data",
      "method",
      "visual",
      "result",
      "limitation",
      "application"
    ];

    function updatePreview() {
      document.getElementById("script-preview").textContent =
        buildPresentation(state.plan);
    }

    function validate(showMessage) {
      const complete = fields.every(
        (name) => state.plan[name] && state.plan[name].trim()
      );

      document.getElementById("next-page").classList.toggle("disabled", !complete);

      if (complete) {
        state.plan.completed = true;
        saveState();
      }

      if (showMessage && !complete) {
        document.getElementById("section-message").textContent =
          "Complete all nine planning fields before moving to Q&A practice.";
      } else if (complete) {
        document.getElementById("section-message").textContent = "";
      }

      return complete;
    }

    fields.forEach((name) => {
      const field = document.getElementById(name);
      field.value = state.plan[name] || "";

      field.addEventListener("input", () => {
        state.plan[name] = field.value;
        saveState();
        updatePreview();
        validate(false);
      });
    });

    document.getElementById("check-plan").addEventListener("click", () => {
      if (!validate(true)) return;

      const summary = document.getElementById("score-summary");
      summary.textContent =
        "Your presentation scaffold is complete. Practise it aloud and adapt the wording to your real slides.";
      summary.classList.add("show");
    });

    updatePreview();
    validate(false);
  }

  const qaPrompts = {
    clarify: {
      question: "Could you clarify what you mean by the wet component?",
      starter:
        "Certainly. In this presentation, the wet component refers to…"
    },
    method: {
      question: "Why did you choose this processing method?",
      starter:
        "The main reason was that this method allows us to…"
    },
    sensitivity: {
      question: "How sensitive are the results to the available meteorological data?",
      starter:
        "The results depend on… Under the conditions used here…"
    },
    limitation: {
      question: "What is the main limitation of the study?",
      starter:
        "One limitation is… This means that…"
    },
    application: {
      question: "How could these results be applied operationally?",
      starter:
        "One possible application is… In practice, this could…"
    },
    transfer: {
      question: "Would you expect the same result in another region?",
      starter:
        "We have not tested that directly, but based on the current results…"
    }
  };

  function setupQa() {
    if (page !== "qa") return;

    const question1 = document.getElementById("question1");
    const question2 = document.getElementById("question2");
    const answer1 = document.getElementById("answer1");
    const answer2 = document.getElementById("answer2");

    Object.entries(qaPrompts).forEach(([value, data]) => {
      [question1, question2].forEach((select) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = data.question;
        select.appendChild(option);
      });
    });

    question1.value = state.qa.question1 || "";
    question2.value = state.qa.question2 || "";
    answer1.value = state.qa.answer1 || "";
    answer2.value = state.qa.answer2 || "";

    function updateStarter(select, answer, starterId, stateQuestion, stateAnswer) {
      const selected = select.value;
      document.getElementById(starterId).textContent =
        selected ? qaPrompts[selected].starter : "Choose a question to see a response starter.";

      state.qa[stateQuestion] = selected;
      state.qa[stateAnswer] = answer.value;
      saveState();
      updateQaCompletion();
    }

    question1.addEventListener("change", () => {
      updateStarter(question1, answer1, "starter1", "question1", "answer1");
    });

    question2.addEventListener("change", () => {
      updateStarter(question2, answer2, "starter2", "question2", "answer2");
    });

    answer1.addEventListener("input", () => {
      state.qa.answer1 = answer1.value;
      saveState();
      updateQaCompletion();
    });

    answer2.addEventListener("input", () => {
      state.qa.answer2 = answer2.value;
      saveState();
      updateQaCompletion();
    });

    updateStarter(question1, answer1, "starter1", "question1", "answer1");
    updateStarter(question2, answer2, "starter2", "question2", "answer2");

    setupRecorder("qa");

    document.getElementById("complete-activity").addEventListener("click", () => {
      state.qa.completed = true;
      saveState();

      const total = Object.entries(maximums).reduce(
        (sum, [name]) => sum + state[name].score,
        0
      );

      document.getElementById("final-score").textContent = `${total}/49`;

      for (const name of Object.keys(maximums)) {
        document.getElementById(`${name}-score`).textContent =
          `${state[name].score}/${maximums[name]}`;
      }

      document.getElementById("final-panel").classList.add("show");
      document.getElementById("final-panel").scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    });

    if (state.qa.completed) {
      document.getElementById("complete-activity").disabled = false;
    }

    updateQaCompletion();
  }

  function updateQaCompletion() {
    if (page !== "qa") return;

    const completeText =
      state.qa.question1 &&
      state.qa.question2 &&
      state.qa.question1 !== state.qa.question2 &&
      state.qa.answer1.trim().length >= 25 &&
      state.qa.answer2.trim().length >= 25;

    const button = document.getElementById("complete-activity");
    button.disabled = !completeText;

    const message = document.getElementById("section-message");

    if (
      state.qa.question1 &&
      state.qa.question2 &&
      state.qa.question1 === state.qa.question2
    ) {
      message.textContent = "Choose two different Q&A questions.";
    } else {
      message.textContent = "";
    }
  }

  function setupRestart() {
    document.querySelectorAll("[data-restart]").forEach((button) => {
      button.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEY);
        window.location.href = "index.html";
      });
    });
  }

  guardPage();
  updateProgress();
  setupStructureMatching();
  setupQuiz();
  setupProcessSequence();
  setupDelivery();
  setupPlanner();
  setupQa();
  setupRestart();
})();
