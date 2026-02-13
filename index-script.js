// index-script.js - FACEIT + КРАСИВЫЙ ДИЗАЙН

const API_KEY = 'd73a1552-28c7-4b49-9d99-b1d8b65ec15e';
const PLAYER_NICKNAME = 'wh1testxr';

async function loadTournamentMatches() {
    const grid = document.getElementById('faceit-matches');
    if (!grid) return;
    
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(320px, 1fr))';
    grid.style.gap = '25px';
    grid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
            <div style="display: inline-block; width: 50px; height: 50px; border: 3px solid rgba(118, 255, 3, 0.1); border-top-color: var(--accent-primary); border-radius: 50%; animation: spin 1s linear infinite;"></div>
            <p style="color: var(--text-muted); margin-top: 20px; font-size: 1rem;">Загрузка официальных матчей...</p>
        </div>
    `;

    try {
        const pRes = await fetch(`https://open.faceit.com/data/v4/players?nickname=${PLAYER_NICKNAME}`, {
            headers: { 'Authorization': `Bearer ${API_KEY}` }
        });
        
        if (!pRes.ok) throw new Error('Игрок не найден');
        const pData = await pRes.json();
        const pID = pData.player_id;

        const hRes = await fetch(`https://open.faceit.com/data/v4/players/${pID}/history?game=cs2&limit=20`, {
            headers: { 'Authorization': `Bearer ${API_KEY}` }
        });
        
        if (!hRes.ok) throw new Error('История не загружена');
        const hData = await hRes.json();
        
        const tournamentMatches = hData.items.filter(m => 
            m.competition_type === 'championship' && 
            m.status === 'finished'
        );

        if (tournamentMatches.length === 0) {
            showDemoMatches(grid);
            return;
        }

        grid.innerHTML = '';

        for (const item of tournamentMatches.slice(0, 3)) {
            try {
                const statsRes = await fetch(`https://open.faceit.com/data/v4/matches/${item.match_id}/stats`, {
                    headers: { 'Authorization': `Bearer ${API_KEY}` }
                });
                
                if (!statsRes.ok) continue;
                
                const statsData = await statsRes.json();
                
                if (!statsData.rounds || statsData.rounds.length === 0) continue;

                const round = statsData.rounds[0];
                const teams = round.teams;

                let ourTeamIndex = teams[0].players.some(p => p.player_id === pID) ? 0 : 1;
                let enemyTeamIndex = ourTeamIndex === 0 ? 1 : 0;

                const ourTeam = teams[ourTeamIndex];
                const enemyTeam = teams[enemyTeamIndex];

                let enemyName = 'Соперник';
                if (enemyTeam.team_stats?.Team) {
                    enemyName = enemyTeam.team_stats.Team
                        .replace(/Team|Gaming|Esports|Official|FACEIT|Hub/gi, '')
                        .trim();
                    if (enemyName.length > 14) enemyName = enemyName.slice(0, 12) + '…';
                    if (!enemyName) enemyName = 'Соперник';
                }

                const scoreUs = ourTeam.team_stats["Final Score"];
                const scoreThem = enemyTeam.team_stats["Final Score"];
                const win = parseInt(scoreUs) > parseInt(scoreThem);
                
                const matchDate = item.updated_at ? new Date(item.updated_at).toLocaleDateString('ru-RU', {
                    day: 'numeric',
                    month: 'numeric'
                }) : 'Завершено';

                let map = round.round_stats?.Map?.replace('de_', '').toUpperCase() || 'N/A';

                const card = document.createElement('div');
                card.className = 'match-card';
                
                card.innerHTML = `
                    <div class="match-meta">
                        <span>${matchDate}</span>
                        <span style="color: var(--accent-primary); font-weight: 700;">${map}</span>
                    </div>
                    <div class="match-teams">
                        <span style="flex: 1; text-align: right; font-weight: 800; font-size: 1.1rem; color: ${win ? 'var(--accent-primary)' : '#fff'};">CAPLAG</span>
                        <span class="score ${win ? 'win' : 'loss'}">${scoreUs}:${scoreThem}</span>
                        <span style="flex: 1; text-align: left; font-weight: 600; font-size: 1rem; color: #a0a8a0;">${enemyName}</span>
                    </div>
                    <div class="match-event">
                        ${item.competition_name || 'FACEIT ТУРНИР'}
                    </div>
                `;
                
                grid.appendChild(card);
            } catch (e) {
                console.error("Ошибка парсинга:", e);
                continue;
            }
        }
        
        if (grid.children.length === 0) {
            showDemoMatches(grid);
        }
        
    } catch (error) {
        console.error('Критическая ошибка:', error);
        showDemoMatches(grid);
    }
}

function showDemoMatches(container) {
    container.innerHTML = '';
    
    const demoMatches = [
        {
            date: '08.02',
            map: 'MIRAGE',
            score: '13:16',
            opponent: 'Vaseline Worms',
            win: false,
            tournament: 'ESL CHALLENGER LEAGUE S48'
        },
        {
            date: '03.02',
            map: 'MIRAGE',
            score: '16:12',
            opponent: 'Karirunk Esport',
            win: true,
            tournament: 'CCT EUROPE SERIES 15'
        },
        {
            date: '29.01',
            map: 'MIRAGE',
            score: '11:13',
            opponent: 'gothboiclique',
            win: false,
            tournament: 'FACEIT PRO LEAGUE'
        }
    ];
    
    demoMatches.forEach(match => {
        const [scoreUs, scoreThem] = match.score.split(':');
        const card = document.createElement('div');
        card.className = 'match-card';
        card.innerHTML = `
            <div class="match-meta">
                <span>${match.date}</span>
                <span style="color: var(--accent-primary); font-weight: 700;">${match.map}</span>
            </div>
            <div class="match-teams">
                <span style="flex:1; text-align:right; font-weight:800; font-size:1.1rem; color:${match.win ? 'var(--accent-primary)' : '#fff'};">CAPLAG</span>
                <span class="score ${match.win ? 'win' : 'loss'}">${scoreUs}:${scoreThem}</span>
                <span style="flex:1; text-align:left; font-weight:600; font-size:1rem; color:#a0a8a0;">${match.opponent}</span>
            </div>
            <div class="match-event">${match.tournament}</div>
        `;
        container.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('faceit-matches')) {
        loadTournamentMatches();
        setInterval(loadTournamentMatches, 5 * 60 * 1000);
    }
});

// Добавляем анимацию вращения в CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);