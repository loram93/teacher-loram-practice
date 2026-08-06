
(() => {
  "use strict";

  const STORAGE_KEY = "teacherLoramWillpowerWordFormationV1";

  const items = [
    {
      id: "answer1",
      answers: ["discipline"],
      display: "discipline",
      root: "DISCIPLINE",
      wordClass: "noun",
      note: "After “a lack of personal…”, the sentence needs an uncountable noun: personal discipline."
    },
    {
      id: "answer2",
      answers: ["unconscious"],
      display: "unconscious",
      root: "CONSCIOUS",
      wordClass: "adjective",
      note: "The adjective modifies “processes”. The negative prefix un- creates the required contrast with conscious decision-making."
    },
    {
      id: "answer3",
      answers: ["deliberation"],
      display: "deliberation",
      root: "DELIBERATE",
      wordClass: "noun",
      note: "The adjective “careful” is followed by a noun. Deliberation means careful consideration before acting."
    },
    {
      id: "answer4",
      answers: ["reinforced"],
      display: "reinforced",
      root: "REINFORCE",
      wordClass: "past participle",
      note: "The passive perfect structure “has been sufficiently…” requires the past participle: reinforced."
    },
    {
      id: "answer5",
      answers: ["uncontrollable"],
      display: "uncontrollable",
      root: "CONTROL",
      wordClass: "adjective",
      note: "After “entirely”, the sentence needs an adjective. Uncontrollable means impossible or very difficult to control."
    },
    {
      id: "answer6",
      answers: ["modification"],
      display: "modification",
      root: "MODIFY",
      wordClass: "noun",
      note: "The adjective “environmental” modifies a noun. Modification refers to the act or process of changing something."
    },
    {
      id: "answer7",
      answers: ["detrimental"],
      display: "detrimental",
      root: "DETRIMENT",
      wordClass: "adjective",
      note: "The adjective describes the competing response. Less detrimental means less harmful."
    },
    {
      id: "answer8",
      answers: ["anticipatorily", "anticipatively"],
      display: "anticipatorily",
      root: "ANTICIPATE",
      wordClass: "adverb",
      note: "The blank modifies “recognise”. Anticipatorily is the intended formal adverb; anticipatively is also accepted. In less formal prose, “in advance” is often clearer."
    },
    {
      id: "answer9",
      answers: ["compassion"],
      display: "compassion",
      root: "COMPASSION",
      wordClass: "noun",
      note: "The phrase is “a degree of compassion toward…”. The base word already has the required noun form."
    },
    {
      id: "answer10",
      answers: ["inadequacy"],
      display: "inadequacy",
      root: "ADEQUATE",
      wordClass: "noun",
      note: "After “evidence of personal…”, the sentence needs a noun. Inadequacy means the state of not being good or sufficient enough."
    }
  ];

  const inputs = items.map((item) => document.getElementById(item.id));
  const scoreNumber = document.getElementById("score-number");
  const summary = document.getElementById("summary");
  const message = document.getElementById("message");
  const family = document.getElementById("word-family");
  const challenge = document.getElementById("challenge-response");

  function normalize(value) {
    return value.trim().toLowerCase();
  }

  function saveProgress() {
    const state = {
      answers: Object.fromEntries(inputs.map((input) => [input.id, input.value])),
      challenge: challenge.value
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function restoreProgress() {
    try {
      const state = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!state) return;

      inputs.forEach((input) => {
        input.value = state.answers?.[input.id] || "";
      });
      challenge.value = state.challenge || "";
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  function showFeedback(item, isCorrect) {
    const card = document.querySelector(`[data-feedback="${item.id}"]`);
    card.classList.add("show");
    card.classList.toggle("correct", isCorrect);
    card.classList.toggle("incorrect", !isCorrect);

    card.querySelector(".status").textContent =
      isCorrect ? `Correct — ${item.wordClass}` : `Review — ${item.wordClass}`;
    card.querySelector(".answer").textContent = item.display;
    card.querySelector(".explanation").textContent = item.note;
  }

  function checkAnswers() {
    const unanswered = inputs.some((input) => !normalize(input.value));

    if (unanswered) {
      message.textContent = "Complete all ten gaps before checking.";
      return;
    }

    let score = 0;

    items.forEach((item) => {
      const input = document.getElementById(item.id);
      const value = normalize(input.value);
      const isCorrect = item.answers.includes(value);

      input.classList.remove("correct", "incorrect");
      input.classList.add(isCorrect ? "correct" : "incorrect");
      input.setAttribute("aria-invalid", String(!isCorrect));

      if (isCorrect) score += 1;
      showFeedback(item, isCorrect);
    });

    scoreNumber.textContent = `${score}/10`;
    summary.textContent =
      score === 10
        ? "Excellent. All ten forms are accurate. Review the transformations, then complete the C1+ extension."
        : `${score}/10 correct. Read each feedback card and edit the forms that need attention.`;

    summary.classList.add("show");
    family.classList.add("show");
    message.textContent = "";
    saveProgress();
  }

  function revealAnswers() {
    items.forEach((item) => {
      const input = document.getElementById(item.id);
      input.value = item.display;
      input.classList.remove("incorrect");
      input.classList.add("correct");
      showFeedback(item, true);
    });

    scoreNumber.textContent = "10/10";
    summary.textContent =
      "Answers revealed. Study the word class and transformation in each feedback card.";
    summary.classList.add("show");
    family.classList.add("show");
    message.textContent = "";
    saveProgress();
  }

  function resetActivity() {
    localStorage.removeItem(STORAGE_KEY);

    inputs.forEach((input) => {
      input.value = "";
      input.classList.remove("correct", "incorrect");
      input.removeAttribute("aria-invalid");
    });

    document.querySelectorAll(".feedback-card").forEach((card) => {
      card.classList.remove("show", "correct", "incorrect");
    });

    challenge.value = "";
    scoreNumber.textContent = "0/10";
    summary.classList.remove("show");
    family.classList.remove("show");
    message.textContent = "";
    inputs[0].focus();
  }

  inputs.forEach((input) => {
    input.addEventListener("input", () => {
      input.classList.remove("correct", "incorrect");
      saveProgress();
    });
  });

  challenge.addEventListener("input", saveProgress);
  document.getElementById("check-answers").addEventListener("click", checkAnswers);
  document.getElementById("reveal-answers").addEventListener("click", revealAnswers);
  document.getElementById("reset-activity").addEventListener("click", resetActivity);

  restoreProgress();
})();
