import games from './games'
import pbp from './pbp'
import { infoToRows } from './roster'
//import master from './build_master'

// primary stats: the stats that cannot be derived from any other stat
const emptyStats = () => ({
  gp: 0, pa: 0, '1b': 0, '2b': 0, '3b': 0, hr: 0,
  bb: 0, so: 0, sf: 0, rbi: 0, runs: 0,
})
type PrimaryStats = ReturnType<typeof emptyStats>

function addPlay(t: PrimaryStats, play: (typeof pbp)[number]) {
  t.pa += 1
  t['1b'] += play.result === '1B' ? 1 : 0
  t['2b'] += play.result === '2B' ? 1 : 0
  t['3b'] += play.result === '3B' ? 1 : 0
  t.hr += play.result === 'HR' ? 1 : 0
  t.bb += play.result === 'BB' ? 1 : 0
  t.so += play.result === 'SO' ? 1 : 0
  t.sf += play.result === 'SF' ? 1 : 0
  t.rbi += play.rbi
  t.runs += play.runs
}

export const careerStats: Record<string, PrimaryStats> = {}
export const yearStats: Record<string, Record<number, PrimaryStats>> = {}
export const seasonStats: Record<string, Record<number, Record<string, PrimaryStats>>> = {}
export const dayOfWeekStats: Record<string, Record<number, Record<string, Record<string, PrimaryStats>>>> = {}
export const gameStats: Record<string, Record<number, Record<string, Record<string, Record<number, PrimaryStats>>>>> = {}

for (const play of pbp) {
  addPlay((careerStats[play.player] ??= emptyStats()), play)

  const yearsY = (yearStats[play.player] ??= {})
  addPlay((yearsY[play.year] ??= emptyStats()), play)

  const yearsS = (seasonStats[play.player] ??= {})
  const seasonsS = (yearsS[play.year] ??= {})
  addPlay((seasonsS[play.season] ??= emptyStats()), play)

  const yearsD = (dayOfWeekStats[play.player] ??= {})
  const seasonsD = (yearsD[play.year] ??= {})
  const daysD = (seasonsD[play.season] ??= {})
  addPlay((daysD[play.dayOfWeek] ??= emptyStats()), play)

  const yearsG = (gameStats[play.player] ??= {})
  const seasonsG = (yearsG[play.year] ??= {})
  const daysG = (seasonsG[play.season] ??= {})
  const gamesG = (daysG[play.dayOfWeek] ??= {})
  addPlay((gamesG[play.gameNumber] ??= emptyStats()), play)
}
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

export const formatRate = (rate: number) => rate.toFixed(3).replace(/^0/, '')
export const formatPercent = (percent: number) => (percent * 100).toFixed(1) + "%"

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
export const calcBabip = (_value: string, data: PlayerRow) => {
  const inPlay = data.ab - data.so - data.hr + data.sf
  return formatRate(inPlay ? (data.h - data.hr) / inPlay : 0)
}

export const byCareer = infoToRows(Object.entries(careerStats))

// one row per player per year
export const yearRows = Object.entries(yearStats).flatMap(([name, years]) =>
  Object.entries(years).flatMap(([year, t]) =>
    infoToRows([[name, t]]).map((r) => ({ ...r, year: Number(year) })),
  ),
)

// one row per player per season
export const seasonRows = Object.entries(seasonStats).flatMap(([name, years]) =>
  Object.entries(years).flatMap(([year, seasons]) =>
    Object.entries(seasons).flatMap(([season, t]) =>
      infoToRows([[name, t]]).map((r) => ({ ...r, year: Number(year), season })),
    ),
  ),
)

// one row per player per team per season
export const teamRows = Object.entries(dayOfWeekStats).flatMap(([name, years]) =>
  Object.entries(years).flatMap(([year, seasons]) =>
    Object.entries(seasons).flatMap(([season, days]) =>
      Object.entries(days).flatMap(([team, t]) =>
        infoToRows([[name, t]]).map((r) => ({ ...r, year: Number(year), season, team })),
      ),
    ),
  ),
)

console.log(pbp.length + " plays loaded")
console.log(byCareer.length + " players loaded")
console.log(games.length + " games loaded")
console.table(seasonRows.slice(0, 20))
//console.log(gameStats['Joe'][2025]['Fall']['Thursday'][7])
