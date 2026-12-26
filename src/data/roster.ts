import csv from './master_roster.csv?raw';

const [header, ...lines] = csv.trim().split(/\r?\n/);
const columns = header.split(',');

export default lines.map((line) => {
  const cells = line.split(',');
  const get = (column: string) => cells[columns.indexOf(column)];

  return {
    id: Number(get('player_id')),
    name: get('player_name'),
    gender: get('player_gender'),
    ebhs: Boolean(get('is_ebhs')),
  };
});
