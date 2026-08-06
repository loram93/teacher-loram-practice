
(() => {
  "use strict";

  const STORAGE_KEY = "teacherLoramPresentItClearlyV1";
  const pageOrder = [
    "video",
    "vocabulary",
    "order",
    "chunks",
    "clear-language",
    "plan",
    "record"
  ];

  const defaultState = {
    video: { completed: false, score: 0, answers: {} },
    vocabulary: { completed: false, score: 0, answers: {} },
    order: { completed: false, score: 0, order: [] },
    chunks: { completed: false, score: 0, answers: {} },
    clearLanguage: { completed: false, score: 0, answers: {} },
    plan: {
      completed: false,
      idea: "",
      problem: "",
      process: "",
      benefit1: "",
      benefit2: "",
      audience: ""
    },
    record: {
      recorded: false,
      checklist: [false, false, false, false, false, false, false],
      completed: false
    }
  };

  const maximums = {
    video: 3,
    vocabulary: 8,
    order: 7,
    chunks: 7,
    clearLanguage: 6
  };

  function freshState() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved) return freshState();

      return {
        video: { ...defaultState.video, ...(saved.video || {}) },
        vocabulary: { ...defaultState.vocabulary, ...(saved.vocabulary || {}) },
        order: { ...defaultState.order, ...(saved.order || {}) },
        chunks: { ...defaultState.chunks, ...(saved.chunks || {}) },
        clearLanguage: {
          ...defaultState.clearLanguage,
          ...(saved.clearLanguage || {})
        },
        plan: { ...defaultState.plan, ...(saved.plan || {}) },
        record: { ...defaultState.record, ...(saved.record || {}) }
      };
    } catch {
      return freshState();
    }
  }

  let state = loadState();
  const page = document.body.dataset.page || "video";
  const pageIndex = Math.max(0, pageOrder.indexOf(page));

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    const saved = document.getElementById("saved-status");
    if (saved) saved.textContent = "Progress saved";
  }

  function requirementsMet(pageName) {
    if (pageName === "video") return true;
    if (pageName === "vocabulary") return state.video.completed;
    if (pageName === "order") {
      return state.video.completed && state.vocabulary.completed;
    }
    if (pageName === "chunks") {
      return state.video.completed &&
        state.vocabulary.completed &&
        state.order.completed;
    }
    if (pageName === "clear-language") {
      return state.video.completed &&
        state.vocabulary.completed &&
        state.order.completed &&
        state.chunks.completed;
    }
    if (pageName === "plan") {
      return state.video.completed &&
        state.vocabulary.completed &&
        state.order.completed &&
        state.chunks.completed &&
        state.clearLanguage.completed;
    }
    if (pageName === "record") {
      return state.plan.completed;
    }
    return true;
  }

  function guardPage() {
    if (requirementsMet(page)) return;

    if (!state.video.completed) window.location.replace("index.html");
    else if (!state.vocabulary.completed) window.location.replace("vocabulary.html");
    else if (!state.order.completed) window.location.replace("order.html");
    else if (!state.chunks.completed) window.location.replace("chunks.html");
    else if (!state.clearLanguage.completed) {
      window.location.replace("clear-language.html");
    } else if (!state.plan.completed) {
      window.location.replace("plan.html");
    }
  }

  function updateProgress() {
    const counter = document.getElementById("step-counter");
    const bar = document.getElementById("progress-bar");

    if (counter) counter.textContent = `Step ${pageIndex + 1} of 7`;
    if (bar) bar.style.width = `${((pageIndex + 1) / 7) * 100}%`;
  }

  function stateKeyForPage(pageName) {
    return pageName === "clear-language" ? "clearLanguage" : pageName;
  }

  function restoreQuiz(pageName) {
    const key = stateKeyForPage(pageName);
    const section = state[key];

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
      `${section.score}/${maximums[key]} correct — your answers are saved.`;
    summary.classList.add("show");

    document.getElementById("check-answers").disabled = true;
    document.getElementById("next-page").classList.remove("disabled");
  }

  function setupQuiz() {
    const key = stateKeyForPage(page);
    if (!maximums[key] || page === "vocabulary" || page === "order") return;

    restoreQuiz(page);

    document.getElementById("check-answers").addEventListener("click", () => {
      if (state[key].completed) return;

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

      state[key] = { completed: true, score, answers };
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

  const vocabularyDefinitions = [
    ["", "Choose a function"],
    ["greet", "greet the audience"],
    ["topic", "introduce the topic"],
    ["first", "introduce the first point"],
    ["move", "move to the next point"],
    ["visual", "describe information on a slide"],
    ["final", "introduce the final point"],
    ["finish", "finish the presentation politely"],
    ["questions", "invite questions from the audience"]
  ];

  function setupVocabulary() {
    const rows = [...document.querySelectorAll(".match-row")];
    if (!rows.length) return;

    rows.forEach((row, index) => {
      const select = row.querySelector("select");
      const placeholder = vocabularyDefinitions[0];
      const definitions = vocabularyDefinitions.slice(1);
      const rotation = index % definitions.length;
      const rotated = definitions
        .slice(rotation)
        .concat(definitions.slice(0, rotation));

      [placeholder, ...rotated].forEach(([value, label]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        select.appendChild(option);
      });
    });

    if (state.vocabulary.completed) {
      rows.forEach((row) => {
        const name = row.dataset.name;
        const select = row.querySelector("select");
        const saved = state.vocabulary.answers[name] || "";
        select.value = saved;
        select.disabled = true;

        if (saved === row.dataset.answer) {
          row.classList.add("correct");
        } else {
          row.classList.add("incorrect");
          addMatchAnswer(row);
        }
      });

      const summary = document.getElementById("score-summary");
      summary.textContent =
        `${state.vocabulary.score}/8 correct — your answers are saved.`;
      summary.classList.add("show");
      document.getElementById("check-vocabulary").disabled = true;
      document.getElementById("next-page").classList.remove("disabled");
    }

    document.getElementById("check-vocabulary").addEventListener("click", () => {
      if (state.vocabulary.completed) return;

      const message = document.getElementById("section-message");
      const incomplete = rows.some((row) => !row.querySelector("select").value);

      if (incomplete) {
        message.textContent = "Please match every expression before checking.";
        return;
      }

      let score = 0;
      const answers = {};

      rows.forEach((row) => {
        const name = row.dataset.name;
        const select = row.querySelector("select");
        answers[name] = select.value;
        select.disabled = true;

        if (select.value === row.dataset.answer) {
          row.classList.add("correct");
          score += 1;
        } else {
          row.classList.add("incorrect");
          addMatchAnswer(row);
        }
      });

      state.vocabulary = { completed: true, score, answers };
      saveState();

      message.textContent = "";
      const summary = document.getElementById("score-summary");
      summary.textContent = `${score}/8 correct.`;
      summary.classList.add("show");
      document.getElementById("check-vocabulary").disabled = true;
      document.getElementById("next-page").classList.remove("disabled");
    });
  }

  function addMatchAnswer(row) {
    if (row.querySelector(".answer-note")) return;
    const correctValue = row.dataset.answer;
    const label = vocabularyDefinitions.find(
      ([value]) => value === correctValue
    )[1];

    const note = document.createElement("div");
    note.className = "answer-note";
    note.textContent = `Correct function: ${label}`;
    row.appendChild(note);
  }

  const correctSequence = [
    "greeting",
    "topic",
    "first",
    "next",
    "final",
    "thanks",
    "questions"
  ];

  function setupSequence() {
    const bank = document.getElementById("sequence-bank");
    const answer = document.getElementById("sequence-answer");
    if (!bank || !answer) return;

    let selected = [...state.order.order];

    function render() {
      document.querySelectorAll(".sequence-item").forEach((button) => {
        button.classList.toggle("selected", selected.includes(button.dataset.id));
      });

      answer.innerHTML = "";

      if (!selected.length) {
        const empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent =
          "Select the lines on the left. They will appear here in the order you choose.";
        answer.appendChild(empty);
        return;
      }

      selected.forEach((id, index) => {
        const source = document.querySelector(
          `.sequence-item[data-id="${id}"]`
        );
        const line = document.createElement("div");
        line.className = "selected-line";
        line.dataset.id = id;

        if (state.order.completed) {
          line.classList.add(
            correctSequence[index] === id ? "correct" : "incorrect"
          );
        }

        line.innerHTML =
          `<span class="selected-position">${index + 1}</span>` +
          `<span>${source.textContent.trim()}</span>`;
        answer.appendChild(line);
      });
    }

    document.querySelectorAll(".sequence-item").forEach((button) => {
      button.addEventListener("click", () => {
        if (state.order.completed || selected.includes(button.dataset.id)) return;
        selected.push(button.dataset.id);
        render();
      });
    });

    document.getElementById("undo-sequence").addEventListener("click", () => {
      if (state.order.completed) return;
      selected.pop();
      render();
    });

    document.getElementById("reset-sequence").addEventListener("click", () => {
      if (state.order.completed) return;
      selected = [];
      render();
    });

    if (state.order.completed) {
      render();
      document.getElementById("check-sequence").disabled = true;
      document.getElementById("undo-sequence").disabled = true;
      document.getElementById("reset-sequence").disabled = true;
      document.getElementById("next-page").classList.remove("disabled");

      const summary = document.getElementById("score-summary");
      summary.textContent =
        `${state.order.score}/7 positions correct — your order is saved.`;
      summary.classList.add("show");
    } else {
      render();
    }

    document.getElementById("check-sequence").addEventListener("click", () => {
      const message = document.getElementById("section-message");

      if (selected.length !== 7) {
        message.textContent = "Select all seven lines before checking.";
        return;
      }

      let score = 0;
      selected.forEach((id, index) => {
        if (correctSequence[index] === id) score += 1;
      });

      state.order = { completed: true, score, order: selected };
      saveState();
      message.textContent = "";
      render();

      const feedback = document.getElementById("sequence-feedback");
      feedback.innerHTML =
        "<strong>Correct structure:</strong> greeting → topic → first point → " +
        "next point → final point → thanks → questions. This structure gives " +
        "the audience clear signposts from beginning to end.";
      feedback.classList.add("show");

      const summary = document.getElementById("score-summary");
      summary.textContent = `${score}/7 positions correct.`;
      summary.classList.add("show");

      document.getElementById("check-sequence").disabled = true;
      document.getElementById("undo-sequence").disabled = true;
      document.getElementById("reset-sequence").disabled = true;
      document.getElementById("next-page").classList.remove("disabled");
    });
  }

  const samples = {
    checklist: {
      idea: "a digital checklist for new employees",
      problem: "new employees sometimes forget important first-week tasks",
      process: "it gives employees a simple list of tasks and useful links",
      benefit1: "save time",
      benefit2: "reduce mistakes",
      audience: "new employees and their managers"
    },
    whatsapp: {
      idea: "a WhatsApp appointment service",
      problem: "customers sometimes miss appointments or wait too long for information",
      process: "customers can confirm, cancel or change an appointment by message",
      benefit1: "help customers",
      benefit2: "improve communication",
      audience: "customers and the customer service team"
    },
    calendar: {
      idea: "a shared calendar for the team",
      problem: "people sometimes forget meetings and deadlines",
      process: "the team can see meetings, deadlines and important events in one place",
      benefit1: "organize the team",
      benefit2: "save time",
      audience: "employees and team leaders"
    },
    training: {
      idea: "a short English training session",
      problem: "employees need simple English for international customers",
      process: "the session teaches useful phrases for greetings, questions and emails",
      benefit1: "help employees communicate",
      benefit2: "improve customer service",
      audience: "employees who speak with international customers"
    }
  };

  function buildScript(plan) {
    const safe = (value, fallback) => value.trim() || fallback;

    return [
      "Good morning, everyone.",
      `Today, I'm going to talk about ${safe(plan.idea, "my professional idea")}.`,
      "",
      "First, I'll explain the problem.",
      `The problem is that ${safe(plan.problem, "there is a problem at work")}.`,
      "",
      "Next, let's look at my solution.",
      `My idea ${safe(plan.process, "offers a simple solution")}.`,
      "",
      "This slide shows the benefits.",
      `It can ${safe(plan.benefit1, "save time")} and ${safe(plan.benefit2, "make work easier")}.`,
      "",
      `Finally, this idea is for ${safe(plan.audience, "our team")}.`,
      "Thank you for listening.",
      "Do you have any questions?"
    ].join("\n");
  }

  function setupPlanner() {
    const form = document.getElementById("planner-form");
    if (!form) return;

    const fields = [
      "idea",
      "problem",
      "process",
      "benefit1",
      "benefit2",
      "audience"
    ];

    fields.forEach((name) => {
      const field = document.getElementById(name);
      field.value = state.plan[name] || "";

      field.addEventListener("input", () => {
        state.plan[name] = field.value;
        saveState();
        updateScriptPreview();
        validatePlanner(false);
      });
    });

    document.querySelectorAll("[data-sample]").forEach((button) => {
      button.addEventListener("click", () => {
        const sample = samples[button.dataset.sample];
        fields.forEach((name) => {
          state.plan[name] = sample[name];
          document.getElementById(name).value = sample[name];
        });
        saveState();
        updateScriptPreview();
        validatePlanner(false);
      });
    });

    function updateScriptPreview() {
      document.getElementById("script-preview").textContent =
        buildScript(state.plan);
    }

    function validatePlanner(showMessage) {
      const complete = fields.every(
        (name) => state.plan[name] && state.plan[name].trim()
      );

      const next = document.getElementById("next-page");
      next.classList.toggle("disabled", !complete);

      if (complete) {
        state.plan.completed = true;
        saveState();
      }

      if (showMessage && !complete) {
        document.getElementById("section-message").textContent =
          "Complete all six planning fields before recording.";
      } else if (complete) {
        document.getElementById("section-message").textContent = "";
      }

      return complete;
    }

    document.getElementById("check-plan").addEventListener("click", () => {
      if (!validatePlanner(true)) return;

      const summary = document.getElementById("score-summary");
      summary.textContent =
        "Your presentation plan is complete. Read the generated script aloud once before moving on.";
      summary.classList.add("show");
    });

    updateScriptPreview();
    validatePlanner(false);
  }

  function setupRecording() {
    const recordButton = document.getElementById("start-recording");
    if (!recordButton) return;

    document.getElementById("record-script").textContent =
      buildScript(state.plan);

    const stopButton = document.getElementById("stop-recording");
    const status = document.getElementById("record-status");
    const playback = document.getElementById("audio-playback");
    const timer = document.getElementById("timer");

    let recorder = null;
    let stream = null;
    let chunks = [];
    let recordingUrl = null;
    let timerInterval = null;
    let seconds = 0;

    function displayTimer() {
      const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
      const remainder = String(seconds % 60).padStart(2, "0");
      timer.textContent = `${minutes}:${remainder}`;
    }

    recordButton.addEventListener("click", async () => {
      if (!navigator.mediaDevices || !window.MediaRecorder) {
        status.textContent =
          "Recording is not supported here. Practise with your phone recorder and tick the checklist.";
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
          clearInterval(timerInterval);

          const blob = new Blob(chunks, { type: recorder.mimeType });
          if (recordingUrl) URL.revokeObjectURL(recordingUrl);
          recordingUrl = URL.createObjectURL(blob);
          playback.src = recordingUrl;
          playback.style.display = "block";

          stream.getTracks().forEach((track) => track.stop());

          state.record.recorded = true;
          state.record.checklist[0] = true;
          saveState();

          const firstCheck = document.querySelector(".self-check[data-index='0']");
          if (firstCheck) firstCheck.checked = true;

          status.textContent =
            seconds >= 45 && seconds <= 75
              ? "Recording ready — your length is close to the 45–60 second goal."
              : "Recording ready — listen and check the length, clarity and organization.";

          updateChecklistProgress();
        });

        seconds = 0;
        displayTimer();
        timerInterval = setInterval(() => {
          seconds += 1;
          displayTimer();
        }, 1000);

        recorder.start();
        recordButton.disabled = true;
        stopButton.disabled = false;
        status.textContent = "Recording…";
      } catch {
        status.textContent =
          "Microphone permission was not granted. You can use your phone recorder and complete the checklist manually.";
      }
    });

    stopButton.addEventListener("click", () => {
      if (recorder && recorder.state === "recording") {
        recorder.stop();
        recordButton.disabled = false;
        stopButton.disabled = true;
      }
    });

    const checks = [...document.querySelectorAll(".self-check")];

    checks.forEach((check, index) => {
      check.checked = Boolean(state.record.checklist[index]);

      check.addEventListener("change", () => {
        state.record.checklist[index] = check.checked;
        if (index === 0 && check.checked) state.record.recorded = true;
        saveState();
        updateChecklistProgress();
      });
    });

    function updateChecklistProgress() {
      const completed = checks.filter((check) => check.checked).length;
      document.getElementById("check-progress").textContent =
        `${completed}/7 points checked`;

      const finishButton = document.getElementById("finish-activity");
      finishButton.disabled = completed !== 7;
    }

    document.getElementById("finish-activity").addEventListener("click", () => {
      state.record.completed = true;
      saveState();

      const total =
        state.video.score +
        state.vocabulary.score +
        state.order.score +
        state.chunks.score +
        state.clearLanguage.score;

      document.getElementById("final-score").textContent = `${total}/31`;
      document.getElementById("video-score").textContent =
        `${state.video.score}/3`;
      document.getElementById("vocabulary-score").textContent =
        `${state.vocabulary.score}/8`;
      document.getElementById("order-score").textContent =
        `${state.order.score}/7`;
      document.getElementById("chunks-score").textContent =
        `${state.chunks.score}/7`;
      document.getElementById("language-score").textContent =
        `${state.clearLanguage.score}/6`;

      document.getElementById("completion-panel").classList.add("show");
      document.getElementById("completion-panel").scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    });

    if (state.record.completed) {
      document.getElementById("finish-activity").disabled = false;
    }

    updateChecklistProgress();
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
  setupQuiz();
  setupVocabulary();
  setupSequence();
  setupPlanner();
  setupRecording();
  setupRestart();
})();
