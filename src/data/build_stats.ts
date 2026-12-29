import games from './games'
import pbp from './pbp'
import roster from './roster'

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
export const formatPercent = (percent: number) => (percent * 100).toFixed(1) + "%"

interface PlayerRow {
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
  r: number
  avg: number
  obp: number
  slg: number
  ops: number
}

export const calcAb = (_value: string, data: PlayerRow) => data.pa - data.bb - data.sf
export const calcH = (_value: string, data: PlayerRow) => data['1b'] + data['2b'] + data['3b'] + data.hr
export const calcAvg = (_value: string, data: PlayerRow) => formatRate(data.ab ? data.h / data.ab : 0)
export const calcObp = (_value: string, data: PlayerRow) => formatRate((data.h + data.bb) / data.pa)
export const calcSlg = (_value: string, data: PlayerRow) =>
  formatRate(data.ab ? (data['1b'] + data['2b'] * 2 + data['3b'] * 3 + data.hr * 4) / data.ab : 0)
export const calcOps = (_value: string, data: PlayerRow) => formatRate(Number(data.obp) + Number(data.slg))
export const calcKp = (_value: string, data: PlayerRow) => formatPercent(data.so / data.pa)
export const calcBbp = (_value: string, data: PlayerRow) => formatPercent(data.bb / data.pa)
export const calcBbkp = (_value: string, data: PlayerRow) => formatPercent((data.bb - data.so) / data.pa)
export const calcIso = (_value: string, data: PlayerRow) =>
  data.ab ? formatRate((data['2b'] + data['3b'] * 2 + data.hr * 3) / data.ab) : 0
export const calcWoba = (_value: string, data: PlayerRow) =>
  formatRate((data.bb * 0.7 + data['1b'] * 0.85 + data['2b'] * 1.25 + data['3b'] * 1.6 + data.hr * 2) / data.pa)
export const calcBabip = (_value: string, data: PlayerRow) =>
  data.ab - data.so ? formatRate(data.h / (data.ab - data.so)) : 0

// calculating noncounting stats
export const career = Object.entries(careerStats)
  .map(([name, t]) => ({
    name,
    ...t,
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
console.table(career.slice(0, 20))
console.log(matchHistory)
