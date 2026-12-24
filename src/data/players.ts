import csv from './master_pbp.csv?raw';

const [header, ...lines] = csv.trim().split(/\r?\n/);
const columns = header.split(',');
const hits = ['1B', '2B', '3B', 'HR'];

export default lines.map((line) => {
  const cells = line.split(',');
  const get = (column: string) => cells[columns.indexOf(column)];
  const result = get('result');

  return {
    name: get('player_name'),
    season: Number(get('year')),
    ab: ['BB', 'SF'].includes(result) ? 0 : 1,
    h: hits.includes(result) ? 1 : 0,
    hr: result === 'HR' ? 1 : 0,
    rbi: Number(get('rbi')), // blank becomes 0
  };
});
