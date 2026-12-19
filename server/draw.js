import { createHmac } from 'node:crypto'

function seededRandom(seed) {
  let counter = 0
  return () => createHmac('sha256', seed).update(String(counter++)).digest().readUInt32BE(0) / 0x100000000
}

export function draw(names, seed) {
  const givers = [...new Set(names)].sort()
  const receivers = [...givers]
  const random = seededRandom(seed)

  if (givers.length < 2) return new Map()

  do {
    for (let i = receivers.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1))
      ;[receivers[i], receivers[j]] = [receivers[j], receivers[i]]
    }
  } while (receivers.some((receiver, i) => receiver === givers[i]))

  return new Map(givers.map((giver, i) => [giver, receivers[i]]))
}
