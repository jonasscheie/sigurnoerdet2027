const songs = [];
const collection = [];

const songForm = document.querySelector("#song-form");
const songList = document.querySelector("#song-list");
const packResult = document.querySelector("#pack-result");
const collectionElement = document.querySelector("#collection");
const collectionCount = document.querySelector("#collection-count");

function launchWelcomeFireworks() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (sessionStorage.getItem("clubhouse-welcomed")) return;
  sessionStorage.setItem("clubhouse-welcomed", "true");

  const overlay = document.querySelector("#fireworks");
  const colors = ["#ff477e", "#ffd747", "#63d3e8", "#a98aff", "#c9ef70"];
  const positions = [[17, 26], [43, 18], [73, 28], [30, 66], [82, 69]];

  positions.forEach(([x, y], burstIndex) => {
    const burst = document.createElement("div");
    burst.className = "firework-burst";
    burst.style.left = `${x}%`;
    burst.style.top = `${y}%`;
    burst.style.setProperty("--burst-delay", `${burstIndex * 500}ms`);

    for (let particleIndex = 0; particleIndex < 18; particleIndex += 1) {
      const particle = document.createElement("span");
      const angle = (360 / 18) * particleIndex + Math.random() * 8;
      const distance = 80 + Math.random() * 75;
      particle.className = "firework-particle";
      particle.style.setProperty("--angle", `${angle}deg`);
      particle.style.setProperty("--distance", `${distance}px`);
      particle.style.setProperty("--spark-color", colors[(burstIndex + particleIndex) % colors.length]);
      burst.append(particle);
    }

    overlay.append(burst);
  });

  window.setTimeout(() => overlay.remove(), 3300);
}

songForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(songForm);
  const song = {
    title: formData.get("title").trim(),
    lyrics: formData.get("lyrics").trim(),
  };
  if (!song.title || !song.lyrics) return;

  songs.unshift(song);
  renderSongs();
  songForm.reset();
  songForm.querySelector("input").focus();
});

function renderSongs() {
  songList.replaceChildren();
  if (songs.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.innerHTML = 'Your first song goes here. The mic is yours. <span aria-hidden="true">♪</span>';
    songList.append(empty);
    return;
  }

  songs.forEach(({ title, lyrics }) => {
    const entry = document.createElement("article");
    const heading = document.createElement("h3");
    const words = document.createElement("p");
    entry.className = "song-entry";
    heading.textContent = title;
    words.textContent = lyrics;
    entry.append(heading, words);
    songList.append(entry);
  });
}

const cards = [
  { name: "Pocket-Sized Sunshine", rarity: "common", line: "A tiny boost of good vibes for your day." },
  { name: "The Snack Captain", rarity: "common", line: "Always prepared. Probably has snacks." },
  { name: "Certified Yap Star", rarity: "common", line: "Has a story for every possible occasion." },
  { name: "Lucky Socks", rarity: "uncommon", line: "For when the universe needs a gentle nudge." },
  { name: "Friendship Bracelet", rarity: "uncommon", line: "A little reminder that your people are right here." },
  { name: "Golden Hour", rarity: "rare", line: "Somehow makes every hangout feel like a movie." },
  { name: "The Group Chat Legend", rarity: "rare", line: "One message away from making everybody laugh." },
  { name: "The Legendary Couch", rarity: "legendary", line: "The best plans always end up right here." },
];

document.querySelector("#open-pack").addEventListener("click", () => {
  const card = cards[Math.floor(Math.random() * cards.length)];
  collection.unshift(card);
  renderCollection();
  packResult.textContent = `You pulled ${card.name}! ${card.line}`;
});

function renderCollection() {
  collectionElement.replaceChildren();
  collectionCount.textContent = `(${collection.length})`;
  collection.forEach((card) => {
    const item = document.createElement("article");
    const rarity = document.createElement("span");
    const name = document.createElement("strong");
    item.className = `collectible ${card.rarity}`;
    rarity.textContent = card.rarity;
    name.textContent = card.name;
    item.append(rarity, name);
    collectionElement.append(item);
  });
}

const friends = {
  "Olve": "The calm in the chaos. You keep the crew grounded and always know how to make a plan work.",
  "Amøn": "The spontaneous spark. You turn an ordinary hangout into a story everybody retells.",
  "Dr. 180 Camel Mør": "The plot twist specialist. Nobody knows what you'll do next, and that's the fun part.",
  "Simi": "The unofficial group therapist. You notice when someone's quiet and always show up.",
  "Høyvind": "The big-idea person. You bring the bold plans and somehow get everyone on board.",
  "Brennlinbrødra": "The comedy duo energy. You keep the jokes rolling and the group chat alive.",
  "Pokemagnus": "The passionate collector. You have a favorite for everything and love sharing your latest obsession.",
  "Tassen": "The loyal sidekick (in the best way). You're up for anything when your favorite people are there.",
};

const questions = [
  {
    prompt: "The group chat says “what are we doing tonight?” You...",
    answers: [
      { label: "Make a plan before the chat goes quiet.", person: "Olve" },
      { label: "Suggest something nobody's tried before.", person: "Amøn" },
      { label: "Reply with a meme and see what happens.", person: "Brennlinbrødra" },
    ],
  },
  {
    prompt: "At a party, where would we find you?",
    answers: [
      { label: "Making sure everyone's having a good time.", person: "Simi" },
      { label: "Telling a story that gets bigger every minute.", person: "Dr. 180 Camel Mør" },
      { label: "Showing someone your newest favorite thing.", person: "Pokemagnus" },
    ],
  },
  {
    prompt: "Your friend says “I have a wild idea.” You say...",
    answers: [
      { label: "“I'm in. Let's make it happen.”", person: "Høyvind" },
      { label: "“Sure, as long as we're going together.”", person: "Tassen" },
      { label: "“Wait, first let me make sure we have snacks.”", person: "Olve" },
    ],
  },
  {
    prompt: "Pick your essential group-hangout skill:",
    answers: [
      { label: "Keeping the laughs coming.", person: "Brennlinbrødra" },
      { label: "Making sure nobody gets left out.", person: "Simi" },
      { label: "Turning a small plan into an adventure.", person: "Amøn" },
    ],
  },
];

let questionIndex = 0;
const scores = {};
const quizForm = document.querySelector("#quiz-form");
const quizResult = document.querySelector("#quiz-result");
const questionText = document.querySelector("#question-text");
const answerOptions = document.querySelector("#answer-options");
const questionCount = document.querySelector("#question-count");
const progressBar = document.querySelector("#progress-bar");
const quizNext = document.querySelector("#quiz-next");

function renderQuestion() {
  const question = questions[questionIndex];
  questionCount.textContent = `Question ${questionIndex + 1} of ${questions.length}`;
  progressBar.style.width = `${((questionIndex + 1) / questions.length) * 100}%`;
  questionText.textContent = question.prompt;
  answerOptions.replaceChildren();

  question.answers.forEach((answer, answerIndex) => {
    const wrapper = document.createElement("div");
    const input = document.createElement("input");
    const label = document.createElement("label");
    const inputId = `answer-${questionIndex}-${answerIndex}`;
    wrapper.className = "answer-option";
    input.type = "radio";
    input.name = "answer";
    input.id = inputId;
    input.value = answer.person;
    input.required = true;
    label.htmlFor = inputId;
    label.textContent = answer.label;
    wrapper.append(input, label);
    answerOptions.append(wrapper);
  });

  quizNext.innerHTML = questionIndex === questions.length - 1
    ? 'Show my result <span aria-hidden="true">✦</span>'
    : 'Next question <span aria-hidden="true">→</span>';
}

quizForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const selected = quizForm.querySelector('input[name="answer"]:checked');
  if (!selected) return;
  scores[selected.value] = (scores[selected.value] || 0) + 1;

  if (questionIndex < questions.length - 1) {
    questionIndex += 1;
    renderQuestion();
    return;
  }

  const highestScore = Math.max(...Object.values(scores));
  const winners = Object.keys(scores).filter((person) => scores[person] === highestScore);
  const winner = winners[Math.floor(Math.random() * winners.length)];
  document.querySelector("#result-name").textContent = winner;
  document.querySelector("#result-description").textContent = friends[winner];
  quizForm.hidden = true;
  quizResult.hidden = false;
});

document.querySelector("#quiz-restart").addEventListener("click", () => {
  questionIndex = 0;
  Object.keys(scores).forEach((person) => delete scores[person]);
  quizForm.reset();
  quizForm.hidden = false;
  quizResult.hidden = true;
  renderQuestion();
});

renderQuestion();
launchWelcomeFireworks();
