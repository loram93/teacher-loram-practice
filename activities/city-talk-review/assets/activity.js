
(() => {
  "use strict";

  const STORAGE_KEY = "teacherLoramCityTalkReviewV1";
  const pageOrder = ["intro", "grammar", "structure", "comparisons", "natural", "results"];
  const maximums = { grammar: 5, structure: 5, comparisons: 5, natural: 5 };

  const defaultState = {
    grammar: { completed: false, score: 0, answers: {} },
    structure: { completed: false, score: 0, answers: {} },
    comparisons: { completed: false, score: 0, answers: {} },
    natural: { completed: false, score: 0, answers: {} }
  };

  function freshState() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved) return freshState();

      return {
        grammar: { ...defaultState.grammar, ...(saved.grammar || {}) },
        structure: { ...defaultState.structure, ...(saved.structure || {}) },
        comparisons: { ...defaultState.comparisons, ...(saved.comparisons || {}) },
        natural: { ...defaultState.natural, ...(saved.natural || {}) }
      };
    } catch {
      return freshState();
    }
  }

  let state = loadState();
  const page = document.body.dataset.page || "intro";
  const pageIndex = Math.max(0, pageOrder.indexOf(page));

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    const status = document.getElementById("saved-status");
    if (status) status.textContent = "Progress saved";
  }

  function requirementsMet(pageName) {
    if (pageName === "intro" || pageName === "grammar") return true;
    if (pageName === "structure") return state.grammar.completed;
    if (pageName === "comparisons") {
      return state.grammar.completed && state.structure.completed;
    }
    if (pageName === "natural") {
      return (
        state.grammar.completed &&
        state.structure.completed &&
        state.comparisons.completed
      );
    }
    if (pageName === "results") {
      return Object.values(state).every((section) => section.completed);
    }
    return true;
  }

  function guardPage() {
    if (requirementsMet(page)) return;

    if (!state.grammar.completed) window.location.replace("grammar.html");
    else if (!state.structure.completed) window.location.replace("structure.html");
    else if (!state.comparisons.completed) window.location.replace("comparisons.html");
    else if (!state.natural.completed) window.location.replace("natural-english.html");
  }

  function updateProgress() {
    const counter = document.getElementById("step-counter");
    const bar = document.getElementById("progress-bar");

    if (counter) counter.textContent = `Step ${pageIndex + 1} of 6`;
    if (bar) bar.style.width = `${((pageIndex + 1) / 6) * 100}%`;
  }

  function restoreSection(sectionName) {
    const sectionState = state[sectionName];
    if (!sectionState || !sectionState.completed) return;

    document.querySelectorAll(".question").forEach((question) => {
      const name = question.dataset.name;
      const correct = question.dataset.answer;
      const selected = sectionState.answers[name];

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
      `${sectionState.score}/${maximums[sectionName]} correct — your answers are saved.`;
    summary.classList.add("show");

    document.getElementById("check-answers").disabled = true;
    document.getElementById("next-page").classList.remove("disabled");
  }

  function setupQuiz() {
    if (!maximums[page]) return;

    restoreSection(page);

    document.getElementById("check-answers").addEventListener("click", () => {
      if (state[page].completed) return;

      const questions = [...document.querySelectorAll(".question")];
      const message = document.getElementById("section-message");

      const incomplete = questions.some(
        (question) => !question.querySelector('input[type="radio"]:checked')
      );

      if (incomplete) {
        message.textContent = "Please answer all five questions before checking.";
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
      summary.textContent = `${score}/5 correct. Read the feedback under each item.`;
      summary.classList.add("show");

      document.getElementById("check-answers").disabled = true;
      document.getElementById("next-page").classList.remove("disabled");
    });
  }

  function setupResults() {
    if (page !== "results") return;

    const total = Object.values(state).reduce(
      (sum, section) => sum + section.score,
      0
    );

    const percentage = Math.round((total / 20) * 100);
    document.getElementById("total-score").textContent = `${total}/20`;

    for (const sectionName of Object.keys(maximums)) {
      document.getElementById(`${sectionName}-score`).textContent =
        `${state[sectionName].score}/5`;
    }

    const title = document.getElementById("result-title");
    const text = document.getElementById("result-text");

    if (percentage >= 90) {
      title.textContent = "Excellent control!";
      text.textContent =
        "Your sentences are accurate and your city comparisons are clear. The next goal is to use these patterns spontaneously in longer answers.";
    } else if (percentage >= 70) {
      title.textContent = "Strong progress!";
      text.textContent =
        "You communicate the ideas well. Review the category with the lowest score and repeat its model sentences aloud.";
    } else {
      title.textContent = "Good diagnostic work!";
      text.textContent =
        "The main ideas are there, but some sentence patterns still need automation. Review one category at a time and reuse the models in your own city recommendation.";
    }

    const priority = Object.entries(state)
      .sort((a, b) => a[1].score - b[1].score)[0][0];

    const labels = {
      grammar: "subject–verb agreement and there is / there are",
      structure: "infinitives and fixed prepositions",
      comparisons: "comparatives, superlatives and quantifiers",
      natural: "natural collocations and complete recommendations"
    };

    document.getElementById("priority-text").textContent =
      `Your first review priority is ${labels[priority]}.`;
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
  setupResults();
  setupRestart();
})();
