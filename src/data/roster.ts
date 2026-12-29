import csv from './master_roster.csv?raw';

const [header, ...lines] = csv.trim().split(/\r?\n/);
const columns = header.split(',');

const roster = lines.map((line) => {
  const cells = line.split(',');
  const get = (column: string) => cells[columns.indexOf(column)];

  return {
    id: Number(get('player_id')),
    name: get('player_name'),
    gender: get('player_gender'),
    ebhs: Boolean(get('is_ebhs')),
  };
});

const playerInfo = new Map(roster.map((player) => [player.name, player]))

// new: adds player info to one scorecard
export function withInfo<T extends object>(name: string, t: T) {
  const info = playerInfo.get(name)
  return {
    name,
    id: info?.id,
    gender: info?.gender,
    ebhs: info?.ebhs,
    ...t,
  }
}

// new: does that for a whole list
export function infoToRows<T extends object>(entries: [string, T | undefined][]) {
  return entries.flatMap(([name, t]) => (t ? [withInfo(name, t)] : []))
}
