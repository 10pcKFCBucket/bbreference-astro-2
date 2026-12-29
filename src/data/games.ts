import csv from './master_games.csv?raw';
// import pbp from './pbp'

const [header, ...lines] = csv.trim().split(/\r?\n/);
const columns = header.split(',');

const games = lines.map((line) => {
  const cells = line.split(',');
  const get = (column: string) => cells[columns.indexOf(column)];
  const game_number = get('game_number').length === 2 ? get('game_number') : 0 + get('game_number')

  return {
    gameId: get('year').slice(-2) + get('season').slice(0, 2) + get('day_of_week').slice(0, 2) + game_number,
  };
});

export default games
