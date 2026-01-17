const STORAGE_KEY = "bloxStylesCompleted";

const styles = [
  {name:"Combat", sea:"first", info:"Style de base", npc:"Aucun", level:"1+", emoji:"👊"},
  {name:"Dark Step", sea:"first", info:"Achetable chez Zeff", npc:"Zeff", level:"10+", emoji:"🦶"},
  {name:"Electric", sea:"first", info:"Achetable chez Mad Scientist", npc:"Mad Scientist", level:"15+", emoji:"⚡"},
  {name:"Water Kung Fu", sea:"first", info:"Achetable chez Daigrock", npc:"Daigrock", level:"20+", emoji:"💧"},
  {name:"Dragon Breath", sea:"second", info:"Requis pour Dragon Talon", npc:"Sabi", level:"1500+", emoji:"🐉"},
  {name:"Death Step", sea:"second", info:"Dark Step à 400 mastery", npc:"Zeff", level:"1500+", emoji:"💀"},
  {name:"Sharkman Karate", sea:"second", info:"Water Kung Fu à 400 mastery", npc:"Daigrock", level:"1500+", emoji:"🦈"},
  {name:"Electric Claw", sea:"third", info:"Electric à 400 mastery – PvP META", npc:"Mad Scientist", level:"2550+", emoji:"⚡⚡⚡"},
  {name:"Dragon Talon", sea:"third", info:"Dragon Breath à 400 mastery", npc:"Uzoth", level:"2550+", emoji:"🐉🔥"},
  {name:"Sanguine Art", sea:"third", info:"Niveau MAX + Leviathan Heart", npc:"Shafi", level:"2550+", emoji:"🩸"},
  {name:"Godhuman", sea:"third", info:"Tous les styles avancés à 400 mastery", npc:"Ancient Monk", level:"2550+", emoji:"💪"}
];

let completedStyles = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const bgMusic = document.getElementById("bgMusic");
bgMusic.volume = 0.3;

const playMusicBtn = document.getElementById("playMusicBtn");
playMusicBtn.addEventListener("click", () => {
  bgMusic.play();
  playMusicBtn.style.display = "none";
});

function display(list){
  const container = document.getElementById("styles");
  container.innerHTML = "";
  list.forEach((s)=>{
    const card = document.createElement("div");
    card.className = `card ${s.sea}`;
    card.innerHTML = `
      <div class="emoji">${s.emoji}</div>
      <h3>${s.name}</h3>
      <p class="sea">${s.sea.toUpperCase()} SEA</p>
      <p>${s.info}</p>
      <p><strong>NPC :</strong> ${s.npc}</p>
      <p><strong>Niveau requis :</strong> ${s.level}</p>
    `;

    if(completedStyles.includes(s.name)){
      card.classList.add("completed");
    }

    card.addEventListener("click", ()=>{
      if(card.classList.contains("completed")){
        card.classList.remove("completed");
        completedStyles = completedStyles.filter(name => name !== s.name);
      } else {
        card.classList.add("completed");
        completedStyles.push(s.name);
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedStyles));
      updateProgress();
    });

    container.appendChild(card);
  });

  updateProgress();
}

function filterSea(sea){
  if(sea==="all") display(styles);
  else display(styles.filter(s=>s.sea===sea));
}

function updateProgress(){
  const total = styles.length;
  const percent = (completedStyles.length / total) * 100;
  document.getElementById("progress").style.width = percent + "%";
}

function resetAll(){
  completedStyles = [];
  localStorage.removeItem(STORAGE_KEY);
  display(styles);
}

display(styles);
