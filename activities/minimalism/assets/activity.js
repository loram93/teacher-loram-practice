
(() => {
  "use strict";

  const STORAGE_KEY = "teacherLoramMinimalismV1";
  const VIDEO_ID = "6XqhR8cY4Bw";
  const TOTAL_SCORE = 17;

  const defaultState = {
    gist: { completed: false, score: 0, answers: {} },
    details: { completed: false, score: 0, answers: {} },
    vocabulary: { completed: false, score: 0, answers: {} },
    shadowing: { completed: false, lines: [false, false, false, false, false] }
  };

  function cloneDefaultState() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved) return cloneDefaultState();
      return {
        ...cloneDefaultState(),
        ...saved,
        gist: { ...defaultState.gist, ...(saved.gist || {}) },
        details: { ...defaultState.details, ...(saved.details || {}) },
        vocabulary: { ...defaultState.vocabulary, ...(saved.vocabulary || {}) },
        shadowing: { ...defaultState.shadowing, ...(saved.shadowing || {}) }
      };
    } catch {
      return cloneDefaultState();
    }
  }

  let state = loadState();

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    const savedStatus = document.getElementById("saved-status");
    if (savedStatus) savedStatus.textContent = "Progress saved";
  }

  const page = document.body.dataset.page || "intro";
  const pageOrder = ["intro", "gist", "details", "vocabulary", "shadowing", "results"];
  const pageIndex = Math.max(0, pageOrder.indexOf(page));

  function requiredPage() {
    if (!state.gist.completed) return "gist";
    if (!state.details.completed) return "details";
    if (!state.vocabulary.completed) return "vocabulary";
    if (!state.shadowing.completed) return "shadowing";
    return "results";
  }

  function guardPage() {
    if (page === "intro" || page === "gist") return;

    const requirements = {
      details: state.gist.completed,
      vocabulary: state.gist.completed && state.details.completed,
      shadowing:
        state.gist.completed &&
        state.details.completed &&
        state.vocabulary.completed,
      results:
        state.gist.completed &&
        state.details.completed &&
        state.vocabulary.completed &&
        state.shadowing.completed
    };

    if (requirements[page] === false) {
      const destination = requiredPage();
      window.location.replace(`${destination}.html`);
    }
  }

  function updateCourseBar() {
    const counter = document.getElementById("step-counter");
    const progress = document.getElementById("course-progress");

    if (counter) counter.textContent = `Step ${pageIndex + 1} of 6`;
    if (progress) progress.style.width = `${((pageIndex + 1) / 6) * 100}%`;
  }

  function restoreQuiz(sectionName) {
    const sectionState = state[sectionName];
    if (!sectionState || !sectionState.completed) return;

    const questions = [...document.querySelectorAll(".question")];

    questions.forEach((question) => {
      const name = question.dataset.name;
      const answer = question.dataset.answer;
      const selectedValue = sectionState.answers[name];
      const options = [...question.querySelectorAll(".option")];

      options.forEach((option) => {
        const input = option.querySelector("input");
        if (input.value === selectedValue) input.checked = true;
        input.disabled = true;

        if (input.value === answer) option.classList.add("correct");
        if (input.value === selectedValue && selectedValue !== answer) {
          option.classList.add("incorrect");
        }
      });

      const explanation = question.querySelector(".explanation");
      explanation.textContent = question.dataset.explanation;
      explanation.classList.add("show");
    });

    const summary = document.getElementById("score-summary");
    if (summary) {
      summary.textContent =
        `${sectionState.score}/${questions.length} correct — your answers are saved.`;
      summary.classList.add("show");
    }

    const checkButton = document.getElementById("check-answers");
    const nextButton = document.getElementById("next-page");
    if (checkButton) checkButton.disabled = true;
    if (nextButton) nextButton.classList.remove("disabled");
  }

  function setupQuiz(sectionName) {
    const checkButton = document.getElementById("check-answers");
    if (!checkButton) return;

    restoreQuiz(sectionName);

    checkButton.addEventListener("click", () => {
      if (state[sectionName].completed) return;

      const questions = [...document.querySelectorAll(".question")];
      const message = document.getElementById("section-message");

      const unanswered = questions.some(
        (question) => !question.querySelector('input[type="radio"]:checked')
      );

      if (unanswered) {
        message.textContent = "Please answer every question before checking.";
        return;
      }

      let score = 0;
      const answers = {};

      questions.forEach((question) => {
        const name = question.dataset.name;
        const answer = question.dataset.answer;
        const selected = question.querySelector('input[type="radio"]:checked');
        answers[name] = selected.value;

        [...question.querySelectorAll(".option")].forEach((option) => {
          const input = option.querySelector("input");
          input.disabled = true;

          if (input.value === answer) option.classList.add("correct");
          if (input.checked && input.value !== answer) {
            option.classList.add("incorrect");
          }
        });

        if (selected.value === answer) score += 1;

        const explanation = question.querySelector(".explanation");
        explanation.textContent = question.dataset.explanation;
        explanation.classList.add("show");
      });

      state[sectionName] = { completed: true, score, answers };
      saveState();

      message.textContent = "";
      const summary = document.getElementById("score-summary");
      summary.textContent = `${score}/${questions.length} correct.`;
      summary.classList.add("show");

      checkButton.disabled = true;
      document.getElementById("next-page").classList.remove("disabled");
    });
  }

  const vocabularyDefinitions = [
    ["", "Choose a definition"],
    ["necessary", "the most necessary or fundamental things"],
    ["continues", "something that continues and develops over time"],
    ["crowded", "filled with too many objects or possessions"],
    ["reduce", "reduce the amount, size or number of possessions"],
    ["benefit", "make something more useful, meaningful or beneficial"],
    ["spendLess", "reduce the amount that you spend or use"],
    ["availableMoney", "money available after essential costs and obligations"],
    ["restart", "an opportunity to begin again in a different way"]
  ];

  function setupVocabulary() {
    const rows = [...document.querySelectorAll(".vocab-row")];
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
      restoreVocabulary(rows);
    }

    const checkButton = document.getElementById("check-vocabulary");
    checkButton.addEventListener("click", () => {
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
        const select = row.querySelector("select");
        const name = row.dataset.name;
        const answer = row.dataset.answer;
        answers[name] = select.value;
        select.disabled = true;

        if (select.value === answer) {
          row.classList.add("correct");
          score += 1;
        } else {
          row.classList.add("incorrect");
          addVocabularyAnswerNote(row);
        }
      });

      state.vocabulary = { completed: true, score, answers };
      saveState();

      message.textContent = "";
      const summary = document.getElementById("score-summary");
      summary.textContent = `${score}/${rows.length} correct.`;
      summary.classList.add("show");

      checkButton.disabled = true;
      document.getElementById("next-page").classList.remove("disabled");
    });
  }

  function addVocabularyAnswerNote(row) {
    if (row.querySelector(".answer-note")) return;
    const correctValue = row.dataset.answer;
    const label = vocabularyDefinitions.find(([value]) => value === correctValue)[1];
    const note = document.createElement("div");
    note.className = "answer-note";
    note.textContent = `Correct meaning: ${label}`;
    row.appendChild(note);
  }

  function restoreVocabulary(rows) {
    rows.forEach((row) => {
      const select = row.querySelector("select");
      const savedValue = state.vocabulary.answers[row.dataset.name] || "";
      select.value = savedValue;
      select.disabled = true;

      if (savedValue === row.dataset.answer) {
        row.classList.add("correct");
      } else {
        row.classList.add("incorrect");
        addVocabularyAnswerNote(row);
      }
    });

    const summary = document.getElementById("score-summary");
    summary.textContent =
      `${state.vocabulary.score}/${rows.length} correct — your answers are saved.`;
    summary.classList.add("show");

    document.getElementById("check-vocabulary").disabled = true;
    document.getElementById("next-page").classList.remove("disabled");
  }

  let player = null;
  let playerReady = false;
  let clipTimer = null;

  function setupShadowingPlayer() {
    if (!document.getElementById("video-player")) return;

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
          // Playback rate availability is controlled by YouTube.
        }

        player.seekTo(start, true);
        player.playVideo();

        clipTimer = setTimeout(() => {
          if (player && typeof player.pauseVideo === "function") player.pauseVideo();
        }, ((end - start) / speed) * 1000);
      });
    });
  }

  function setupShadowingChecks() {
    const checks = [...document.querySelectorAll(".shadow-done")];
    if (!checks.length) return;

    checks.forEach((check, index) => {
      check.checked = Boolean(state.shadowing.lines[index]);
      check.addEventListener("change", () => {
        state.shadowing.lines[index] = check.checked;
        saveState();
        updateShadowingProgress(checks);
      });
    });

    updateShadowingProgress(checks);

    const completeButton = document.getElementById("complete-shadowing");
    completeButton.addEventListener("click", () => {
      const message = document.getElementById("section-message");
      const allComplete = checks.every((check) => check.checked);

      if (!allComplete) {
        message.textContent =
          "Practise each line and tick all five boxes before continuing.";
        return;
      }

      state.shadowing.completed = true;
      saveState();
      message.textContent = "";
      completeButton.disabled = true;
      document.getElementById("next-page").classList.remove("disabled");

      const summary = document.getElementById("score-summary");
      summary.textContent = "Shadowing section complete.";
      summary.classList.add("show");
    });

    if (state.shadowing.completed) {
      completeButton.disabled = true;
      document.getElementById("next-page").classList.remove("disabled");
      const summary = document.getElementById("score-summary");
      summary.textContent = "Shadowing section complete — your progress is saved.";
      summary.classList.add("show");
    }
  }

  function updateShadowingProgress(checks) {
    const completed = checks.filter((check) => check.checked).length;
    const output = document.getElementById("shadow-progress");
    if (output) output.textContent = `${completed}/${checks.length} lines practised`;
  }

  function setupRecorder() {
    const startButton = document.getElementById("start-recording");
    if (!startButton) return;

    const stopButton = document.getElementById("stop-recording");
    const status = document.getElementById("record-status");
    const playback = document.getElementById("recording-playback");

    let mediaRecorder = null;
    let chunks = [];
    let stream = null;
    let recordingUrl = null;

    startButton.addEventListener("click", async () => {
      if (!navigator.mediaDevices || !window.MediaRecorder) {
        status.textContent = "Recording is not supported in this browser.";
        return;
      }

      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        chunks = [];
        mediaRecorder = new MediaRecorder(stream);

        mediaRecorder.addEventListener("dataavailable", (event) => {
          if (event.data.size > 0) chunks.push(event.data);
        });

        mediaRecorder.addEventListener("stop", () => {
          const blob = new Blob(chunks, { type: mediaRecorder.mimeType });
          if (recordingUrl) URL.revokeObjectURL(recordingUrl);
          recordingUrl = URL.createObjectURL(blob);
          playback.src = recordingUrl;
          playback.style.display = "block";
          stream.getTracks().forEach((track) => track.stop());
          status.textContent = "Recording ready — listen and compare.";
        });

        mediaRecorder.start();
        startButton.disabled = true;
        stopButton.disabled = false;
        status.textContent = "Recording…";
      } catch {
        status.textContent =
          "Microphone permission was not granted. You can still shadow without recording.";
      }
    });

    stopButton.addEventListener("click", () => {
      if (mediaRecorder && mediaRecorder.state === "recording") {
        mediaRecorder.stop();
        startButton.disabled = false;
        stopButton.disabled = true;
      }
    });
  }

  function setupResults() {
    if (page !== "results") return;

    const total =
      state.gist.score + state.details.score + state.vocabulary.score;
    const percentage = Math.round((total / TOTAL_SCORE) * 100);

    document.getElementById("result-score").textContent = `${total}/${TOTAL_SCORE}`;
    document.getElementById("gist-score").textContent = `${state.gist.score}/3`;
    document.getElementById("details-score").textContent = `${state.details.score}/6`;
    document.getElementById("vocabulary-score").textContent =
      `${state.vocabulary.score}/8`;

    const title = document.getElementById("result-title");
    const message = document.getElementById("result-message");

    if (percentage >= 88) {
      title.textContent = "Excellent listening!";
      message.textContent =
        "You understood the central message, followed the supporting details and handled the key vocabulary very accurately.";
    } else if (percentage >= 70) {
      title.textContent = "Strong work!";
      message.textContent =
        "You understood the video well. Review the questions you missed, then replay the shadowing clips at normal speed.";
    } else {
      title.textContent = "Keep listening strategically!";
      message.textContent =
        "Rewatch the video in short sections. First identify each section’s purpose, then listen for the examples and key expressions.";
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
  updateCourseBar();
  setupQuiz(page);
  setupVocabulary();
  setupShadowingPlayer();
  setupShadowingChecks();
  setupRecorder();
  setupResults();
  setupRestart();
})();
