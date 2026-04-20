/**
 * EPL Nationality Dashboard Logic
 */

// --- State Management ---
const state = {
    currentView: 'home',
    filteredPlayers: [...PLAYERS_DATA],
    selectedNation: null,
    searchQuery: ''
};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    initRouter();
});

// --- Routing ---
function initRouter() {
    const handleHash = () => {
        const hash = window.location.hash.replace('#', '') || 'home';
        console.log('Router Handling Hash:', hash);
        
        if (hash.startsWith('nation-')) {
            const nationId = hash.replace('nation-', '');
            renderNationDetail(nationId);
        } else if (hash.startsWith('player-')) {
            const playerName = decodeURIComponent(hash.replace('player-', '')).replace(/_/g, ' ');
            renderPlayerDetail(playerName);
        } else {
            renderView(hash);
        }
    };

    window.addEventListener('hashchange', handleHash);
    
    // Handle initial load
    handleHash();
    
    // Nav links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

function renderView(viewName) {
    state.currentView = viewName;
    const appContainer = document.getElementById('app');
    appContainer.innerHTML = ''; // Clear current
    
    // Update Nav Active State
    document.querySelectorAll('nav a').forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === `#${viewName}`) a.classList.add('active');
    });

    switch(viewName) {
        case 'home':
            renderDashboard(appContainer);
            break;
        case 'nations':
            renderNationalities(appContainer);
            break;
        case 'players':
            renderPlayers(appContainer);
            break;
        case 'comparison':
            renderComparison(appContainer);
            break;
        default:
            renderDashboard(appContainer);
    }
    
    lucide.createIcons();
    window.scrollTo(0, 0);
}

// --- View: Dashboard ---
function renderDashboard(container) {
    const topNations = [...NATIONS_DATA].sort((a, b) => b.goals - a.goals).slice(0, 3);
    
    container.innerHTML = `
        <div class="hero fade-in">
            <div class="hero-content">
                <h1>Global Powerhouse:<br><span>Premier League</span></h1>
                <p>Analyzing the impact of nationalities in the world's most competitive league.</p>
                <div style="margin-top: 1.5rem; display: flex; gap: 1rem;">
                    <button class="btn btn-primary" onclick="location.hash='#nations'">Explore Nations</button>
                    <button class="btn" style="background: rgba(255,255,255,0.1); color: white;" onclick="location.hash='#players'">Player Stats</button>
                </div>
            </div>
            <div class="hero-chart" style="width: 350px;">
                <canvas id="nationalityPieChart"></canvas>
            </div>
        </div>

        <section class="stats-grid">
            ${topNations.map((nation, idx) => `
                <div class="card fade-in" onclick="window.location.hash = '#nation-${nation.id}'" style="animation-delay: ${0.1 * (idx + 1)}s; cursor: pointer;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                        <span style="font-size: 2rem;">#${idx + 1}</span>
                        <i data-lucide="trending-up" style="color: var(--epl-green)"></i>
                    </div>
                    <h3 style="display: flex; align-items: center; gap: 8px;">
                        <img src="https://flagcdn.com/w40/${nation.code}.png" width="24" style="border-radius: 2px;">
                        ${nation.name}
                    </h3>
                    <div style="margin-top: 1.5rem;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                            <span style="opacity: 0.6;">Total Goals</span>
                            <span style="font-weight: 700;">${nation.goals}</span>
                        </div>
                        <div style="height: 6px; background: var(--gray-200); border-radius: 3px;">
                            <div style="width: ${Math.min(100, (nation.goals / 400) * 100)}%; height: 100%; background: var(--epl-purple); border-radius: 3px;"></div>
                        </div>
                    </div>
                </div>
            `).join('')}
        </section>

        <section class="featured-section fade-in" style="animation-delay: 0.4s">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h2>Featured Players</h2>
                <a href="#players" style="color: var(--epl-pink); font-weight: 600; text-decoration: none;">View All</a>
            </div>
            <div class="stats-grid">
                ${PLAYERS_DATA.slice(0, 4).map(player => renderPlayerCard(player)).join('')}
            </div>
        </section>
    `;

    // Initialize Chart
    initNationalityChart();
}

function initNationalityChart() {
    const ctx = document.getElementById('nationalityPieChart').getContext('2d');
    const data = NATIONS_DATA.slice(0, 5);
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: data.map(n => n.name),
            datasets: [{
                data: data.map(n => n.goals),
                backgroundColor: ['#00ff85', '#e90052', '#04f5ff', '#ffeb3b', '#ffffff'],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            plugins: {
                legend: { display: false }
            },
            cutout: '70%'
        }
    });
}

// --- View: Nationalities ---
function renderNationalities(container) {
    container.innerHTML = `
        <div class="fade-in">
            <h1 style="margin-bottom: 2rem; font-size: 2.5rem;">Nationalities Exploration</h1>
            <div class="stats-grid">
                ${NATIONS_DATA.map(nation => `
                    <div class="card" onclick="window.location.hash = '#nation-${nation.id}'" style="cursor: pointer;">
                        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 1.5rem;">
                             <img src="https://flagcdn.com/w80/${nation.code}.png" width="40" style="border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.1)">
                             <div>
                                <h3 style="margin:0">${nation.name}</h3>
                                <span style="font-size: 0.8rem; opacity: 0.6;">${nation.players} Active Players</span>
                             </div>
                        </div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                            <div style="background: var(--gray-50); padding: 0.75rem; border-radius: 8px;">
                                <div style="font-size: 0.7rem; opacity: 0.6;">GOALS</div>
                                <div style="font-size: 1.2rem; font-weight: 800; color: var(--epl-purple);">${nation.goals}</div>
                            </div>
                            <div style="background: var(--gray-50); padding: 0.75rem; border-radius: 8px;">
                                <div style="font-size: 0.7rem; opacity: 0.6;">ASSISTS</div>
                                <div style="font-size: 1.2rem; font-weight: 800; color: var(--epl-pink);">${nation.assists}</div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// --- View: Players ---
function renderPlayers(container) {
    container.innerHTML = `
        <div class="fade-in">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h1>Player Statistics</h1>
                <div style="position: relative;">
                    <i data-lucide="search" style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); width: 16px; opacity: 0.5;"></i>
                    <input type="text" id="playerSearch" placeholder="Search players..." 
                        style="padding: 0.8rem 1rem 0.8rem 2.5rem; border-radius: 12px; border: 1px solid var(--gray-300); width: 300px; font-family: inherit;"
                        oninput="handleSearch(this.value)">
                </div>
            </div>
            
            <div class="card" style="padding: 0; overflow: hidden;">
                <table class="data-table" id="playerTable">
                    <thead>
                        <tr>
                            <th>Player</th>
                            <th>Nation</th>
                            <th>Club</th>
                            <th>Goals</th>
                            <th>Assists</th>
                            <th>Matches</th>
                            <th>Rating</th>
                        </tr>
                    </thead>
                    <tbody id="playerTableBody">
                        ${state.filteredPlayers.map(p => `
                            <tr onclick="window.location.hash = '#player-${encodeURIComponent(p.name).replace(/%20/g, '_')}'" style="cursor: pointer;">
                                <td style="font-weight: 600; display: flex; align-items: center; gap: 10px;">
                                    <div style="width: 32px; height: 32px; background: var(--gray-100); border-radius: 50%; overflow: hidden;">
                                        <img src="${p.img}" alt="" style="width: 100%; height: 100%; object-fit: cover;" onerror="handleImageError(this, '${p.name}')">
                                    </div>
                                    ${p.name}
                                </td>
                                <td>${p.nation}</td>
                                <td>${p.club}</td>
                                <td style="font-weight: 700; color: var(--epl-purple);">${p.goals}</td>
                                <td>${p.assists}</td>
                                <td>${p.matches}</td>
                                <td><span class="badge" style="background: ${p.rating >= 7.5 ? 'var(--epl-green)' : 'var(--gray-200)'}; color: var(--epl-purple);">${p.rating}</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
    lucide.createIcons();
}

// --- View: Comparison ---
function renderComparison(container) {
    container.innerHTML = `
        <div class="fade-in">
            <h1>Player Comparison</h1>
            <p style="margin-bottom: 2rem; opacity: 0.6;">Compare the elite performers side-by-side.</p>
            
            <div style="display: grid; grid-template-columns: 1fr auto 1fr; gap: 2rem; align-items: flex-start;">
                <!-- Left Player -->
                <div class="card" id="comp-left">
                    ${renderCompareSelect('left', 'Son Heung-min')}
                </div>
                
                <div style="padding-top: 100px;">
                    <div style="width: 40px; height: 40px; background: var(--epl-purple); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 900;">VS</div>
                </div>

                <!-- Right Player -->
                <div class="card" id="comp-right">
                    ${renderCompareSelect('right', 'Kaoru Mitoma')}
                </div>
            </div>

            <div class="card" style="margin-top: 2rem; padding: 2rem;">
                <div class="chart-container" style="height: 500px;">
                    <canvas id="comparisonRadarChart"></canvas>
                </div>
            </div>
        </div>
    `;
    
    updateComparisonChart('Son Heung-min', 'Kaoru Mitoma');
    lucide.createIcons();
}

// --- View: Nation Detail ---
function renderNationDetail(nationId) {
    const nation = NATIONS_DATA.find(n => n.id === nationId);
    if (!nation) return;

    const nationPlayers = PLAYERS_DATA.filter(p => p.nation === nation.name);
    const container = document.getElementById('app');
    
    container.innerHTML = `
        <div class="fade-in">
            <button class="btn" style="margin-bottom: 2rem; display: flex; align-items: center; gap: 8px; background: none; color: var(--epl-purple); font-weight: 700; padding: 0;" onclick="renderView('nations')">
                <i data-lucide="arrow-left" style="width: 18px;"></i> Back to Nationalities
            </button>

            <div class="hero" style="background: linear-gradient(135deg, ${nation.color} 0%, var(--epl-purple-dark) 100%); min-height: auto; padding: 3rem;">
                <div style="display: flex; align-items: center; gap: 2rem;">
                    <img src="https://flagcdn.com/w160/${nation.code}.png" width="120" style="border-radius: 8px; box-shadow: 0 10px 30px rgba(0,0,0,0.3)">
                    <div>
                        <h1 style="color: white; margin: 0; font-size: 3.5rem;">${nation.name}</h1>
                        <p style="color: white; opacity: 0.8; font-size: 1.2rem;">Total Performance Summary</p>
                    </div>
                </div>
            </div>

            <div class="stats-grid" style="margin-top: -2rem; padding: 0 1rem;">
                <div class="card" style="text-align: center;">
                    <div style="font-size: 0.8rem; opacity: 0.6; font-weight: 700;">PLAYERS</div>
                    <div style="font-size: 2.5rem; font-weight: 900; color: var(--epl-purple);">${nation.players}</div>
                </div>
                <div class="card" style="text-align: center;">
                    <div style="font-size: 0.8rem; opacity: 0.6; font-weight: 700;">TOTAL GOALS</div>
                    <div style="font-size: 2.5rem; font-weight: 900; color: var(--epl-pink);">${nation.goals}</div>
                </div>
                <div class="card" style="text-align: center;">
                    <div style="font-size: 0.8rem; opacity: 0.6; font-weight: 700;">TOTAL ASSISTS</div>
                    <div style="font-size: 2.5rem; font-weight: 900; color: var(--epl-blue);">${nation.assists}</div>
                </div>
            </div>

            <h2 style="margin: 3rem 0 1.5rem;">Players from ${nation.name}</h2>
            <div class="stats-grid">
                ${nationPlayers.length > 0 
                  ? nationPlayers.map(p => renderPlayerCard(p)).join('') 
                  : '<p style="grid-column: 1/-1; text-align: center; padding: 3rem; opacity: 0.5;">No detailed player data found for this nation.</p>'}
            </div>
        </div>
    `;
    lucide.createIcons();
    window.scrollTo(0, 0);
}

// --- Helpers ---

function renderPlayerCard(player) {
    const profileHash = `#player-${encodeURIComponent(player.name).replace(/%20/g, '_')}`;
    return `
        <div class="card" onclick="window.location.hash = '${profileHash}'" style="padding: 0; overflow: hidden; position: relative; cursor: pointer;">
            <div style="height: 120px; background: linear-gradient(to bottom, var(--epl-purple), var(--epl-purple-dark));"></div>
            <div style="padding: 1.5rem; margin-top: -60px; position: relative; z-index: 1;">
                <img src="${player.img}" style="width: 80px; height: 80px; border-radius: 50%; border: 4px solid var(--white); background: white; margin-bottom: 0.5rem; object-fit: cover;" onerror="handleImageError(this, '${player.name}')">
                <h3 style="margin-bottom: 0.2rem;">${player.name}</h3>
                <div style="display: flex; align-items: center; gap: 6px; font-size: 0.85rem; opacity: 0.7; margin-bottom: 1rem;">
                    <span>${player.club}</span> • <span>${player.nation}</span>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; text-align: center; background: var(--gray-50); padding: 0.8rem; border-radius: 12px;">
                    <div>
                        <div style="font-size: 0.7rem; font-weight: 700; opacity: 0.5;">GOALS</div>
                        <div style="font-size: 1.3rem; font-weight: 800; color: var(--epl-purple);">${player.goals}</div>
                    </div>
                     <div>
                        <div style="font-size: 0.7rem; font-weight: 700; opacity: 0.5;">ASSISTS</div>
                        <div style="font-size: 1.3rem; font-weight: 800; color: var(--epl-pink);">${player.assists}</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function handleSearch(query) {
    state.searchQuery = query.toLowerCase();
    state.filteredPlayers = PLAYERS_DATA.filter(p => 
        p.name.toLowerCase().includes(state.searchQuery) || 
        p.nation.toLowerCase().includes(state.searchQuery) ||
        p.club.toLowerCase().includes(state.searchQuery)
    );
    
    // Update table body only
    const tbody = document.getElementById('playerTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = state.filteredPlayers.map(p => `
        <tr onclick="window.location.hash = '#player-${encodeURIComponent(p.name).replace(/%20/g, '_')}'" style="cursor: pointer;">
            <td style="font-weight: 600; display: flex; align-items: center; gap: 10px;">
                <div style="width: 32px; height: 32px; background: var(--gray-100); border-radius: 50%; overflow: hidden;">
                    <img src="${p.img}" alt="" style="width: 100%; height: 100%; object-fit: cover;" onerror="handleImageError(this, '${p.name}')">
                </div>
                ${p.name}
            </td>
            <td>${p.nation}</td>
            <td>${p.club}</td>
            <td style="font-weight: 700; color: var(--epl-purple);">${p.goals}</td>
            <td>${p.assists}</td>
            <td>${p.matches}</td>
            <td><span class="badge" style="background: ${p.rating >= 7.5 ? 'var(--epl-green)' : 'var(--gray-200)'}; color: var(--epl-purple);">${p.rating}</span></td>
        </tr>
    `).join('');
}

let radarChart = null;

function renderCompareSelect(side, selected) {
    const list = Object.keys(PLAYER_RADAR);
    return `
        <select onchange="updateComparison()" id="select-${side}" style="width: 100%; padding: 0.5rem; border: none; font-size: 1.1rem; font-weight: 700; font-family: inherit; background: transparent;">
            ${list.map(name => `<option value="${name}" ${name === selected ? 'selected' : ''}>${name}</option>`).join('')}
        </select>
    `;
}

function updateComparison() {
    const p1 = document.getElementById('select-left').value;
    const p2 = document.getElementById('select-right').value;
    updateComparisonChart(p1, p2);
}

function updateComparisonChart(p1, p2) {
    const ctx = document.getElementById('comparisonRadarChart').getContext('2d');
    
    if (radarChart) radarChart.destroy();
    
    radarChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: RADAR_LABELS,
            datasets: [
                {
                    label: p1,
                    data: PLAYER_RADAR[p1],
                    fill: true,
                    backgroundColor: 'rgba(61, 25, 91, 0.2)',
                    borderColor: '#3d195b',
                    pointBackgroundColor: '#3d195b',
                    pointBorderColor: '#fff'
                },
                {
                    label: p2,
                    data: PLAYER_RADAR[p2],
                    fill: true,
                    backgroundColor: 'rgba(233, 0, 82, 0.2)',
                    borderColor: '#e90052',
                    pointBackgroundColor: '#e90052',
                    pointBorderColor: '#fff'
                }
            ]
        },
        options: {
            scales: {
                r: {
                    angleLines: { display: false },
                    suggestedMin: 50,
                    suggestedMax: 100
                }
            },
            plugins: {
                legend: { position: 'top' }
            }
        }
    });
}

// --- View: Player Detail ---
function renderPlayerDetail(playerName) {
    const player = PLAYERS_DATA.find(p => p.name === playerName);
    if (!player) return;

    const nationRank = calculateNationRank(player);
    const nationInfo = NATIONS_DATA.find(n => n.name === player.nation);
    const container = document.getElementById('app');
    
    container.innerHTML = `
        <div class="fade-in">
            <button class="btn" style="margin-bottom: 2rem; display: flex; align-items: center; gap: 8px; background: none; color: var(--epl-purple); font-weight: 700; padding: 0;" onclick="window.history.back()">
                <i data-lucide="arrow-left" style="width: 18px;"></i> Back
            </button>

            <div class="card" style="padding: 0; overflow: hidden; margin-bottom: 2rem;">
                <div style="height: 200px; background: linear-gradient(135deg, var(--epl-purple), var(--epl-purple-dark)); position: relative;">
                    <div style="position: absolute; top: 2rem; right: 2rem; display: flex; align-items: center; gap: 1rem;">
                         <img src="https://flagcdn.com/w80/${nationInfo?.code || 'gb'}.png" width="40" style="border-radius: 4px; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">
                    </div>
                </div>
                <div style="padding: 2rem; margin-top: -100px; position: relative; z-index: 2; display: flex; align-items: flex-end; gap: 2rem; flex-wrap: wrap;">
                    <img src="${player.img}" style="width: 200px; height: 200px; border-radius: 24px; border: 8px solid var(--white); background: white; box-shadow: 0 10px 30px rgba(0,0,0,0.1); object-fit: cover;" onerror="handleImageError(this, '${player.name}', true)">
                    <div style="flex: 1; padding-bottom: 1rem;">
                        <h1 style="font-size: 3.5rem; line-height: 1; margin-bottom: 0.5rem; letter-spacing: -1px;">${player.name}</h1>
                        <div style="display: flex; align-items: center; gap: 1rem; font-size: 1.2rem; font-weight: 500; opacity: 0.7;">
                            <span>${player.club}</span>
                            <span style="width: 4px; height: 4px; background: currentColor; border-radius: 50%;"></span>
                            <span>${player.nation}</span>
                        </div>
                    </div>
                    <div style="background: var(--epl-green); color: var(--epl-purple); padding: 1rem 2rem; border-radius: 16px; text-align: center; margin-bottom: 1rem;">
                        <div style="font-size: 0.8rem; font-weight: 800; opacity: 0.7;">NATIONALITY RANK</div>
                        <div style="font-size: 2rem; font-weight: 900;">#${nationRank}</div>
                        <div style="font-size: 0.8rem; font-weight: 800;">in ${player.nation}</div>
                    </div>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 2rem;">
                <div style="display: flex; flex-direction: column; gap: 2rem;">
                    <div class="stats-grid" style="grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));">
                        <div class="card" style="text-align: center;">
                            <div style="font-size: 0.7rem; opacity: 0.6; font-weight: 700;">GOALS</div>
                            <div style="font-size: 2rem; font-weight: 900; color: var(--epl-purple);">${player.goals}</div>
                        </div>
                        <div class="card" style="text-align: center;">
                            <div style="font-size: 0.7rem; opacity: 0.6; font-weight: 700;">ASSISTS</div>
                            <div style="font-size: 2rem; font-weight: 900; color: var(--epl-pink);">${player.assists}</div>
                        </div>
                        <div class="card" style="text-align: center;">
                            <div style="font-size: 0.7rem; opacity: 0.6; font-weight: 700;">MATCHES</div>
                            <div style="font-size: 2rem; font-weight: 900; color: var(--epl-blue);">${player.matches}</div>
                        </div>
                        <div class="card" style="text-align: center;">
                            <div style="font-size: 0.7rem; opacity: 0.6; font-weight: 700;">RATING</div>
                            <div style="font-size: 2rem; font-weight: 900; color: var(--epl-green);">${player.rating}</div>
                        </div>
                    </div>

                    <div class="card" style="height: 100%; display: flex; flex-direction: column;">
                        <h2 style="margin-bottom: 2rem;">Performance Radar</h2>
                        <div style="flex: 1; min-height: 400px; display: flex; align-items: center; justify-content: center;">
                            <canvas id="playerRadarChart"></canvas>
                        </div>
                    </div>
                </div>

                <div style="display: flex; flex-direction: column; gap: 2rem;">
                    <div class="card">
                        <h3 style="margin-bottom: 1.5rem;">Player Info</h3>
                        <div style="display: flex; flex-direction: column; gap: 1rem;">
                            <div style="display: flex; justify-content: space-between;">
                                <span style="opacity: 0.6;">Position</span>
                                <span style="font-weight: 600;">Forward</span>
                            </div>
                            <div style="display: flex; justify-content: space-between;">
                                <span style="opacity: 0.6;">Strong Foot</span>
                                <span style="font-weight: 600;">Right / Left</span>
                            </div>
                            <div style="display: flex; justify-content: space-between;">
                                <span style="opacity: 0.6;">Age</span>
                                <span style="font-weight: 600;">28</span>
                            </div>
                        </div>
                    </div>
                     <div class="card" style="background: var(--epl-purple); color: white;">
                        <h3 style="margin-bottom: 1rem;">Season Insight</h3>
                        <p style="font-size: 0.9rem; opacity: 0.8; line-height: 1.6;">
                            ${player.name} has been a key player for ${player.club} this season, contributing significantly with ${player.goals} goals. Their performance rating of ${player.rating} places them among the elite in the Premier League.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `;

    initPlayerRadar(player.name);
    lucide.createIcons();
    window.scrollTo(0, 0);
}

function initPlayerRadar(playerName) {
    const ctx = document.getElementById('playerRadarChart').getContext('2d');
    const data = PLAYER_RADAR[playerName] || [70, 70, 70, 70, 70];

    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: RADAR_LABELS,
            datasets: [{
                label: playerName,
                data: data,
                backgroundColor: 'rgba(0, 255, 133, 0.2)',
                borderColor: '#00ff85',
                borderWidth: 3,
                pointBackgroundColor: '#00ff85',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#00ff85'
            }]
        },
        options: {
            scales: {
                r: {
                    angleLines: { color: 'rgba(255,255,255,0.1)' },
                    grid: { color: 'rgba(255,255,255,0.1)' },
                    pointLabels: { font: { size: 14 } },
                    suggestedMin: 50,
                    suggestedMax: 100
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

function calculateNationRank(player) {
    const compatriots = PLAYERS_DATA.filter(p => p.nation === player.nation);
    compatriots.sort((a, b) => b.goals - a.goals);
    const rank = compatriots.findIndex(p => p.name === player.name) + 1;
    return rank;
}

function handleImageError(img, playerName, isLarge = false) {
    const initials = playerName.split(' ').map(n => n[0]).join('').substring(0, 2);
    const placeholder = document.createElement('div');
    placeholder.className = isLarge ? 'avatar-placeholder avatar-placeholder-large' : 'avatar-placeholder';
    placeholder.innerText = initials;
    
    // Style the parent if needed
    if (img.parentElement) {
        img.parentElement.innerHTML = '';
        img.parentElement.appendChild(placeholder);
    } else {
        img.replaceWith(placeholder);
    }
}
