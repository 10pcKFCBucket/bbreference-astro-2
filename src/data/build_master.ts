import pbp from './pbp'

type Play = (typeof pbp)[number]

const master: Record<
  number, //year
  Record<
    string, //season
    Record<
      string, //day of week
      Record<
        number, //game number
        Record<
          string, // player
          Play[]
      >>>>> = {}

for (const play of pbp) {
  const year = (master[play.year] ??= {})
  const season = (year[play.season] ??= {})
  const dayOfWeek = (season[play.dayOfWeek] ??= {})
  const gameNumber = (dayOfWeek[play.gameNumber] ??= {})
  const player = (gameNumber[play.player] ??= [])
  player.push(play)
}

export default master
