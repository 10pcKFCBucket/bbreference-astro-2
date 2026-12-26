import csv from './master_pbp.csv?raw';

const [header, ...lines] = csv.trim().split(/\r?\n/);
const columns = header.split(',');
const hits = ['1B', '2B', '3B', 'HR'];

export default lines.map((line) => {
  const cells = line.split(',');
  const get = (column: string) => cells[columns.indexOf(column)];
  const result = get('result');
  const game_number = get('game_number').length === 2 ? get('game_number') : 0 + get('game_number')

  return {
    gameId: get('year').slice(-2) + get('season').slice(0, 2) + get('day_of_week').slice(0, 2) + game_number,
    battingOrder: Number(get('batting_order')),
    name: get('player_name'),
    ab: ['BB', 'SF'].includes(result) ? 0 : 1,
    h: hits.includes(result) ? 1 : 0,
    hr: result === 'HR' ? 1 : 0,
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
