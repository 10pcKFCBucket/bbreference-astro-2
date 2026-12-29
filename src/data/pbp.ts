import csv from './master_pbp.csv?raw';

const [header, ...lines] = csv.trim().split(/\r?\n/);
const columns = header.split(',');

export default lines.map((line) => {
  const cells = line.split(',');
  const get = (column: string) => cells[columns.indexOf(column)];

  //const game_number = get('game_number').length === 2 ? get('game_number') : 0 + get('game_number')
  return {
    //gameId: get('year').slice(-2) + get('season').slice(0, 2) + get('day_of_week').slice(0, 2) + game_number,
    year: Number(get('year')),
    season: get('season'),
    dayOfWeek: get('day_of_week'),
    gameNumber: Number(get('game_number')),
    battingOrder: Number(get('batting_order')),
    player: get('player_name'),
    outs: Number(get('outs')),
    runner1: Boolean(get('runner1')),
    runner2: Boolean(get('runner2')),
    runner3: Boolean(get('runner3')),
    pitchSequence: get('pitch_sequence'),
    result: get('result'),
    rbi: Number(get('rbi')),
    runs: Number(get('run')),
  };
});
