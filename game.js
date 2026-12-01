const state = {
  level: 8,
  energy: 85,
  authority: 12450,
  rubles: 15,
  sugar: 180,
  cigarettes: 240,
  fights: 0,
  crew: [
    { name: "Барыга", face: "🧔", boss: "Торговец" },
    { name: "Жека", face: "🧑", boss: "Зубило" },
    { name: "Серый", face: "👨", boss: "Шнырь" },
    { name: "Медик", face: "🥷", boss: "Док" },
    { name: "Тема", face: "👦", boss: "Мелкий" }
  ],
  quests: [
    { title: "Накопить сахар", text: "Принеси общаковый сахар", progress: 60, reward: 300 },
    { title: "Проверка камеры", text: "Пошурши по двору 3 раза", progress: 33, reward: 500 },
    { title: "Каменная коробка", text: "Заработай авторитет", progress: 72, reward: 800 }
  ]
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function renderResources() {
  $("#levelValue").textContent = state.level;
  $("#energyValue").textContent = state.energy;
  $("#authorityValue").textContent = state.authority.toLocaleString("ru-RU");
  $("#rublesValue").textContent = state.rubles;
  $("#sugarValue").textContent = state.sugar;
  $("#cigarettesValue").textContent = state.cigarettes;
}

function renderCrew() {
  $("#crewList").innerHTML = state.crew.map((person, i) =>
    `<button class="crew-card" data-crew="${i}">
      <span class="crew-avatar">${person.face}</span>
      <strong>+ Позвать</strong>
    </button>`
  ).join("");
  $$(".crew-card").forEach(card => card.addEventListener("click", () => {
    const person = state.crew[Number(card.dataset.crew)];
    if (state.energy < 3) return toast("Не хватает энергии");
    state.energy -= 3;
    state.authority += 25;
    renderResources();
    addChat(`${person.name}: Я на связи, пахан!`);
    toast(`${person.name} пришёл на связь`);
  }));
}

let toastTimer;
function toast(text) {
  const el = $("#toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
}

function addChat(text) {
  const log = $("#chatLog");
  const [name, ...rest] = text.split(":");
  const p = document.createElement("p");
  p.innerHTML = rest.length ? `<b>${name}:</b> ${rest.join(":")}` : text;
  log.append(p);
  log.scrollTop = log.scrollHeight;
  $("#chatUsers").textContent = text;
}

function closeModal() {
  $("#modalBackdrop").classList.remove("open");
}

const panels = {
  profile: ["Профиль Аутсайдеров", `
    <div class="panel-grid">
      <div class="panel-card"><strong>УРОВЕНЬ ${state.level}</strong><span>Зона авторитета</span><div class="progress"><i style="width:68%"></i></div></div>
      <div class="panel-card"><strong>КОМАНДА</strong><span>${state.crew.length} кореша в хате</span></div>
    </div>`],
  energy: ["Энергия", `
    <div class="panel-card"><strong>${state.energy} / 100</strong><span>Энергия восстанавливается с каждым похождении</span><div class="progress"><i style="width:${state.energy}%"></i></div><button data-action="rest">Отдохнуть</button></div>`],
  authority: ["Авторитет", `
    <div class="panel-card"><strong>${state.authority.toLocaleString("ru-RU")}</strong><span>Качай права и становись паханом</span></div>`],
  yard: ["Двор", `
    <div class="panel-grid">
      <div class="panel-card"><strong>ПРОГУЛКА</strong><span>Ищешь трофеи и сахар</span><button data-action="walk">Пойти</button></div>
      <div class="panel-card"><strong>РАЗБОРКА</strong><span>Шанс заработать авторитет</span><button data-action="fight">Вступить</button></div>
    </div>`],
  camera: ["Камера", `
    <div class="panel-grid">
      <div class="panel-card"><strong>ОБЩАК</strong><span>Сахар: ${state.sugar}</span><button data-action="donate">Внести сахар</button></div>
      <div class="panel-card"><strong>КОМНАТА</strong><span>В твоей хате тихо</span><button data-action="rest">Отдохнуть</button></div>
    </div>`],
  quests: ["Задания", state.quests.map(q =>
    `<div class="panel-card" style="margin-bottom:8px">
      <strong>${q.title}</strong><span>${q.text}</span>
      <div class="progress"><i style="width:${q.progress}%"></i></div>
      <button data-action="quest" data-reward="${q.reward}">Награда ${q.reward} ☆</button>
    </div>`).join("")],
  fight: ["Бойцовка", `
    <div class="panel-grid">
      <div class="panel-card"><strong>БОЙСЫ НА ДВОРЕ</strong><span>Стань главнее в зоне</span><button data-action="fight">Нахать</button></div>
      <div class="panel-card"><strong>ТУРНИР</strong><span>Сильнейшие кореша камеры</span><button data-action="tournament">Участвовать</button></div>
    </div>`],
  bosses: ["Боссы зоны", `
    <div class="panel-grid">
      <div class="panel-card"><strong>ВОЛКОДАВ</strong><span>Сила: 950</span><button data-action="challenge">Вызвать</button></div>
      <div class="panel-card"><strong>ПАХАН-СТАРОЖИЛ</strong><span>Сила: 1800</span><button data-action="challenge">Вызвать</button></div>
    </div>`],
  crew: ["Твои кореша", `
    <div class="panel-grid">${state.crew.map(p => `<div class="panel-card"><strong>${p.face} ${p.name}</strong><span>${p.boss}</span><button data-action="call" data-name="${p.name}">Позвать</button></div>`).join("")}</div>`],
  tattoos: ["Татуировки", `
    <div class="panel-grid">
      <div class="panel-card"><strong>КОШКА</strong><span>+50 к авторитету</span><button data-action="tattoo" data-cost="100">Нанести · 100</button></div>
      <div class="panel-card"><strong>ВОЛК</strong><span>+120 к авторитету</span><button data-action="tattoo" data-cost="250">Нанести · 250</button></div>
    </div>`],
  shop: ["Магазон", `
    <div class="panel-grid">
      <div class="panel-card"><strong>Сигареты</strong><span>240 в запасе</span><button data-action="buy" data-item="Сигареты" data-cost="5">Купить · 5 ₽</button></div>
      <div class="panel-card"><strong>Сахар</strong><span>Страница общака</span><button data-action="buy" data-item="Сахар" data-cost="3">Купить · 3 ₽</button></div>
      <div class="panel-card"><strong>Энергия</strong><span>Бодяга для двора</span><button data-action="buy" data-item="Энергию" data-cost="8">Купить · 8 ₽</button></div>
      <div class="panel-card"><strong>Тревожный хлеб</strong><span>Небольшой бонус</span><button data-action="buy" data-item="Хлеб" data-cost="2">Купить · 2 ₽</button></div>
    </div>`],
  gifts: ["Подарки", `
    <div class="panel-grid">
      <div class="panel-card"><strong>Сахар Жеке</strong><span>Есть в общаке: ${state.sugar}</span><button data-action="gift" data-item="Сахар">Отдать 20</button></div>
      <div class="panel-card"><strong>Сигарета Серому</strong><span>Есть в кармане: ${state.cigarettes}</span><button data-action="gift" data-item="Сигареты">Отдать 5</button></div>
    </div>`]
};

function openPanel(name) {
  const panel = panels[name] || panels.profile;
  $("#modalTitle").textContent = panel[0];
  $("#modalContent").innerHTML = panel[1];
  $("#modalBackdrop").classList.add("open");
  wirePanelActions();
}

function wirePanelActions() {
  $$("[data-action]").forEach(btn => btn.addEventListener("click", () => {
    const action = btn.dataset.action;
    if (action === "rest") {
      state.energy = Math.min(100, state.energy + 20);
      toast("Отдых закончился: энергия восстановлена");
    }
    if (action === "walk") {
      if (state.energy < 5) return toast("Не хватает энергии");
      state.energy -= 5;
      state.sugar += 12;
      state.authority += 40;
      toast("По двору нашли 12 сахара");
    }
    if (action === "fight" || action === "tournament") {
      fight(action === "tournament");
    }
    if (action === "donate") {
      if (state.sugar < 20) return toast("Мало сахара");
      state.sugar -= 20;
      state.authority += 100;
      toast("20 сахара внесено в общак");
    }
    if (action === "challenge") {
      if (state.authority < 500) return toast("Слишком мало авторитета");
      state.authority += 150;
      toast("Босс уважил тебя");
    }
    if (action === "call") {
      state.energy = Math.max(0, state.energy - 3);
      toast(`${btn.dataset.name} пришёл на связь`);
      addChat(`${btn.dataset.name}: Я на месте`);
    }
    if (action === "tattoo") {
      const cost = Number(btn.dataset.cost);
      if (state.rubles < cost / 25) return toast("Не хватает рублей");
      state.rubles -= Math.ceil(cost / 25);
      state.authority += cost / 2;
      toast("Татуировка сделана");
    }
    if (action === "buy") {
      const cost = Number(btn.dataset.cost);
      if (state.rubles < cost) return toast("Не хватает рублей");
      state.rubles -= cost;
      if (btn.dataset.item === "Сигареты") state.cigarettes += 20;
      if (btn.dataset.item === "Сахар") state.sugar += 30;
      if (btn.dataset.item === "Энергию") state.energy = Math.min(100, state.energy + 35);
      toast(`${btn.dataset.item} куплены`);
    }
    if (action === "gift") {
      if (btn.dataset.item === "Сахар" && state.sugar >= 20) { state.sugar -= 20; state.authority += 30; toast("Жека доволен"); }
      else if (btn.dataset.item === "Сигареты" && state.cigarettes >= 5) { state.cigarettes -= 5; state.authority += 20; toast("Серый доволен"); }
      else toast("Недостаточно подарка");
    }
    if (action === "quest") {
      state.authority += Number(btn.dataset.reward);
      btn.disabled = true;
      btn.textContent = "Выполнено";
      toast("Задание выполнено");
    }
    renderResources();
  }));
}

function fight(tournament = false) {
  if (state.energy < 8) return toast("Мало энергии для боя");
  state.energy -= tournament ? 12 : 8;
  state.fights++;
  const win = Math.random() > .32;
  if (win) {
    state.authority += tournament ? 220 : 90;
    state.rubles += tournament ? 3 : 1;
    state.sugar += 5;
    toast(tournament ? "Турнир выигран! +220 авторитета" : "Разборка выиграна!");
  } else {
    toast("Попал в нокдаун — авторитет под угрозой");
  }
  renderResources();
}

$$("[data-panel]").forEach(btn => btn.addEventListener("click", () => openPanel(btn.dataset.panel)));

$("#runBtn").addEventListener("click", () => {
  if (state.energy < 5) return toast("Энергия кончилась");
  state.energy -= 5;
  state.sugar += 8;
  state.authority += 35;
  addChat("Жека: Кто пошуршал, тот молодец!");
  toast("Пошуршали: +8 сахара");
  renderResources();
});
$("#messageBtn").addEventListener("click", () => {
  if (state.energy < 3) return toast("Не хватает энергии");
  state.energy -= 3;
  state.authority += 25;
  addChat("Серый: Я на связи");
  toast("Кореш вызван");
  renderResources();
});
$("#fightBtn").addEventListener("click", () => fight(false));
$("#rightsBtn").addEventListener("click", () => {
  if (state.energy < 10) return toast("Для качки нужен запас энергии");
  state.energy -= 10;
  state.authority += 120;
  toast("+120 авторитета");
  renderResources();
});

$("#chatToggle").addEventListener("click", () => $("#chatStrip").classList.toggle("open"));
$("#modalClose").addEventListener("click", closeModal);
$("#modalBackdrop").addEventListener("click", (event) => {
  if (event.target === $("#modalBackdrop")) closeModal();
});

renderResources();
renderCrew();
