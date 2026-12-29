import games from './games'
import pbp from './pbp'
import roster from './roster'

const hits = ['1B', '2B', '3B', 'HR']

// Add up every entry for each player
const careerStats: Record<
  string,
  {
    pa: number
    ab: number
    h: number
    '1b': number
    '2b': number
    '3b': number
    hr: number
    bb: number
    so: number
    sf: number
    rbi: number
    runs: number
  }
  > = {}

for (const play of pbp) {
  const career = (careerStats[play.player] ??= {
    pa: 0,
    ab: 0,
    h: 0,
    '1b': 0,
    '2b': 0,
    '3b': 0,
    hr: 0,
    bb: 0,
    so: 0,
    sf: 0,
    rbi: 0,
    runs: 0,
  })
  career.pa += 1
  career.ab += ['BB', 'SF'].includes(play.result) ? 0 : 1
  career.h += hits.includes(play.result) ? 1 : 0
  career['1b'] += play.result === '1B' ? 1 : 0
  career['2b'] += play.result === '2B' ? 1 : 0
  career['3b'] += play.result === '3B' ? 1 : 0
  career.hr += play.result === 'HR' ? 1 : 0
  career.bb += play.result === 'BB' ? 1 : 0
  career.so += play.result === 'SO' ? 1 : 0
  career.sf += play.result === 'SF' ? 1 : 0
  career.rbi += play.rbi
  career.runs += play.runs
}

const playerInfo = new Map(roster.map((player) => [player.name, player]))

export const formatRate = (rate: number) => rate.toFixed(3).replace(/^0/, '')
export const formatPercent = (percent: number) => Number(percent * 100).toFixed(1) + "%"

// calculating noncounting stats
export const career = Object.entries(careerStats)
  .map(([name, t]) => ({
    name,
    ...t,
    avg: t.ab ? formatRate(t.h / t.ab) : 0,
    obp: formatRate((t.h + t.bb) / t.pa),
    slg: t.ab ? formatRate((t['1b'] + t['2b'] * 2 + t['3b'] * 3 + t.hr * 4) / t.ab) : 0,
    ops: t.ab ? formatRate((t['1b'] + t['2b'] * 2 + t['3b'] * 3 + t.hr * 4) / t.ab + (t.h + t.bb) / t.pa) : 0,
    kp: formatPercent(t.so / t.pa),
    bbp: formatPercent(t.bb / t.pa),
    bbkp: formatPercent((t.bb - t.so) / t.pa),
    iso: t.ab ? formatRate((t['2b'] + t['3b'] * 2 + t.hr * 3) / t.ab) : 0,
    woba: formatRate((t.bb * 0.7 + t['1b'] * 0.85 + t['2b'] * 1.25 + t['3b'] * 1.6 + t.hr * 2) / t.pa),
    babip: (t.ab - t.so) ? formatRate(t.h / (t.ab - t.so)) : 0,
    opsp: '',
    war: '',
    inplayp: '',
    ballp: '',
    foulp: '',
    lookingp: '',
    whiffp: ' ',
    gender: playerInfo.get(name)?.gender,
    ebhs: playerInfo.get(name)?.ebhs,
  }))

const matchHistory: Record<
  number, //year
  Record<
    string, //season
    Record<
      string, //gameId
      number
      >
  >
> = {}

console.log(pbp.length + " plays loaded")
console.log(career.length + " players loaded")
console.log(games.length + " games loaded")
console.table(career.slice(0, 10))
console.log(matchHistory)
