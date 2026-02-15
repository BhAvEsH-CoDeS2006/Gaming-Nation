const games = {
  gta5:{name:"GTA 5",img:"assets/images/games/gta5.jpg",link:"https://store.steampowered.com/app/271590/Grand_Theft_Auto_V/",req:"i5 | 8GB | GTX 660 | 110GB",rating:"4.8",genre:"Open World"},
  valorant:{name:"Valorant",img:"assets/images/games/valorant.jpg",link:"https://playvalorant.com/",req:"i3 | 4GB | Intel HD | 20GB",rating:"4.6",genre:"Tactical FPS"},
  pubg:{name:"PUBG",img:"assets/images/games/pubg.jpg",link:"https://store.steampowered.com/app/578080/PUBG_BATTLEGROUNDS/",req:"i5 | 8GB | GTX 960 | 40GB",rating:"4.3",genre:"Battle Royale"},
  forza4:{name:"Forza Horizon 4",img:"assets/images/games/forza4.jpg",link:"https://store.steampowered.com/app/1293830/",req:"i5 | 8GB | GTX 970 | 80GB",rating:"4.7",genre:"Racing"},
  minecraft:{name:"Minecraft",img:"assets/images/games/minecraft.jpg",link:"https://www.minecraft.net/",req:"i3 | 4GB | Intel HD | 2GB",rating:"4.9",genre:"Sandbox"},
  warzone:{name:"COD Warzone",img:"assets/images/games/warzone.jpg",link:"https://www.callofduty.com/warzone",req:"i5 | 12GB | GTX 970 | 125GB",rating:"4.4",genre:"Battle Royale"},
  apex:{name:"Apex Legends",img:"assets/images/games/apex.jpg",link:"https://store.steampowered.com/app/1172470/",req:"i5 | 8GB | GTX 970 | 75GB",rating:"4.5",genre:"Hero Shooter"},
  cyberpunk:{name:"Cyberpunk 2077",img:"assets/images/games/cyberpunk.jpg",link:"https://store.steampowered.com/app/1091500/",req:"i7 | 16GB | RTX 2060 | 70GB",rating:"4.2",genre:"RPG"},
  rdr2:{name:"RDR 2",img:"assets/images/games/rdr2.jpg",link:"https://store.steampowered.com/app/1174180/",req:"i7 | 12GB | GTX 1060 | 150GB",rating:"4.9",genre:"Adventure"},
  nfs:{name:"NFS Heat",img:"assets/images/games/nfs.jpg",link:"https://store.steampowered.com/app/1222680/",req:"i5 | 8GB | GTX 970 | 50GB",rating:"4.1",genre:"Racing"},
  witcher:{name:"Witcher 3",img:"assets/images/games/witcher.jpg",link:"https://store.steampowered.com/app/292030/",req:"i5 | 8GB | GTX 770 | 50GB",rating:"4.9",genre:"RPG"},
  csgo:{name:"CSGO",img:"assets/images/games/csgo.jpg",link:"https://store.steampowered.com/app/730/",req:"i3 | 4GB | Intel HD | 15GB",rating:"4.6",genre:"FPS"},
  amongus:{name:"Among Us",img:"assets/images/games/amongus.jpg",link:"https://store.steampowered.com/app/945360/",req:"Any | 2GB | Any | 1GB",rating:"4.0",genre:"Party"},
  eldenring:{name:"Elden Ring",img:"assets/images/games/eldenring.jpg",link:"https://en.bandainamcoent.eu/elden-ring/elden-ring",req:"i5 | 8GB | GTX 970 | 60GB",rating:"4.8",genre:"Action RPG"},
  horizonzerodawn:{name:"Horizon Zero Dawn",img:"assets/images/games/horizonzerodawn.jpg",link:"https://store.steampowered.com/app/1151640/Horizon_Zero_Dawn_Complete_Edition/",req:"i5 | 8GB | GTX 1060 | 100GB",rating:"4.7",genre:"Adventure"},
  rainbowsix:{name:"Rainbow Six Siege",img:"assets/images/games/rainbowsix.jpg",link:"https://store.steampowered.com/app/359550/Tom_Clancys_Rainbow_Six_Siege/",req:"i5 | 8GB | GTX 660 | 61GB",rating:"4.4",genre:"Tactical FPS"},
  farcry3:{name:"Far Cry 3",img:"assets/images/games/farcry3.jpg",link:"https://store.steampowered.com/app/220240/",req:"i3 | 4GB | GTX 460 | 22GB",rating:"4.3",genre:"Open World"},
  farcry4:{name:"Far cry 4",img:"assets/images/games/farcry4.jpg",link:"https://store.steampowered.com/app/298110/",req:"i5 | 8GB | GTX 460 | 30GB",rating:"4.2",genre:"Open World"},
  farcry5:{name:"Far Cry 5",img:"assets/images/games/farcry5.jpg",link:"https://store.steampowered.com/app/552520/",req:"i5 | 8GB | GTX 670 | 50GB",rating:"4.1",genre:"Open World"},
  farcry6:{name:"Far Cry 6",img:"assets/images/games/farcry6.jpg",link:"https://store.steampowered.com/agecheck/app/2369390/",req:"i5 | 8GB | GTX 970 | 60GB",rating:"4.0",genre:"Open World"},

  fortnite:{name:"Fortnite",img:"assets/images/games/fortnite.jpg",link:"https://www.epicgames.com/fortnite/en-US/home",req:"i5 | 8GB | GTX 660 | 30GB",rating:"4.4",genre:"Battle Royale"},
  fifa23:{name:"FIFA 23",img:"assets/images/games/fifa23.jpg",link:"https://www.ea.com/games/fifa/fifa-23",req:"i5 | 8GB | GTX 1050 | 50GB",rating:"4.2",genre:"Sports"},
  overwatch2:{name:"Overwatch 2",img:"assets/images/games/overwatch2.jpg",link:"https://overwatch.blizzard.com/",req:"i5 | 8GB | GTX 660 | 50GB",rating:"4.1",genre:"Hero Shooter"},
  dota2:{name:"Dota 2",img:"assets/images/games/dota2.jpg",link:"https://store.steampowered.com/app/570/Dota_2/",req:"i3 | 4GB | GTX 650 | 15GB",rating:"4.7",genre:"MOBA"},
  leagueoflegends:{name:"League of Legends",img:"assets/images/games/leagueoflegends.jpg",link:"https://www.leagueoflegends.com/",req:"i3 | 4GB | Intel HD | 12GB",rating:"4.6",genre:"MOBA"},
  genshinimpact:{name:"Genshin Impact",img:"assets/images/games/genshinimpact.jpg",link:"https://genshin.hoyoverse.com/",req:"i5 | 8GB | GTX 1060 | 60GB",rating:"4.5",genre:"Action RPG"},
  rocketleague:{name:"Rocket League",img:"assets/images/games/rocketleague.jpg",link:"https://www.rocketleague.com/",req:"i3 | 4GB | GTX 660 | 20GB",rating:"4.6",genre:"Sports"},
  cs2:{name:"Counter-Strike 2",img:"assets/images/games/cs2.jpg",link:"https://store.steampowered.com/app/730/CounterStrike_2/",req:"i5 | 8GB | GTX 960 | 25GB",rating:"4.5",genre:"FPS"},
  destiny2:{name:"Destiny 2",img:"assets/images/games/destiny2.jpg",link:"https://store.steampowered.com/app/1085660/Destiny_2/",req:"i5 | 8GB | GTX 970 | 105GB",rating:"4.3",genre:"Shooter"},
  sekiro:{name:"Sekiro",img:"assets/images/games/sekiro.jpg",link:"https://store.steampowered.com/app/814380/SEKIRO_Shadows_Die_Twice/",req:"i5 | 8GB | GTX 970 | 25GB",rating:"4.8",genre:"Action"},
  godofwar:{name:"God of War",img:"assets/images/games/godofwar.jpg",link:"https://store.steampowered.com/app/1593500/God_of_War/",req:"i5 | 8GB | GTX 1060 | 70GB",rating:"4.8",genre:"Action"},
  spiderman:{name:"Spider-Man Remastered",img:"assets/images/games/spiderman.jpg",link:"https://store.steampowered.com/app/1817070/Marvels_SpiderMan_Remastered/",req:"i5 | 16GB | GTX 1060 | 75GB",rating:"4.7",genre:"Adventure"},
  lastofus:{name:"The Last of Us Part I",img:"assets/images/games/lastofus.jpg",link:"https://store.steampowered.com/app/1888930/The_Last_of_Us_Part_I/",req:"i5 | 16GB | RTX 2060 | 80GB",rating:"4.6",genre:"Action"},
  hogwartslegacy:{name:"Hogwarts Legacy",img:"assets/images/games/hogwartslegacy.jpg",link:"https://store.steampowered.com/app/990080/Hogwarts_Legacy/",req:"i5 | 16GB | GTX 1080 | 85GB",rating:"4.4",genre:"RPG"},
  baldursgate3:{name:"Baldur's Gate 3",img:"assets/images/games/baldursgate3.jpg",link:"https://store.steampowered.com/app/1086940/Baldurs_Gate_3/",req:"i5 | 8GB | GTX 970 | 150GB",rating:"4.9",genre:"RPG"},
  palworld:{name:"Palworld",img:"assets/images/games/palworld.jpg",link:"https://store.steampowered.com/app/1623730/Palworld/",req:"i5 | 8GB | GTX 1050 | 40GB",rating:"4.4",genre:"Survival"},
  helldivers2:{name:"Helldivers 2",img:"assets/images/games/helldivers2.jpg",link:"https://store.steampowered.com/app/553850/HELLDIVERS_2/",req:"i5 | 8GB | GTX 970 | 100GB",rating:"4.6",genre:"Co-op"},
  starfield:{name:"Starfield",img:"assets/images/games/starfield.jpg",link:"https://store.steampowered.com/app/1716740/Starfield/",req:"i7 | 16GB | RTX 2070 | 125GB",rating:"4.2",genre:"RPG"},
  alanwake2:{name:"Alan Wake 2",img:"assets/images/games/alanwake2.jpg",link:"https://www.epicgames.com/store/en-US/p/alan-wake-2",req:"i7 | 16GB | RTX 2060 | 90GB",rating:"4.6",genre:"Horror"},
  acvalhalla:{name:"Assassin's Creed Valhalla",img:"assets/images/games/acvalhalla.jpg",link:"https://www.ubisoft.com/en-us/game/assassins-creed/valhalla",req:"i7 | 16GB | GTX 1080 | 120GB",rating:"4.3",genre:"Open World"},
  acmirage:{name:"Assassin's Creed Mirage",img:"assets/images/games/acmirage.jpg",link:"https://www.ubisoft.com/en-us/game/assassins-creed/mirage",req:"i5 | 8GB | GTX 1060 | 40GB",rating:"4.2",genre:"Stealth"},
  acodyssey:{name:"Assassin's Creed Odyssey",img:"assets/images/games/acodyssey.jpg",link:"https://store.steampowered.com/app/812140/Assassins_Creed_Odyssey/",req:"i5 | 8GB | GTX 970 | 46GB",rating:"4.4",genre:"Open World"},
  acorigins:{name:"Assassin's Creed Origins",img:"assets/images/games/acorigins.jpg",link:"https://store.steampowered.com/app/582160/Assassins_Creed_Origins/",req:"i5 | 8GB | GTX 970 | 42GB",rating:"4.3",genre:"Open World"},
  acunity:{name:"Assassin's Creed Unity",img:"assets/images/games/acunity.jpg",link:"https://store.steampowered.com/app/289650/Assassins_Creed_Unity/",req:"i5 | 6GB | GTX 680 | 50GB",rating:"4.1",genre:"Stealth"},
  re4:{name:"Resident Evil 4",img:"assets/images/games/re4.jpg",link:"https://store.steampowered.com/app/2050650/Resident_Evil_4/",req:"i5 | 16GB | RTX 2060 | 67GB",rating:"4.8",genre:"Horror"},
  revillage:{name:"Resident Evil Village",img:"assets/images/games/revillage.jpg",link:"https://store.steampowered.com/app/1196590/Resident_Evil_Village/",req:"i5 | 8GB | GTX 1050 Ti | 45GB",rating:"4.6",genre:"Horror"},
  re2:{name:"Resident Evil 2",img:"assets/images/games/re2.jpg",link:"https://store.steampowered.com/app/883710/Resident_Evil_2/",req:"i5 | 8GB | GTX 760 | 26GB",rating:"4.7",genre:"Horror"},
  re3:{name:"Resident Evil 3",img:"assets/images/games/re3.jpg",link:"https://store.steampowered.com/app/952060/Resident_Evil_3/",req:"i5 | 8GB | GTX 760 | 35GB",rating:"4.3",genre:"Horror"},
  forza5:{name:"Forza Horizon 5",img:"assets/images/games/forza5.jpg",link:"https://store.steampowered.com/app/1551360/Forza_Horizon_5/",req:"i5 | 8GB | GTX 1070 | 110GB",rating:"4.7",genre:"Racing"},
  hitman3:{name:"Hitman 3",img:"assets/images/games/hitman3.jpg",link:"https://store.steampowered.com/app/1659040/HITMAN_World_of_Assassination/",req:"i5 | 8GB | GTX 970 | 80GB",rating:"4.5",genre:"Stealth"},
  control:{name:"Control",img:"assets/images/games/control.jpg",link:"https://store.steampowered.com/app/870780/Control_Ultimate_Edition/",req:"i5 | 8GB | GTX 1060 | 42GB",rating:"4.5",genre:"Action"},
  plagetale:{name:"A Plague Tale: Requiem",img:"assets/images/games/plagetale.jpg",link:"https://store.steampowered.com/app/1182900/A_Plague_Tale_Requiem/",req:"i5 | 16GB | RTX 3060 | 55GB",rating:"4.4",genre:"Adventure"},
  daysgone:{name:"Days Gone",img:"assets/images/games/daysgone.jpg",link:"https://store.steampowered.com/app/1259420/Days_Gone/",req:"i5 | 8GB | GTX 970 | 70GB",rating:"4.6",genre:"Survival"},
  deathstranding:{name:"Death Stranding",img:"assets/images/games/deathstranding.jpg",link:"https://store.steampowered.com/app/1190460/DEATH_STRANDING_DIRECTORS_CUT/",req:"i5 | 8GB | GTX 1060 | 80GB",rating:"4.4",genre:"Adventure"},
  metroexodus:{name:"Metro Exodus",img:"assets/images/games/metroexodus.jpg",link:"https://store.steampowered.com/app/412020/Metro_Exodus/",req:"i5 | 8GB | GTX 970 | 60GB",rating:"4.5",genre:"Shooter"},
  doometernal:{name:"DOOM Eternal",img:"assets/images/games/doometernal.jpg",link:"https://store.steampowered.com/app/782330/DOOM_Eternal/",req:"i5 | 8GB | GTX 1060 | 50GB",rating:"4.7",genre:"FPS"},
  doom2016:{name:"DOOM (2016)",img:"assets/images/games/doom2016.jpg",link:"https://store.steampowered.com/app/379720/DOOM/",req:"i5 | 8GB | GTX 970 | 55GB",rating:"4.6",genre:"FPS"},
  haloinfinite:{name:"Halo Infinite",img:"assets/images/games/haloinfinite.jpg",link:"https://store.steampowered.com/app/1240440/Halo_Infinite/",req:"i5 | 8GB | GTX 1050 Ti | 50GB",rating:"4.2",genre:"FPS"},
  battlefield2042:{name:"Battlefield 2042",img:"assets/images/games/battlefield2042.jpg",link:"https://store.steampowered.com/app/1517290/Battlefield_2042/",req:"i5 | 8GB | GTX 1050 Ti | 100GB",rating:"4.0",genre:"Shooter"},
  battlefield5:{name:"Battlefield V",img:"assets/images/games/battlefield5.jpg",link:"https://store.steampowered.com/app/1238810/Battlefield_V/",req:"i5 | 8GB | GTX 1050 Ti | 50GB",rating:"4.3",genre:"Shooter"},
  battlefield1:{name:"Battlefield 1",img:"assets/images/games/battlefield1.jpg",link:"https://store.steampowered.com/app/1238840/Battlefield_1/",req:"i5 | 8GB | GTX 660 | 50GB",rating:"4.6",genre:"Shooter"},
  titanfall2:{name:"Titanfall 2",img:"assets/images/games/titanfall2.jpg",link:"https://store.steampowered.com/app/1237970/Titanfall_2/",req:"i5 | 8GB | GTX 660 | 45GB",rating:"4.7",genre:"Shooter"},
  payday3:{name:"Payday 3",img:"assets/images/games/payday3.jpg",link:"https://store.steampowered.com/app/1272080/PAYDAY_3/",req:"i5 | 8GB | GTX 1060 | 65GB",rating:"4.1",genre:"Co-op"},
  division2:{name:"The Division 2",img:"assets/images/games/division2.jpg",link:"https://www.ubisoft.com/en-us/game/the-division/the-division-2",req:"i5 | 8GB | GTX 970 | 70GB",rating:"4.3",genre:"Shooter"},
  wildlands:{name:"Ghost Recon Wildlands",img:"assets/images/games/wildlands.jpg",link:"https://store.steampowered.com/app/460930/Tom_Clancys_Ghost_Recon_Wildlands/",req:"i5 | 8GB | GTX 970 | 50GB",rating:"4.4",genre:"Open World"},
  breakpoint:{name:"Ghost Recon Breakpoint",img:"assets/images/games/breakpoint.jpg",link:"https://store.steampowered.com/app/2231380/Tom_Clancys_Ghost_Recon_Breakpoint/",req:"i5 | 8GB | GTX 970 | 60GB",rating:"4.1",genre:"Open World"},
  seaofthieves:{name:"Sea of Thieves",img:"assets/images/games/seaofthieves.jpg",link:"https://store.steampowered.com/app/1172620/Sea_of_Thieves/",req:"i5 | 8GB | GTX 770 | 50GB",rating:"4.4",genre:"Adventure"},
  stardew:{name:"Stardew Valley",img:"assets/images/games/stardew.jpg",link:"https://store.steampowered.com/app/413150/Stardew_Valley/",req:"i3 | 4GB | Intel HD | 1GB",rating:"4.9",genre:"Simulation"},
  terraria:{name:"Terraria",img:"assets/images/games/terraria.jpg",link:"https://store.steampowered.com/app/105600/Terraria/",req:"i3 | 2GB | Intel HD | 1GB",rating:"4.8",genre:"Sandbox"},
  hollowknight:{name:"Hollow Knight",img:"assets/images/games/hollowknight.jpg",link:"https://store.steampowered.com/app/367520/Hollow_Knight/",req:"i3 | 4GB | Intel HD | 9GB",rating:"4.9",genre:"Metroidvania"},
};

const grid=document.getElementById("gamesGrid");
if(grid){
  for(let key in games){
    let g=games[key];
    grid.innerHTML+=`
    <div class="game-card ${getRatingClass(g.rating)}" onclick="openGame('${key}')">
      <div class="card-media">
        <img src="${g.img}" alt="${g.name}">
      </div>
      <div class="card-content">
        <span class="rating-badge ${getRatingClass(g.rating)}">\u2605 ${g.rating}</span>
        <span class="genre-tag">${g.genre}</span>
        <h3>${g.name}</h3>
        <p>${g.req}</p>
        <span class="play-btn">View Details</span>
      </div>
    </div>`;
  }
}

const featuredRow = document.getElementById("featuredRow");
if(featuredRow){
  const featured = Object.entries(games)
    .map(([key, g]) => ({ key, ...g }))
    .sort((a,b) => parseFloat(b.rating) - parseFloat(a.rating))
    .slice(0, 10);

  featuredRow.innerHTML = featured.map(g => `
    <div class="game-card ${getRatingClass(g.rating)}" data-key="${g.key}">
      <div class="card-media">
        <img src="${g.img}" alt="${g.name}">
      </div>
      <div class="card-content">
        <span class="rating-badge ${getRatingClass(g.rating)}">\u2605 ${g.rating}</span>
        <span class="genre-tag">${g.genre}</span>
        <h3>${g.name}</h3>
        <p>${g.req}</p>
        <span class="play-btn">View Details</span>
      </div>
    </div>
  `).join("");

  featuredRow.querySelectorAll(".game-card").forEach(card => {
    card.addEventListener("click", () => {
      const key = card.getAttribute("data-key");
      if(key) openGame(key);
    });
  });

  const prev = document.getElementById("featPrev");
  const next = document.getElementById("featNext");
  const scrollBy = () => featuredRow.clientWidth * 0.85;
  if(prev) prev.addEventListener("click", () => featuredRow.scrollBy({ left: -scrollBy(), behavior: "smooth" }));
  if(next) next.addEventListener("click", () => featuredRow.scrollBy({ left: scrollBy(), behavior: "smooth" }));
}

const searchInput = document.getElementById("searchInput");
const genreSelect = document.getElementById("genreSelect");
const ratingRange = document.getElementById("ratingRange");
const ratingValue = document.getElementById("ratingValue");
const resultCount = document.getElementById("resultCount");

if(genreSelect){
  const genres = new Set();
  Object.values(games).forEach(g => genres.add(g.genre));
  Array.from(genres).sort().forEach(g => {
    const opt = document.createElement("option");
    opt.value = g;
    opt.textContent = g;
    genreSelect.appendChild(opt);
  });
}

function filterGames(){
  if(!grid) return;
  const q = (searchInput?.value || "").toLowerCase();
  const genre = genreSelect?.value || "all";
  const minRating = parseFloat(ratingRange?.value || "4.0");
  if(ratingValue) ratingValue.textContent = minRating.toFixed(1);

  let count = 0;
  Object.keys(games).forEach(key => {
    const g = games[key];
    const card = grid.querySelector(`[onclick="openGame('${key}')"]`);
    if(!card) return;
    const matchText = g.name.toLowerCase().includes(q);
    const matchGenre = genre === "all" || g.genre === genre;
    const matchRating = parseFloat(g.rating) >= minRating;
    const show = matchText && matchGenre && matchRating;
    card.style.display = show ? "" : "none";
    if(show) count++;
  });
  if(resultCount) resultCount.textContent = String(count);
}

if(searchInput || genreSelect || ratingRange){
  [searchInput, genreSelect, ratingRange].forEach(el => {
    if(el) el.addEventListener("input", filterGames);
  });
  filterGames();
}

function openGame(key){
  localStorage.setItem("game",JSON.stringify(games[key]));
  location.href="details.html";
}

const game=JSON.parse(localStorage.getItem("game"));
if(game){
  document.getElementById("gameImg").src=game.img;
  document.getElementById("gameName").innerText=game.name;
  document.getElementById("gameReq").innerText="Requirements: "+game.req;
  document.getElementById("playBtn").href=game.link;
  const ratingEl = document.querySelector(".details-rating");
  if(ratingEl){
    ratingEl.textContent = `\u2605 ${game.rating}`;
    ratingEl.classList.add(getRatingClass(game.rating));
  }
  const chips = document.getElementById("detailChips");
  if(chips){
    chips.innerHTML = "";
    game.req.split("|").map(s => s.trim()).forEach((item) => {
      const span = document.createElement("span");
      span.className = "chip";
      span.innerHTML = `${getChipIcon(item)}<strong>${item}</strong>`;
      chips.appendChild(span);
    });
  }
}

function getChipIcon(text){
  const t = text.toLowerCase();
  if(t.includes("gb") && t.includes("ram")) return '<span class="chip-icon">RAM</span>';
  if(t.includes("gb") && !t.includes("gtx") && !t.includes("rtx")) return '<span class="chip-icon">SSD</span>';
  if(t.includes("i3") || t.includes("i5") || t.includes("i7") || t.includes("ryzen")) return '<span class="chip-icon">CPU</span>';
  if(t.includes("gtx") || t.includes("rtx") || t.includes("intel hd")) return '<span class="chip-icon">GPU</span>';
  if(t.includes("any")) return '<span class="chip-icon">GEN</span>';
  return '<span class="chip-icon">SYS</span>';
}

function getRatingClass(rating){
  const r = parseFloat(rating);
  if(r >= 4.8) return "rating-elite";
  if(r >= 4.5) return "rating-great";
  if(r >= 4.2) return "rating-good";
  return "rating-ok";
}

document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  if(document.body){
    document.body.classList.add("motion-ready");
  }

  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if(revealEls.length){
    if(reduceMotion || !("IntersectionObserver" in window)){
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if(entry.isIntersecting){
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });

      revealEls.forEach((el) => observer.observe(el));
    }
  }

  if(reduceMotion){
    root.style.setProperty("--bg-shift-x", "0px");
    root.style.setProperty("--bg-shift-y", "0px");
    return;
  }

  let scrollRaf = 0;
  const syncScrollParallax = () => {
    const yShift = Math.min(26, window.scrollY * 0.05);
    root.style.setProperty("--bg-shift-y", `${(-yShift).toFixed(2)}px`);
    scrollRaf = 0;
  };
  window.addEventListener("scroll", () => {
    if(!scrollRaf){
      scrollRaf = window.requestAnimationFrame(syncScrollParallax);
    }
  }, { passive: true });
  syncScrollParallax();

  let pointerRaf = 0;
  let nextX = 0;
  window.addEventListener("pointermove", (event) => {
    nextX = ((event.clientX / window.innerWidth) - 0.5) * 10;
    if(pointerRaf) return;
    pointerRaf = window.requestAnimationFrame(() => {
      root.style.setProperty("--bg-shift-x", `${nextX.toFixed(2)}px`);
      pointerRaf = 0;
    });
  }, { passive: true });
});
