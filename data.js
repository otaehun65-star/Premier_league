const NATIONS_DATA = [
    { id: 'eng', name: 'England', players: 214, goals: 342, assists: 210, code: 'gb-eng', color: '#00529b' },
    { id: 'bra', name: 'Brazil', players: 32, goals: 78, assists: 45, code: 'br', color: '#009b3a' },
    { id: 'fra', name: 'France', players: 28, goals: 65, assists: 38, code: 'fr', color: '#002395' },
    { id: 'esp', name: 'Spain', players: 24, goals: 52, assists: 41, code: 'es', color: '#aa151b' },
    { id: 'prt', name: 'Portugal', players: 22, goals: 48, assists: 36, code: 'pt', color: '#046a38' },
    { id: 'kor', name: 'S. Korea', players: 2, goals: 29, assists: 13, code: 'kr', color: '#cd2e3a' },
    { id: 'arg', name: 'Argentina', players: 18, goals: 34, assists: 19, code: 'ar', color: '#75aadb' },
    { id: 'nor', name: 'Norway', players: 4, goals: 35, assists: 12, code: 'no', color: '#ba0c2f' },
    { id: 'egy', name: 'Egypt', players: 1, goals: 18, assists: 10, code: 'eg', color: '#000000' },
    { id: 'jpn', name: 'Japan', players: 3, goals: 8, assists: 6, code: 'jp', color: '#bc002d' }
];

const PLAYERS_DATA = [
    { name: 'Erling Haaland', club: 'Man City', nation: 'Norway', goals: 27, assists: 5, matches: 31, rating: 7.8, img: 'assets/players/haaland.png' },
    { name: 'Cole Palmer', club: 'Chelsea', nation: 'England', goals: 22, assists: 11, matches: 34, rating: 7.7, img: 'assets/players/palmer.png' },
    { name: 'Alexander Isak', club: 'Newcastle', nation: 'Sweden', goals: 21, assists: 2, matches: 30, rating: 7.4, img: 'assets/players/isak.png' },
    { name: 'Ollie Watkins', club: 'Aston Villa', nation: 'England', goals: 19, assists: 13, matches: 37, rating: 7.4, img: 'https://resources.premierleague.com/premierleague/photos/players/110x140/p178301.png' },
    { name: 'Phil Foden', club: 'Man City', nation: 'England', goals: 19, assists: 8, matches: 35, rating: 7.8, img: 'assets/players/foden.png' },
    { name: 'Mohamed Salah', club: 'Liverpool', nation: 'Egypt', goals: 18, assists: 10, matches: 32, rating: 7.6, img: 'assets/players/salah.png' },
    { name: 'Son Heung-min', club: 'Tottenham', nation: 'S. Korea', goals: 17, assists: 10, matches: 35, rating: 7.4, img: 'assets/players/son.png' },
    { name: 'Jarrod Bowen', club: 'West Ham', nation: 'England', goals: 16, assists: 6, matches: 34, rating: 7.1, img: 'https://resources.premierleague.com/premierleague/photos/players/110x140/p178186.png' },
    { name: 'Bukayo Saka', club: 'Arsenal', nation: 'England', goals: 16, assists: 9, matches: 35, rating: 7.7, img: 'https://resources.premierleague.com/premierleague/photos/players/110x140/p223340.png' },
    { name: 'Hwang Hee-chan', club: 'Wolves', nation: 'S. Korea', goals: 12, assists: 3, matches: 29, rating: 6.9, img: 'https://resources.premierleague.com/premierleague/photos/players/110x140/p232427.png' },
    { name: 'Kevin De Bruyne', club: 'Man City', nation: 'Belgium', goals: 4, assists: 10, matches: 18, rating: 7.6, img: 'https://resources.premierleague.com/premierleague/photos/players/110x140/p61390.png' },
    { name: 'Kaoru Mitoma', club: 'Brighton', nation: 'Japan', goals: 3, assists: 4, matches: 19, rating: 7.1, img: 'https://resources.premierleague.com/premierleague/photos/players/110x140/p451340.png' },
    { name: 'Bruno Fernandes', club: 'Man Utd', nation: 'Portugal', goals: 10, assists: 8, matches: 35, rating: 7.5, img: 'https://resources.premierleague.com/premierleague/photos/players/110x140/p141741.png' },
    { name: 'Martin Ødegaard', club: 'Arsenal', nation: 'Norway', goals: 8, assists: 10, matches: 35, rating: 7.6, img: 'https://resources.premierleague.com/premierleague/photos/players/110x140/p184029.png' },
    { name: 'Richarlison', club: 'Tottenham', nation: 'Brazil', goals: 11, assists: 4, matches: 28, rating: 6.8, img: 'https://resources.premierleague.com/premierleague/photos/players/110x140/p212396.png' },
    { name: 'Julian Alvarez', club: 'Man City', nation: 'Argentina', goals: 11, assists: 9, matches: 36, rating: 7.2, img: 'https://resources.premierleague.com/premierleague/photos/players/110x140/p461358.png' }
];

const PLAYER_RADAR = {
    'Erling Haaland': [98, 95, 70, 85, 60], // [Scoring, Power, Dribbling, Physical, Passing]
    'Son Heung-min': [92, 85, 88, 70, 82],
    'Cole Palmer': [88, 75, 85, 65, 90],
    'Mohamed Salah': [90, 80, 92, 75, 84],
    'Kaoru Mitoma': [70, 65, 95, 60, 78],
    'Phil Foden': [85, 75, 94, 65, 88]
};

const RADAR_LABELS = ['Scoring', 'Power', 'Dribbling', 'Physical', 'Passing'];
