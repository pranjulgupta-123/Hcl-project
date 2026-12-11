const teams = [
  { name: "Chennai Super Kings", short: "CSK", city: "Chennai", founded: "2008", titles: "5 titles", color: "#e8b52d", ink: "#193d79", note: "Five-time champions with a deep connection to Chepauk and a distinct yellow identity." },
  { name: "Mumbai Indians", short: "MI", city: "Mumbai", founded: "2008", titles: "5 titles", color: "#1761a8", ink: "#d9ad4a", note: "One of the league's most decorated franchises, representing Mumbai in blue and gold." },
  { name: "Kolkata Knight Riders", short: "KKR", city: "Kolkata", founded: "2008", titles: "3 titles", color: "#503279", ink: "#d6b256", note: "The 2024 champions. KKR lifted their third IPL trophy after defeating Sunrisers Hyderabad in the final." },
  { name: "Rajasthan Royals", short: "RR", city: "Jaipur", founded: "2008", titles: "1 title", color: "#df75a9", ink: "#193d7d", note: "The inaugural champions of 2008, with a history of bold, youthful cricket." },
  { name: "Royal Challengers Bengaluru", short: "RCB", city: "Bengaluru", founded: "2008", titles: "0 titles", color: "#b72e32", ink: "#171717", note: "A passionate Bengaluru franchise whose loyal supporters have made it one of the league's best-followed teams." },
  { name: "Delhi Capitals", short: "DC", city: "Delhi", founded: "2008", titles: "0 titles", color: "#14528c", ink: "#d74e4e", note: "Delhi's franchise, rebranded as the Capitals ahead of the 2019 season." },
  { name: "Punjab Kings", short: "PBKS", city: "Mohali", founded: "2008", titles: "0 titles", color: "#c73644", ink: "#d9d7d0", note: "A franchise from Punjab, known as Kings XI Punjab until its 2021 rebrand." },
  { name: "Sunrisers Hyderabad", short: "SRH", city: "Hyderabad", founded: "2013", titles: "1 title", color: "#e97524", ink: "#302d2b", note: "Hyderabad's orange-clad franchise, crowned IPL champions in 2016." },
  { name: "Gujarat Titans", short: "GT", city: "Ahmedabad", founded: "2022", titles: "1 title", color: "#162c46", ink: "#bd9b59", note: "The 2022 champions, representing Ahmedabad in navy and gold." },
  { name: "Lucknow Super Giants", short: "LSG", city: "Lucknow", founded: "2022", titles: "0 titles", color: "#267777", ink: "#e69c37", note: "Lucknow joined the IPL in 2022 as one of two expansion franchises." }
];

const standings = [
  ["Kolkata Knight Riders", 14, 9, 3, 2, 20],
  ["Sunrisers Hyderabad", 14, 8, 5, 1, 17],
  ["Rajasthan Royals", 14, 8, 5, 1, 17],
  ["Royal Challengers Bengaluru", 14, 7, 7, 0, 14],
  ["Chennai Super Kings", 14, 7, 7, 0, 14],
  ["Delhi Capitals", 14, 7, 7, 0, 14],
  ["Lucknow Super Giants", 14, 7, 7, 0, 14],
  ["Gujarat Titans", 14, 5, 7, 2, 12],
  ["Punjab Kings", 14, 5, 9, 0, 10],
  ["Mumbai Indians", 14, 4, 10, 0, 8]
];

const players = [
  { name: "MS Dhoni", role: "Wicketkeepers", country: "India", summary: "A defining IPL captain and Chennai Super Kings icon, known for his calm presence behind the stumps and at the finish." },
  { name: "Virat Kohli", role: "Batters", country: "India", summary: "A long-time Royal Challengers Bengaluru batter and the 2024 Orange Cap recipient, with 741 runs that season." },
  { name: "Rohit Sharma", role: "Batters", country: "India", summary: "One of the IPL's most successful captains, leading Mumbai Indians to five titles." },
  { name: "AB de Villiers", role: "Batters", country: "South Africa", summary: "A celebrated Royal Challengers Bengaluru player whose inventive batting made him a fan favourite." },
  { name: "Chris Gayle", role: "Batters", country: "West Indies", summary: "The powerful left-hander became one of the IPL's most recognisable and prolific entertainers." },
  { name: "Suresh Raina", role: "Batters", country: "India", summary: "A central figure in Chennai Super Kings' early years and one of the league's early batting greats." },
  { name: "Lasith Malinga", role: "Bowlers", country: "Sri Lanka", summary: "Mumbai Indians' celebrated fast bowler, famed for his distinctive action and yorkers." },
  { name: "Shane Watson", role: "All-rounders", country: "Australia", summary: "An influential all-rounder who represented multiple franchises and starred in big matches." },
  { name: "David Warner", role: "Batters", country: "Australia", summary: "A prolific opening batter and the 2016 IPL champion with Sunrisers Hyderabad." },
  { name: "Gautam Gambhir", role: "Batters", country: "India", summary: "A title-winning Kolkata Knight Riders captain whose leadership helped shape the franchise's history." },
  { name: "Dwayne Bravo", role: "All-rounders", country: "West Indies", summary: "A dynamic all-rounder associated with Chennai Super Kings and known for his variations at the death." },
  { name: "Kieron Pollard", role: "All-rounders", country: "West Indies", summary: "A powerful Mumbai Indians finisher and an important part of the franchise's championship era." },
  { name: "Yusuf Pathan", role: "All-rounders", country: "India", summary: "A forceful middle-order batter and all-rounder with a memorable role in early IPL seasons." },
  { name: "Andre Russell", role: "All-rounders", country: "West Indies", summary: "A high-impact Kolkata Knight Riders all-rounder capable of changing matches with bat or ball." },
  { name: "Sunil Narine", role: "All-rounders", country: "West Indies", summary: "A mystery spinner and adaptable top-order batter central to Kolkata Knight Riders' success." },
  { name: "Jasprit Bumrah", role: "Bowlers", country: "India", summary: "A leading fast bowler for Mumbai Indians, respected for precision across all phases." },
  { name: "Rashid Khan", role: "Bowlers", country: "Afghanistan", summary: "An influential leg-spinner whose IPL career has included Sunrisers Hyderabad and Gujarat Titans." },
  { name: "Hardik Pandya", role: "All-rounders", country: "India", summary: "An all-rounder who captained Gujarat Titans to the 2022 title and later returned to Mumbai Indians." },
  { name: "Shikhar Dhawan", role: "Batters", country: "India", summary: "A consistent opening batter who represented several IPL franchises across his career." },
  { name: "Ravindra Jadeja", role: "All-rounders", country: "India", summary: "A versatile all-rounder and long-standing Chennai Super Kings player." },
  { name: "Rishabh Pant", role: "Wicketkeepers", country: "India", summary: "An attacking wicketkeeper-batter who became a leading figure for Delhi Capitals." },
  { name: "Yuzvendra Chahal", role: "Bowlers", country: "India", summary: "A leading leg-spinner in IPL history and a 2022 Purple Cap winner with Rajasthan Royals." },
  { name: "Mitchell Starc", role: "Bowlers", country: "Australia", summary: "Player of the Match in the 2024 IPL final, helping Kolkata Knight Riders secure the title." },
  { name: "Harshal Patel", role: "Bowlers", country: "India", summary: "The 2024 Purple Cap winner with 24 wickets for Punjab Kings." }
];

const legacyNames = ["MS Dhoni", "Virat Kohli", "Rohit Sharma", "AB de Villiers", "Chris Gayle", "Suresh Raina", "Lasith Malinga", "Shane Watson", "David Warner", "Gautam Gambhir", "Dwayne Bravo", "Kieron Pollard", "Yusuf Pathan", "Andre Russell", "Sunil Narine"];
let activeTeam = 2;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function teamByName(name) { return teams.find(team => team.name === name); }
function createCrest(team, className = "small-crest") {
  return `<span class="${className}" style="background:${team.color};color:${team.ink}" aria-hidden="true">${team.short}</span>`;
}

function renderFeaturedTeam() {
  const team = teams[activeTeam];
  $("#team-feature").innerHTML = `<div class="team-art" style="--team-color:${team.color}">${createCrest(team, "team-monogram")}<span class="team-art-label">${team.city} · EST. ${team.founded}</span></div><div class="team-feature-copy"><p class="eyebrow">FRANCHISE PROFILE · ${team.short}</p><h3>${team.name}</h3><p>${team.note}</p><div class="team-facts"><span>HOME CITY<strong>${team.city}</strong></span><span>IPL TITLES<strong>${team.titles}</strong></span><span>FOUNDED<strong>${team.founded}</strong></span></div></div>`;
  $("#team-pager").innerHTML = teams.map((item, index) => `<button type="button" aria-label="Feature ${item.name}" aria-pressed="${index === activeTeam}" data-team-index="${index}">${String(index + 1).padStart(2, "0")}</button>`).join("");
}

function renderTeams() {
  $("#team-list").innerHTML = teams.map((team, index) => `<div class="team-row" role="button" tabindex="0" data-team="${team.name}"><span class="team-num">${String(index + 1).padStart(2, "0")}</span><span class="team-name-cell">${createCrest(team)}${team.name}</span><span class="founded">Founded ${team.founded}</span><span class="titles">${team.titles}</span><span class="row-link">PROFILE ↗</span></div>`).join("");
}

function renderPlayers() {
  const query = $("#player-search").value.trim().toLowerCase();
  const role = $("#role-filter").value;
  const matches = players.filter(player => player.name.toLowerCase().includes(query) && (role === "all" || player.role === role));
  $("#player-results").innerHTML = matches.length
    ? matches.map(player => `<button class="player-row" type="button" data-player="${player.name}"><strong>${player.name}</strong><span>${player.role.replace(/s$/, "")} · ${player.country}</span></button>`).join("")
    : `<p class="empty-state">No players match those filters. Try another name or role.</p>`;
}

function renderStandings() {
  $("#standings-body").innerHTML = standings.map((row, index) => {
    const team = teamByName(row[0]);
    return `<tr tabindex="0" data-standings-team="${team.name}" class="${index === 0 ? "is-selected" : ""}"><td>${String(index + 1).padStart(2, "0")}</td><td>${createCrest(team)} ${team.name}</td><td>${row[1]}</td><td>${row[2]}</td><td>${row[3]}</td><td>${row[4]}</td><td>${row[5]}</td></tr>`;
  }).join("");
}

function renderRivalry() {
  const a = teamByName($("#rivalry-a").value);
  const b = teamByName($("#rivalry-b").value);
  $("#rivalry-result").innerHTML = `<h3>${a.short} <span style="color:#d38b65">vs</span> ${b.short}</h3><p>${a.name} · ${a.city} meets ${b.name} · ${b.city}. Choose this pairing to explore its story. Historical meeting totals and season-by-season results are not present in the current dataset.</p>`;
}

function openDetail(title, eyebrow, summary, facts = []) {
  $("#detail-content").innerHTML = `<p class="eyebrow"><span class="eyebrow-line"></span>${eyebrow}</p><h2>${title}</h2><p>${summary}</p>${facts.length ? `<div class="detail-facts">${facts.map(fact => `<span>${fact[0]}<strong>${fact[1]}</strong></span>`).join("")}</div>` : ""}<p class="data-disclaimer">This local archive presents season-labelled reference information. It does not claim to contain complete career statistics or a live squad feed.</p>`;
  $("#detail-dialog").showModal();
}

function showTeam(name) {
  const team = teamByName(name);
  if (!team) return;
  activeTeam = teams.indexOf(team);
  renderFeaturedTeam();
  openDetail(team.name, `FRANCHISE · ${team.short}`, team.note, [["CITY", team.city], ["FOUNDED", team.founded], ["IPL TITLES", team.titles]]);
}

function showPlayer(name) {
  const player = players.find(item => item.name === name);
  if (!player) return;
  openDetail(player.name, `PLAYER GALLERY · ${player.country.toUpperCase()}`, player.summary, [["ROLE", player.role.replace(/s$/, "")], ["NATIONALITY", player.country], ["PROFILE", "Historical"]]);
}

function searchableItems() {
  return [
    ...teams.map(team => ({ title: team.name, kind: "Franchise", action: () => { $("#search-dialog").close(); showTeam(team.name); } })),
    ...players.map(player => ({ title: player.name, kind: "Player", action: () => { $("#search-dialog").close(); showPlayer(player.name); } })),
    ...[["2024 IPL Final", "Match", () => { $("#search-dialog").close(); showScorecard(); }], ["2024 Season", "Season", () => { $("#search-dialog").close(); $("#seasons").scrollIntoView(); }], ["M. A. Chidambaram Stadium", "Venue", () => { $("#search-dialog").close(); $("#venues").scrollIntoView(); }]]
      .map(([title, kind, action]) => ({ title, kind, action }))
  ];
}

function renderGlobalSearch() {
  const query = $("#global-search").value.trim().toLowerCase();
  const results = searchableItems().filter(item => item.title.toLowerCase().includes(query)).slice(0, 9);
  $("#search-results").innerHTML = !query ? `<p class="search-hint">Try a franchise, player or venue name.</p>`
    : results.length ? results.map((item, index) => `<button class="search-result" type="button" data-search-index="${index}"><strong>${item.title}</strong><span>${item.kind}</span></button>`).join("")
      : `<p class="search-hint">No archive results found. Try a different name.</p>`;
}

function showScorecard() {
  $("#detail-content").innerHTML = `<p class="eyebrow"><span class="eyebrow-line"></span> IPL FINAL · 26 MAY 2024</p><h2>Kolkata take the crown.</h2><p>Kolkata Knight Riders defeated Sunrisers Hyderabad by 8 wickets in the final at M. A. Chidambaram Stadium, Chennai.</p><div class="scorecard-summary"><strong>Kolkata Knight Riders · 114/2</strong><span>10.3 overs · won by 8 wickets</span></div><div class="scorecard-summary"><strong>Sunrisers Hyderabad · 113</strong><span>18.3 overs · all out</span></div><div class="detail-facts"><span>PLAYER OF THE MATCH<strong>Mitchell Starc</strong></span><span>VENUE<strong>Chennai</strong></span><span>DATE<strong>26 May 2024</strong></span></div><p class="data-disclaimer">Official IPL final match summary. Innings batter/bowler tables, fall of wickets and ball-by-ball data are not included in this archive.</p>`;
  $("#detail-dialog").showModal();
}

function init() {
  renderFeaturedTeam();
  renderTeams();
  renderStandings();
  renderPlayers();
  $("#player-spotlight").innerHTML = `<div class="spotlight-photo" role="img" aria-label="Cricket stadium in evening light" style="background-image:url('https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=75')"></div><div class="spotlight-copy"><p class="eyebrow"><span class="eyebrow-line"></span> PLAYER SPOTLIGHT · CHENNAI</p><h3>MS Dhoni</h3><p>A defining IPL captain. Explore a career that became inseparable from the story of Chennai Super Kings and the league itself.</p><button class="text-link" type="button" data-player="MS Dhoni">Read the profile <span aria-hidden="true">↗</span></button></div>`;
  $("#legacy-names").innerHTML = legacyNames.map(name => `<button type="button" data-player="${name}">${name}</button>`).join("");
  const selects = [$("#rivalry-a"), $("#rivalry-b")];
  selects.forEach((select, index) => {
    select.innerHTML = teams.map(team => `<option value="${team.name}" ${index === 1 && team.name === "Mumbai Indians" ? "selected" : ""}>${team.name}</option>`).join("");
  });
  renderRivalry();
}

function showSearch() {
  $("#global-search").value = "";
  renderGlobalSearch();
  $("#search-dialog").showModal();
  setTimeout(() => $("#global-search").focus(), 0);
}

function handleActivation(target) {
  const teamRow = target.closest("[data-team]");
  const teamPager = target.closest("[data-team-index]");
  const playerButton = target.closest("[data-player]");
  const searchResult = target.closest("[data-search-index]");
  const standingsRow = target.closest("[data-standings-team]");
  if (teamRow) showTeam(teamRow.dataset.team);
  if (teamPager) {
    activeTeam = Number(teamPager.dataset.teamIndex);
    renderFeaturedTeam();
  }
  if (playerButton) showPlayer(playerButton.dataset.player);
  if (searchResult) {
    const query = $("#global-search").value.trim().toLowerCase();
    const items = searchableItems().filter(item => item.title.toLowerCase().includes(query)).slice(0, 9);
    items[Number(searchResult.dataset.searchIndex)]?.action();
  }
  if (standingsRow) {
    $$("#standings-body tr").forEach(row => row.classList.toggle("is-selected", row === standingsRow));
    const team = teamByName(standingsRow.dataset.standingsTeam);
    const detail = standings.find(row => row[0] === team.name);
    openDetail(team.name, `2024 LEAGUE STAGE · FINISH ${String(standings.indexOf(detail) + 1).padStart(2, "0")}`, `${team.note} Final league-stage record: ${detail[2]} wins, ${detail[3]} losses, ${detail[4]} no results; ${detail[5]} points.`, [["MATCHES", detail[1]], ["WINS", detail[2]], ["POINTS", detail[5]]]);
  }
}

document.addEventListener("click", event => handleActivation(event.target));
document.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".team-row,[data-standings-team]")) {
    event.preventDefault();
    handleActivation(event.target);
  }
});
$("#player-search").addEventListener("input", renderPlayers);
$("#role-filter").addEventListener("change", renderPlayers);
$("#rivalry-a").addEventListener("change", renderRivalry);
$("#rivalry-b").addEventListener("change", renderRivalry);
$("#global-search").addEventListener("input", renderGlobalSearch);
$("#search-trigger").addEventListener("click", showSearch);
$("#scorecard-button").addEventListener("click", showScorecard);
$("#legacy-button").addEventListener("click", () => $("#legacy-names").scrollIntoView({ behavior: "smooth", block: "center" }));
$("#menu-toggle").addEventListener("click", event => {
  const isOpen = $("#primary-nav").classList.toggle("is-open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
  event.currentTarget.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
$$(".primary-nav a").forEach(link => link.addEventListener("click", () => {
  $("#primary-nav").classList.remove("is-open");
  $("#menu-toggle").setAttribute("aria-expanded", "false");
  $("#menu-toggle").setAttribute("aria-label", "Open navigation");
}));
$("#season-select").addEventListener("change", event => {
  $("#table-season").value = event.target.value;
  $("#seasons").scrollIntoView();
});
$("#table-season").addEventListener("change", event => {
  $("#season-select").value = event.target.value;
});
$("#search-dialog").addEventListener("click", event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
$("#detail-dialog").addEventListener("click", event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});

init();
